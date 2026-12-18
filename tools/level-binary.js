const MAGIC = [0x4f, 0x4f, 0x57, 0x4c]; // OOWL
export const LEVEL_BINARY_VERSION = 1;
const BIOMES = new Map([
  ['forest', 0], ['brook', 1], ['canopy', 2], ['roots', 3], ['marsh', 4],
  ['ruins', 5], ['mountain', 6], ['dragon-mountain', 7], ['dark-forest', 8],
]);
const encoder = new TextEncoder();
const decoder = new TextDecoder('utf-8', { fatal: true });

function assertInteger(value, label, min, max) {
  if (!Number.isInteger(value) || value < min || value > max) {
    throw new Error(`${label} must be an integer from ${min} through ${max}`);
  }
}

function rle(values, label) {
  if (!Array.isArray(values) || values.length === 0) throw new Error(`${label} cannot be empty`);
  const result = [];
  let value = values[0], count = 0;
  for (const next of values) {
    assertInteger(next, `${label} cell`, 0, 255);
    if (next === value && count < 65535) count++;
    else {
      result.push({ count, value });
      value = next;
      count = 1;
    }
  }
  result.push({ count, value });
  return result;
}

function jsonBytes(value, label) {
  const bytes = encoder.encode(JSON.stringify(value));
  assertInteger(bytes.length, `${label} byte length`, 0, 65535);
  return bytes;
}

export function encodeLevel(level) {
  if (!level || typeof level !== 'object') throw new Error('Level must be an object');
  const { width, height } = level;
  assertInteger(width, 'width', 1, 65535);
  assertInteger(height, 'height', 1, 65535);
  const cellCount = width * height;
  if (!Array.isArray(level.tiles) || level.tiles.length !== cellCount) throw new Error('Terrain tile count does not match width × height');
  const backgroundTiles = Array.isArray(level.backgroundTiles) ? level.backgroundTiles : Array(cellCount).fill(0);
  if (backgroundTiles.length !== cellCount) throw new Error('Background tile count does not match width × height');
  const spawn = level.spawn || { x: 0, y: 0 };
  const exit = level.exit || level.objects?.find(object => object.type === 'exit') || { x: 65535, y: 65535 };
  for (const [label, position] of [['spawn', spawn], ['exit', exit]]) {
    assertInteger(position.x, `${label}.x`, 0, 65535);
    assertInteger(position.y, `${label}.y`, 0, 65535);
  }
  const biomeId = BIOMES.get(level.biome || 'forest');
  if (biomeId === undefined) throw new Error(`Unsupported biome '${level.biome}'`);
  const terrainRuns = rle(level.tiles, 'terrain');
  const backgroundRuns = rle(backgroundTiles, 'background');
  const objects = level.objects || [];
  assertInteger(objects.length, 'object count', 0, 65535);
  const objectBytes = objects.map((object, index) => jsonBytes(object, `object ${index}`));
  const metadata = {
    id: level.id || 'user-level',
    title: level.title || level.id || 'Untitled level',
    status: level.status || (level.proposal ? 'proposal' : 'user-editable'),
    biome: level.biome || 'forest',
    background: level.background || { preset: 'forest' },
    boss: level.boss ?? null,
    collectibleTarget: level.collectibleTarget || null,
    physics: level.physics || null,
  };
  const metadataBytes = jsonBytes(metadata, 'metadata');
  const total = 27 + terrainRuns.length * 3 + backgroundRuns.length * 3 + metadataBytes.length + objectBytes.reduce((sum, bytes) => sum + 2 + bytes.length, 0);
  const output = new Uint8Array(total);
  const view = new DataView(output.buffer);
  output.set(MAGIC, 0);
  output[4] = LEVEL_BINARY_VERSION;
  output[5] = 0;
  view.setUint16(6, width, true);
  view.setUint16(8, height, true);
  view.setUint16(10, spawn.x, true);
  view.setUint16(12, spawn.y, true);
  view.setUint16(14, exit.x, true);
  view.setUint16(16, exit.y, true);
  output[18] = biomeId;
  view.setUint16(19, terrainRuns.length, true);
  view.setUint16(21, backgroundRuns.length, true);
  view.setUint16(23, objects.length, true);
  // Metadata is length-prefixed immediately after the fixed header, followed by layer streams.
  let offset = 25;
  view.setUint16(25, metadataBytes.length, true);
  offset = 27;
  output.set(metadataBytes, offset);
  offset += metadataBytes.length;
  for (const runs of [terrainRuns, backgroundRuns]) {
    for (const run of runs) {
      view.setUint16(offset, run.count, true);
      output[offset + 2] = run.value;
      offset += 3;
    }
  }
  for (const bytes of objectBytes) {
    view.setUint16(offset, bytes.length, true);
    offset += 2;
    output.set(bytes, offset);
    offset += bytes.length;
  }
  return output;
}

export function decodeLevelBinary(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
  if (bytes.length < 27 || MAGIC.some((byte, index) => bytes[index] !== byte)) throw new Error('Invalid OOWL level binary');
  if (bytes[4] !== LEVEL_BINARY_VERSION) throw new Error(`Unsupported OOWL version ${bytes[4]}`);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const width = view.getUint16(6, true), height = view.getUint16(8, true);
  const terrainRunCount = view.getUint16(19, true), backgroundRunCount = view.getUint16(21, true), objectCount = view.getUint16(23, true);
  const metadataLength = view.getUint16(25, true);
  let offset = 27;
  const metadata = JSON.parse(decoder.decode(bytes.slice(offset, offset + metadataLength)));
  offset += metadataLength;
  const readRuns = count => {
    const values = [];
    for (let index = 0; index < count; index++) {
      if (offset + 3 > bytes.length) throw new Error('Truncated RLE layer');
      const runLength = view.getUint16(offset, true), value = bytes[offset + 2];
      if (!runLength) throw new Error('Invalid zero-length RLE run');
      for (let item = 0; item < runLength; item++) values.push(value);
      offset += 3;
    }
    if (values.length !== width * height) throw new Error('Decoded layer size does not match header');
    return values;
  };
  const tiles = readRuns(terrainRunCount), backgroundTiles = readRuns(backgroundRunCount), objects = [];
  for (let index = 0; index < objectCount; index++) {
    if (offset + 2 > bytes.length) throw new Error('Truncated object table');
    const length = view.getUint16(offset, true);
    offset += 2;
    if (offset + length > bytes.length) throw new Error('Truncated object payload');
    objects.push(JSON.parse(decoder.decode(bytes.slice(offset, offset + length))));
    offset += length;
  }
  if (offset !== bytes.length) throw new Error('Unexpected trailing data');
  return {
    version: bytes[4], flags: bytes[5], width, height,
    spawn: { x: view.getUint16(10, true), y: view.getUint16(12, true) },
    exit: { x: view.getUint16(14, true), y: view.getUint16(16, true) },
    biomeId: bytes[18], metadata, tiles, backgroundTiles, objects,
  };
}
