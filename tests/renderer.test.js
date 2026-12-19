import test from 'node:test';
import assert from 'node:assert/strict';
import { drawScene, objectBounds, objectIntersectsCell, drawWaterTile, drawRoseThornsTile } from '../editor/renderer.js';
import { PLAYER_W, PLAYER_H } from '../editor/playtest.js';

test('playtest renderer accepts the player size exported by the physics module', () => {
  const ctx = {
    fillRect() {}, fillText() {}, strokeText() {}, strokeRect() {}, save() {}, restore() {}, translate() {}, scale() {}, rotate() {},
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
  const ctx={fillRect(){},fillText(){},strokeText(){},strokeRect(){},save(){},restore(){},translate(){},scale(){},rotate(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},drawImage(...args){destinations.push(args)}};
  const level={width:32,height:15,tiles:Array(32*15).fill(0),objects:[],spawn:{x:24,y:176},background:{preset:'forest'}};
  const player={x:196.4,y:176,vx:1,vy:0,onGround:true,face:1,animTicks:10,lives:3,health:3,flightEnergy:0,metal:0};
  const oskarImage={complete:true,naturalWidth:96,naturalHeight:32};
  drawScene({ctx,canvas:{width:256,height:240},level,playing:true,cameraX:100,player,oskarImage,visible:{background:false,terrain:true,objects:true},getCharacter:()=>null,getTreeModule:()=>null,getSprite:()=>({})});
  const draw=destinations.find(args=>args[0]===oskarImage);
  assert.ok(draw);
  assert.equal(draw[5],196,'world-space X should combine with the camera translation');
  assert.equal(draw[6],176);
});

test('same-depth enemies are rendered in front of Oskar',()=>{
  const draws=[],enemyImage={complete:true,naturalWidth:16,naturalHeight:16};
  const oskarImage={complete:true,naturalWidth:96,naturalHeight:32};
  const ctx={fillRect(){},fillText(){},strokeText(){},strokeRect(){},save(){},restore(){},translate(){},scale(){},rotate(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},drawImage(image,...args){draws.push({image,args})}};
  const level={width:32,height:15,tiles:Array(32*15).fill(0),objects:[{type:'enemy',enemyType:'giant-beetle',x:24,y:176,width:16,height:32,behavior:{type:'stationary-guard-placeholder'}}],spawn:{x:24,y:176},background:{preset:'forest'}};
  const player={x:24,y:176,vx:0,vy:0,onGround:true,face:1,animTicks:0,lives:3,health:3,flightEnergy:0,blueFlameAmmo:10,metal:0};
  drawScene({ctx,canvas:{width:256,height:240},level,playing:true,cameraX:0,player,oskarImage,visible:{background:false,terrain:false,objects:true},getCharacter:()=>({frame:[16,32],spriteAsset:'enemy'}),getTreeModule:()=>null,getSprite:()=>enemyImage});
  const oskarIndex=draws.findIndex(draw=>draw.image===oskarImage),enemyIndex=draws.findIndex(draw=>draw.image===enemyImage);
  assert.ok(oskarIndex>=0&&enemyIndex>oskarIndex,'enemy should be drawn after Oskar when their feet are level');
});

test('eraser geometry uses reference sprite size when an older story character has no saved dimensions',()=>{
  const eikor={type:'character',characterId:'eikor',x:160,y:128};
  const getCharacter=id=>id==='eikor'?{frame:[48,48],category:'story-npc'}:null;
  assert.deepEqual(objectBounds(eikor,getCharacter),{left:160,top:128,right:208,bottom:176,width:48,height:48});
  assert.equal(objectIntersectsCell(eikor,12,8,16,getCharacter),true);
  assert.equal(objectIntersectsCell(eikor,9,8,16,getCharacter),false);
  const chest={type:'chest',x:158,y:130,width:20,height:16};
  assert.equal(objectIntersectsCell(chest,10,8),true,'the adjacent tile overlapping the chest hitbox can erase it');
});

test('story guide characters draw behind Oskar at the same ground depth',()=>{
  const draws=[],eikorImage={complete:true,naturalWidth:192,naturalHeight:48},oskarImage={complete:true,naturalWidth:96,naturalHeight:32};
  const ctx={fillRect(){},fillText(){},strokeText(){},strokeRect(){},save(){},restore(){},translate(){},scale(){},rotate(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},drawImage(image,...args){draws.push({image,args})}};
  const level={width:32,height:15,tiles:Array(32*15).fill(0),objects:[{type:'character',characterId:'eikor',x:24,y:160,width:48,height:48}],spawn:{x:24,y:176},background:{preset:'forest'}};
  const player={x:24,y:176,vx:0,vy:0,onGround:true,face:1,animTicks:0,lives:3,health:3,flightEnergy:0,blueFlameAmmo:10,metal:0};
  const getCharacter=id=>id==='eikor'?{frame:[48,48],category:'story-npc',spriteAsset:'eikor.png',preview:{frameCount:4}}:null;
  drawScene({ctx,canvas:{width:256,height:240},level,playing:true,cameraX:0,player,oskarImage,visible:{background:false,terrain:false,objects:true},getCharacter,getTreeModule:()=>null,getSprite:()=>eikorImage});
  const eikorIndex=draws.findIndex(draw=>draw.image===eikorImage),oskarIndex=draws.findIndex(draw=>draw.image===oskarImage);
  assert.ok(eikorIndex>=0&&oskarIndex>eikorIndex,'Oskar should be composited in front of the story-guide sprite');
});

test('playtest HUD shows subtle lives and hearts in the upper-left without a dark panel', () => {
  const fills=[];
  const texts=[];
  const ctx={fillRect(...args){fills.push(args)},fillText(...args){texts.push(args)},strokeText(){},strokeRect(){},save(){},restore(){},translate(){},scale(){},rotate(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},drawImage(){}};
  const level={width:32,height:15,tiles:Array(32*15).fill(0),objects:[],spawn:{x:24,y:176},background:{preset:'forest'}};
  const player={x:24,y:176,vx:0,vy:0,onGround:true,face:1,animTicks:0,lives:3,health:2,flightEnergy:150,metal:0};
  drawScene({ctx,canvas:{width:256,height:240},level,playing:true,cameraX:0,player,visible:{background:false,terrain:false,objects:false},getCharacter:()=>null,getTreeModule:()=>null,getSprite:()=>({})});
  assert.ok(texts.some(([text,x,y])=>text==='LIV 3'&&x===6&&y===14));
  assert.equal(fills.some(([x,y,width,height])=>x===4&&y===4&&width===170&&height===28),false);
});

test('new terrain atlas chooses the isolated metatile variant from neighboring solidity', () => {
  const atlas={complete:true,naturalWidth:256,naturalHeight:80};
  const draws=[];
  const ctx={fillRect(){},fillText(){},strokeText(){},strokeRect(){},save(){},restore(){},translate(){},scale(){},rotate(){},beginPath(){},moveTo(){},lineTo(){},stroke(){},drawImage(...args){draws.push(args)}};
  const level={width:3,height:3,tiles:[0,0,0,0,1,0,0,0,0],objects:[],spawn:{x:16,y:16},background:{preset:'forest'}};
  const player={x:16,y:16,vx:0,vy:0,onGround:true,face:1,animTicks:0,lives:3,health:3,flightEnergy:0,metal:0};
  drawScene({ctx,canvas:{width:48,height:48},level,playing:false,cameraX:0,player,groundImage:atlas,visible:{background:false,terrain:true,objects:false},getCharacter:()=>null,getTreeModule:()=>null,getSprite:()=>({})});
  assert.ok(draws.some(args=>args[0]===atlas&&args[1]===240&&args[2]===0&&args[3]===16&&args[4]===16&&args[5]===16&&args[6]===16));
});

test('water and rose-thorn terrain have distinct NES-style previews and animated water surface',()=>{
  const drawFrame=frame=>{const fills=[];const ctx={fillRect(...rect){fills.push([this.fillStyle,...rect])},save(){},restore(){}};drawWaterTile(ctx,0,0,frame);return fills};
  const still=drawFrame(0),wave=drawFrame(12),thorns=[];
  const ctx={fillStyle:'',fillRect(...rect){thorns.push([this.fillStyle,...rect])}};
  drawRoseThornsTile(ctx,0,0);
  assert.notDeepEqual(still,wave,'water ripple pixels should shift as the animation advances');
  assert.ok(still.some(([color])=>color.includes('rgba(20,117,190')));
  assert.ok(thorns.some(([color])=>color==='#d77986'),'thorn preview should include rose-pink spikes');
});
