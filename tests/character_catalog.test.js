import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const catalog = JSON.parse(await readFile(new URL('../assets/animations/character-animation-catalog.json', import.meta.url), 'utf8'));

test('character bank includes supplied characters, bosses, and editable placeholders', () => {
  const ids = new Set(catalog.characters.map(character => character.id));
  for (const id of ['oskar','ingrid','waken','meiken','beiken','mjaufi','eikor','hubert','rotkongen','wizard','placeholder-enemy']) assert.ok(ids.has(id), `missing ${id}`);
  assert.ok(catalog.characters.some(character => character.category === 'boss-placeholder'));
  const byId = Object.fromEntries(catalog.characters.map(character => [character.id, character]));
  assert.equal(byId['giant-beetle'].behavior.detectionRadiusBlocks, 4);
  assert.equal(byId['enchanted-beetle'].behavior.detectionRadiusBlocks, 4);
  assert.ok(byId['giant-beetle'].behavior.adjustable.includes('detectionRadiusBlocks'));
  assert.equal(byId['spider'].behavior.entry, 'from-screen-top');
  assert.equal(byId['wasp'].behavior.movementPattern, 'unpredictable-wavering');
  assert.equal(byId['centipede'].behavior.maxObstacleHeightBlocks, 1);
  assert.equal(byId['enchanted-butterfly'].behavior.damage, false);
  assert.equal(byId['larva'].behavior.fallIntoPits, true);
});

test('catalog sprite paths point to available local artwork', async () => {
  for (const character of catalog.characters) {
    if (!character.spriteAsset) continue;
    await readFile(new URL(`../${character.spriteAsset}`, import.meta.url));
  }
});

test('forest enemies use three NES-size animation key poses from the supplied sheet', async () => {
  const ids = ['giant-beetle','larva','spider','wasp','enchanted-butterfly','ant','grasshopper','nest-fly','centipede','mushroom-guardian'];
  for (const id of ids) {
    const character = catalog.characters.find(item => item.id === id);
    assert.equal(character.preview.frameCount, 3, `${id} frame count`);
    assert.equal(character.preview.animatedStates.includes('move'), true, `${id} movement loop`);
    const png = await readFile(new URL(`../${character.spriteAsset}`, import.meta.url));
    assert.equal(png.readUInt32BE(16), character.preview.sourceFrame[0] * 3, `${id} source strip width`);
    assert.equal(png.readUInt32BE(20), character.preview.sourceFrame[1], `${id} source frame height`);
    assert.ok(character.frame[0] >= 24 && character.frame[1] >= 20, `${id} gameplay sprite should be readable at NES scale`);
  }
  await readFile(new URL('../assets/characters/source/forest-enemy-reference-panels.png', import.meta.url));
});

test('enemy tuning makes threats readable and preserves distinct behavior roles', () => {
  const byId = Object.fromEntries(catalog.characters.map(character => [character.id, character]));
  assert.equal(byId['giant-beetle'].behavior.health, 2);
  assert.equal(byId['giant-beetle'].behavior.detectionRadiusBlocks, 4);
  assert.ok(byId.wasp.behavior.speed > byId.ant.behavior.speed);
  assert.ok(byId.wasp.behavior.patternVariation > 0.5);
  assert.ok(byId.spider.frame[1] >= 24 && byId.spider.behavior.dropSpeed > 1.5);
  assert.equal(byId['enchanted-butterfly'].behavior.damage, false);
  assert.ok(byId['enchanted-butterfly'].behavior.pushStrength > 0.5);
  assert.ok(byId.centipede.frame[0] >= 40 && byId.centipede.behavior.maxObstacleHeightBlocks === 1);
});

