import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { encodeLevel, decodeLevelBinary } from '../tools/level-binary.js';

const ids = (await readdir(new URL('../levels/', import.meta.url))).filter(name => /^\d\d-.*\.json$/.test(name));

test('every campaign level encodes deterministically and round-trips terrain, objects, and metadata', async () => {
  assert.equal(ids.length, 10);
  for (const file of ids) {
    const level = JSON.parse(await readFile(new URL(`../levels/${file}`, import.meta.url), 'utf8'));
    const binary = encodeLevel(level);
    assert.deepEqual(encodeLevel(level), binary, `${file} encoding is not deterministic`);
    const decoded = decodeLevelBinary(binary);
    assert.equal(decoded.width, level.width, file);
    assert.equal(decoded.height, level.height, file);
    assert.deepEqual(decoded.tiles, level.tiles, file);
    assert.deepEqual(decoded.backgroundTiles, level.backgroundTiles ?? Array(level.width * level.height).fill(0), file);
    assert.deepEqual(decoded.objects, level.objects ?? [], file);
    assert.equal(decoded.metadata.id, level.id, file);
  }
});

test('level encoder rejects invalid dimensions and unsupported biomes', () => {
  assert.throws(() => encodeLevel({ width: 0, height: 1, tiles: [] }), /width/);
  assert.throws(() => encodeLevel({ width: 1, height: 1, tiles: [0], biome: 'unknown' }), /Unsupported biome/);
});

test('level format preserves the five selectable terrain materials', () => {
  const level={width:6,height:1,tiles:[0,1,2,3,4,5],backgroundTiles:[0,0,0,0,0,0],spawn:{x:0,y:0},exit:{x:5,y:0},biome:'forest',objects:[]};
  assert.deepEqual(decodeLevelBinary(encodeLevel(level)).tiles,level.tiles);
});

test('level format preserves non-solid water and solid rose-thorn terrain values',()=>{
  const level={width:4,height:1,tiles:[0,6,7,1],backgroundTiles:[0,0,0,0],spawn:{x:0,y:0},exit:{x:48,y:0},biome:'forest',objects:[]};
  assert.deepEqual(decodeLevelBinary(encodeLevel(level)).tiles,level.tiles);
});

test('decoder rejects truncated and trailing payloads', async () => {
  const level = JSON.parse(await readFile(new URL('../levels/01-green-canopy.json', import.meta.url), 'utf8'));
  const encoded = encodeLevel(level);
  assert.throws(() => decodeLevelBinary(encoded.slice(0, -1)));
  assert.throws(() => decodeLevelBinary(new Uint8Array([...encoded, 0])));
});
