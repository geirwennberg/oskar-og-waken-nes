import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

// The emulator is vendored for repeatable, offline browser and CI playtests.
await import('../editor/vendor/jsnes.min.js');
const rom = await readFile(new URL('../build/oskar-og-waken.nes', import.meta.url));

function createNes(onFrame = () => {}) {
  const nes = new globalThis.jsnes.NES({ emulateSound: false, onFrame });
  nes.loadROM(rom.toString('binary'));
  return nes;
}

test('NES ROM boots, draws the ground and the 16x32 Oskar metasprite', () => {
  let frames = 0;
  let lastFrame;
  const nes = createNes(pixels => { frames += 1; lastFrame = Uint32Array.from(pixels); });
  for (let index = 0; index < 8; index += 1) nes.frame();
  assert.ok(frames >= 8, `only received ${frames} frames`);
  assert.equal(lastFrame.length, 256 * 240);
  assert.ok(new Set(lastFrame).size > 3, 'rendered screen should contain multiple palette colors');
  assert.ok(lastFrame[224 * 256 + 10] !== 0, 'ground should be visible at the bottom of the screen');
  const playerPixels = lastFrame.slice(192 * 256 + 64, 224 * 256 + 80);
  assert.ok([...playerPixels].filter(pixel => pixel !== 0).length > 100, 'Oskar should render at his intended position');
  assert.equal(nes.ppu.spriteMem[3], 64);
  assert.equal(nes.ppu.spriteMem[0], 191);
});

test('ROM controller input moves Oskar horizontally', () => {
  const nes = createNes();
  for (let index = 0; index < 4; index += 1) nes.frame();
  const initialX = nes.ppu.spriteMem[3];
  nes.buttonDown(1, globalThis.jsnes.Controller.BUTTON_RIGHT);
  for (let index = 0; index < 8; index += 1) nes.frame();
  assert.ok(nes.ppu.spriteMem[3] > initialX, 'right input should move the player');
});