test('Ingrid and Waken use reference-sheet frames and Waken has separate walk and flight loops', async () => {
  const byId = Object.fromEntries(catalog.characters.map(character => [character.id, character]));
  for (const [id, frameCount, size, source] of [
    ['ingrid', 6, [16, 26], 'assets/characters/source/ingrid-walk-reference.png'],
    ['waken', 9, [32, 32], 'assets/characters/source/waken-walk-reference.png'],
  ]) {
    const character = byId[id];
    assert.equal(character.preview.frameCount, frameCount, `${id} frame count`);
    assert.equal(character.frame[0], size[0]);
    assert.equal(character.frame[1], size[1]);
    await readFile(new URL(`../${source}`, import.meta.url));
    const png = await readFile(new URL(`../${character.spriteAsset}`, import.meta.url));
    assert.equal(png.readUInt32BE(16), size[0] * frameCount, `${id} strip width`);
    assert.equal(png.readUInt32BE(20), size[1], `${id} frame height`);
  }
  assert.deepEqual(byId.waken.preview.stateFrameRanges['ground-walk'], { start: 0, count: 5 });
  assert.deepEqual(byId.waken.preview.stateFrameRanges.flap, { start: 5, count: 4 });
  await readFile(new URL('../assets/characters/source/waken-flight-reference.png', import.meta.url));
  assert.match(byId.waken.animations.find(animation => animation.id === 'flap').source, /flight poses extracted/);
  const app = await readFile(new URL('../editor/app.js', import.meta.url), 'utf8');
  const renderer = await readFile(new URL('../editor/renderer.js', import.meta.url), 'utf8');
  assert.match(app, /stateFrameRanges/);
  assert.match(renderer, /stateFrameRanges/);
});

test('all catalog entries have valid frame targets and contextual animation states', () => {
  const ids = new Set();
  for (const character of catalog.characters) {
    assert.ok(!ids.has(character.id), `duplicate ${character.id}`);
    ids.add(character.id);
    assert.equal(character.frame.length, 2);
    assert.ok(character.frame.every(size => Number.isInteger(size) && size > 0));
    assert.ok(character.status.length > 0);
    assert.ok(character.animations.length > 0);
    const animationIds = new Set();
    for (const animation of character.animations) {
      assert.ok(animation.id && animation.name && animation.when && animation.source);
      assert.ok(!animationIds.has(animation.id), `${character.id} duplicate animation ${animation.id}`);
      animationIds.add(animation.id);
    }
  }
});

test('editor exposes catalog placement and per-figure animation state controls', async () => {
  const html = await readFile(new URL('../editor/index.html', import.meta.url), 'utf8');
  const js = await readFile(new URL('../editor/app.js', import.meta.url), 'utf8');
  assert.match(html, /id="characterCatalog"/);
  assert.match(html, /id="characterPreview"/);
  assert.match(html, /hollow-tree-modular-concept.png/);
  assert.match(html, /id="characterState"/);
  assert.match(js, /type:'character',characterId/);
  assert.match(js, /applyCharacterState/);
  assert.match(html, /id="behaviorFields"/);
  assert.match(html, /id="saveCharacter"/);
  assert.match(html, /id="editSpriteAsset"/);
  assert.match(html, /id="exportCharacters"/);
  assert.match(html, /id="compileLevel"/);
  assert.match(js, /encodeLevel\(level\)/);
  assert.match(js, /oow-character-catalog-v1/);
});


test('hollow-tree world kit includes interior, transitions, modules, and referenced enemies', async () => {
  const tree = JSON.parse(await readFile(new URL('../assets/worlds/climbable-tree.json', import.meta.url), 'utf8'));
  assert.ok(tree.modules.some(module => module.id === 'branch-ledge-short' && module.collision === 'one-way'));
  assert.ok(tree.modules.some(module => module.id === 'hanging-vine' && module.collision === 'climbable-placeholder'));
  assert.ok(tree.transitions.some(transition => transition.id === 'exterior-to-interior'));
  assert.equal(tree.enemyIds.length, 10);
  for (const id of tree.enemyIds) assert.ok(catalog.characters.some(character => character.id === id), `missing enemy ${id}`);
});
