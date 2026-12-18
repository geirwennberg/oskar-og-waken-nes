import test from 'node:test';
import assert from 'node:assert/strict';
import { drawScene } from '../editor/renderer.js';
import { PLAYER_W, PLAYER_H } from '../editor/playtest.js';

test('playtest renderer accepts the player size exported by the physics module', () => {
  const ctx = {
    fillRect() {}, fillText() {}, strokeRect() {}, save() {}, restore() {}, translate() {}, scale() {}, rotate() {},
    beginPath() {}, moveTo() {}, lineTo() {}, stroke() {}, drawImage() {},
  };
  const level = { width: 32, height: 15, tiles: Array(32 * 15).fill(0), objects: [], background: { preset: 'forest' } };
  const player = { x: 24, y: 176, vx: 0, vy: 0, onGround: true, face: 1, animTicks: 0, lives: 3, health: 3, flightEnergy: 0, metal: 0 };
  assert.equal(PLAYER_W, 16);
  assert.equal(PLAYER_H, 32);
  assert.doesNotThrow(() => drawScene({ ctx, canvas: { width: 256, height: 240 }, level, playing: true, cameraX: 0, player, visible: { background: true, terrain: true, objects: true }, getCharacter: () => null, getTreeModule: () => null, getSprite: () => ({}) }));
});


test('player camera rendering snaps Oskar to screen-relative pixels', () => {
  const destinations=[];
  const ctx={fillRect(){},fillText(){},strokeRect(){},save(){},restore(){},translate(){},scale(){},rotate(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},drawImage(...args){destinations.push(args)}};
  const level={width:32,height:15,tiles:Array(32*15).fill(0),objects:[],spawn:{x:24,y:176},background:{preset:'forest'}};
  const player={x:196.4,y:176,vx:1,vy:0,onGround:true,face:1,animTicks:10,lives:3,health:3,flightEnergy:0,metal:0};
  const oskarImage={complete:true,naturalWidth:96,naturalHeight:32};
  drawScene({ctx,canvas:{width:256,height:240},level,playing:true,cameraX:100,player,oskarImage,visible:{background:false,terrain:true,objects:true},getCharacter:()=>null,getTreeModule:()=>null,getSprite:()=>({})});
  const draw=destinations.find(args=>args[0]===oskarImage);
  assert.ok(draw);
  assert.equal(draw[5],96);
  assert.equal(draw[6],176);
});
