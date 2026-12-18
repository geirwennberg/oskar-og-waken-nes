import test from 'node:test';
import assert from 'node:assert/strict';
import { drawScene } from '../editor/renderer.js';
import { PLAYER_W, PLAYER_H } from '../editor/playtest.js';

test('playtest renderer accepts the player size exported by the physics module', () => {
  const ctx = {
    fillRect() {}, fillText() {}, strokeRect() {}, save() {}, restore() {}, translate() {},
    beginPath() {}, moveTo() {}, lineTo() {}, stroke() {}, drawImage() {},
  };
  const level = { width: 32, height: 15, tiles: Array(32 * 15).fill(0), objects: [], background: { preset: 'forest' } };
  const player = { x: 24, y: 176, vx: 0, vy: 0, onGround: true, face: 1, animTicks: 0, lives: 3, health: 3, flightEnergy: 0, metal: 0 };
  assert.equal(PLAYER_W, 16);
  assert.equal(PLAYER_H, 32);
  assert.doesNotThrow(() => drawScene({ ctx, canvas: { width: 256, height: 240 }, level, playing: true, cameraX: 0, player, visible: { background: true, terrain: true, objects: true }, getCharacter: () => null, getTreeModule: () => null, getSprite: () => ({}) }));
});
