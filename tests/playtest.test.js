import test from 'node:test';
import assert from 'node:assert/strict';
import { makePlayer, stepPlayer, flap } from '../editor/playtest.js';

function makeLevel() {
  const width=32,height=15,tiles=Array(width*height).fill(0);
  for(let x=0;x<width;x++) tiles[13*width+x]=1;
  return {width,height,spawn:{x:24,y:176},tiles,objects:[],physics:{walkSpeed:1.5,runSpeed:2.5,acceleration:.055,groundFriction:.16,airControl:.035,jumpGravity:.11,jumpReleaseGravity:.39,gravity:.25,jumpVelocity:-4,maxFallSpeed:4}};
}

test('ground collision settles player on the platform',()=>{
  const level=makeLevel(),player=makePlayer(level);
  for(let i=0;i<120;i++) stepPlayer(player,level,new Set());
  assert.equal(player.onGround,true);
  assert.equal(player.y,176);
  assert.equal(player.vy,0);
});

test('direction input accelerates and caps speed',()=>{
  const level=makeLevel(),player=makePlayer(level);
  for(let i=0;i<120;i++) stepPlayer(player,level,new Set(['ArrowRight','Shift']));
  assert.equal(player.vx,level.physics.runSpeed);
  assert.ok(player.x>level.spawn.x);
});

test('running acceleration reaches the reference maximum in about 46 frames',()=>{
  const level=makeLevel(),player=makePlayer(level);
  for(let i=0;i<46;i++) stepPlayer(player,level,new Set(['ArrowRight','Shift']));
  assert.equal(player.vx,level.physics.runSpeed);
});

test('releasing direction preserves horizontal speed in the air',()=>{
  const level=makeLevel(),player=makePlayer(level);
  player.onGround=false;player.vx=2;
  stepPlayer(player,level,new Set());
  assert.equal(player.vx,2);
});

test('jump input moves the player upward',()=>{
  const level=makeLevel(),player=makePlayer(level);
  for(let i=0;i<120;i++) stepPlayer(player,level,new Set());
  stepPlayer(player,level,new Set([' ']));
  assert.ok(player.vy<0);
  assert.ok(player.y<level.spawn.y);
});

test('metal pickup is collected once',()=>{
  const level=makeLevel(),player=makePlayer(level);
  level.objects.push({type:'metal',x:25,y:195});
  stepPlayer(player,level,new Set());
  assert.equal(player.metal,1);
  assert.equal(level.objects.filter(o=>o.type==='metal').length,0);
});

test('Waken flap spends energy and refuses when exhausted',()=>{
  const player={flightEnergy:24,vy:0};
  assert.equal(flap(player),true);
  assert.equal(player.flightEnergy,0);
  assert.equal(player.vy,-1.7);
  assert.equal(flap(player),false);
});


test('short and held jumps stay near the SMB3 height measurements',()=>{
  function apex(holdFrames){
    const level=makeLevel(),player=makePlayer(level);
    for(let i=0;i<120;i++)stepPlayer(player,level,new Set());
    const start=player.y;let highest=player.y;
    for(let i=0;i<120;i++){
      stepPlayer(player,level,new Set(i<holdFrames?[' ']:[]));
      highest=Math.min(highest,player.y);
      if(i>holdFrames+8&&player.onGround)break;
    }
    return start-highest;
  }
  assert.ok(apex(1)>=18&&apex(1)<=24,`tap jump apex was ${apex(1)} px`);
  assert.ok(apex(60)>=66&&apex(60)<=75,`held jump apex was ${apex(60)} px`);
});

test('fall speed caps at the SMB3 reference rate',()=>{
  const level=makeLevel(),player=makePlayer(level);
  player.x=24;player.y=100;player.vy=3.9;player.onGround=false;
  stepPlayer(player,level,new Set());
  assert.equal(player.vy,4);
});
