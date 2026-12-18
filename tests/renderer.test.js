import test from 'node:test';
import assert from 'node:assert/strict';
import { oskarWalkFrame, oskarScreenX } from '../editor/renderer.js';

test('Oskar walk poses advance on stable simulation ticks, not display refresh time', () => {
  assert.equal(oskarWalkFrame(0), 1);
  assert.equal(oskarWalkFrame(8), 1);
  assert.equal(oskarWalkFrame(9), 2);
  assert.equal(oskarWalkFrame(45), 1);
  assert.equal(oskarWalkFrame(9, 1), 0);
});

test('camera and character share the same pixel rounding to avoid one-pixel jitter',()=>{
  for(let fraction=0;fraction<1;fraction+=.1){
    const worldX=384+fraction,cameraX=Math.round(worldX-96);
    assert.equal(oskarScreenX(worldX,cameraX),96);
  }
});
