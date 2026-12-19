import test from 'node:test';
import assert from 'node:assert/strict';
import { makePlayer, stepPlayer, stepEnemies, stepWorld, damagePlayer, flap, castBlueFlame, solidAt } from '../editor/playtest.js';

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

test('new game starts with three lives and three hearts',()=>{
  const player=makePlayer(makeLevel());
  assert.equal(player.lives,3);
  assert.equal(player.health,3);
});

test('shallow water is passable, slows Oskar by 25 percent, and is harmless over solid ground',()=>{
  const level=makeLevel(),player=makePlayer(level);
  for(let x=0;x<level.width;x++)level.tiles[12*level.width+x]=6;
  assert.equal(solidAt(level,24,192),false);
  player.y=176;player.onGround=true;
  for(let i=0;i<120;i++)stepPlayer(player,level,new Set(['ArrowRight','Shift']));
  assert.equal(player.vx,level.physics.runSpeed*.75);
  assert.equal(player.health,3);
  assert.equal(player.lives,3);
});

test('terrain JSON rules can tune water movement and rose-thorn damage timing',()=>{
  const level=makeLevel(),player=makePlayer(level);
  for(let x=0;x<level.width;x++)level.tiles[12*level.width+x]=6;
  level.terrainRules={6:{movement:{speedMultiplier:.5}},7:{hazard:{damage:1,intervalFrames:30}}};
  player.y=176;player.onGround=true;
  for(let i=0;i<120;i++)stepPlayer(player,level,new Set(['ArrowRight','Shift']));
  assert.equal(player.vx,level.physics.runSpeed*.5);
  level.tiles[13*level.width+1]=7;
  player.x=24;player.y=176;player.vx=0;player.terrainHazardFrames=0;
  for(let i=0;i<30;i++)stepPlayer(player,level,new Set());
  assert.equal(player.health,2,'editor-configured thorn damage interval should apply');
});

test('two stacked water tiles drown at one heart per second while the player remains able to move',()=>{
  const level=makeLevel(),player=makePlayer(level);
  level.tiles[11*level.width+1]=6;level.tiles[12*level.width+1]=6;
  player.y=176;player.onGround=true;
  for(let i=0;i<59;i++)stepPlayer(player,level,new Set());
  assert.equal(player.health,3);
  stepPlayer(player,level,new Set());
  assert.equal(player.health,2);
  for(let i=0;i<120;i++)stepPlayer(player,level,new Set());
  assert.equal(player.lives,2);
  assert.equal(player.health,3);
});

test('rose thorns are a solid, jumpable floor and remove one heart after one second of contact',()=>{
  const level=makeLevel(),player=makePlayer(level);
  level.tiles[13*level.width+1]=7;
  assert.equal(solidAt(level,24,208),true);
  for(let i=0;i<59;i++)stepPlayer(player,level,new Set());
  assert.equal(player.health,3);
  stepPlayer(player,level,new Set());
  assert.equal(player.health,2);
  stepPlayer(player,level,new Set([' ']));
  assert.ok(player.y<176,'jump input should let Oskar leave the thorn tile');
});

test('checkpoint becomes the respawn point and is a trigger rather than a visible flag',()=>{
  const level=makeLevel(),player=makePlayer(level);
  level.objects.push({type:'checkpoint',x:48,y:180,width:16,height:28});
  player.x=48;player.y=176;player.onGround=true;
  stepWorld(player,level,new Set(),1);
  assert.deepEqual(player.checkpoint,{x:40,y:176});
  player.x=120;player.y=241;player.vy=4;
  stepWorld(player,level,new Set(),2);
  assert.equal(player.lives,2);
  assert.deepEqual({x:player.x,y:player.y},player.checkpoint);
});

test('reaching the level door completes the level so its history screen can open',()=>{
  const level=makeLevel(),player=makePlayer(level);
  level.objects.push({type:'exit',x:24,y:176,width:16,height:32});
  assert.equal(stepWorld(player,level,new Set()),'level-complete');
});

test('running out of lives ends the test and Enter starts a fresh set',()=>{
  const level=makeLevel(),player=makePlayer(level);
  player.lives=1;player.x=12;player.y=241;player.vy=4;
  assert.equal(stepWorld(player,level,new Set(),1),'game-over');
  assert.equal(player.gameOver,true);
  assert.equal(stepWorld(player,level,new Set(['Enter']),2),'restarted');
  assert.equal(player.lives,3);
  assert.equal(player.health,3);
});

test('taking three hits costs one life and restores three hearts',()=>{
  const player=makePlayer(makeLevel());
  for(let hit=0;hit<3;hit++){
    player.invulnerableFrames=0;
    damagePlayer(player);
  }
  assert.equal(player.health,3);
  assert.equal(player.lives,2);
});

test('contact with a harmful enemy removes a heart and grants temporary invulnerability',()=>{
  const level=makeLevel(),player=makePlayer(level),enemy={type:'enemy',enemyType:'mushroom-guardian',x:24,y:192,width:16,height:16,behavior:{type:'stationary-guard-placeholder',damageOnContact:true}};
  player.x=24;player.y=176;level.objects.push(enemy);
  stepEnemies(level,player,1);
  assert.equal(player.health,2);
  assert.ok(player.invulnerableFrames>0);
  stepEnemies(level,player,2);
  assert.equal(player.health,2);
});

test('a stomped enemy bounces up, tumbles, then falls off the board',()=>{
  const level=makeLevel(),player=makePlayer(level),enemy={type:'enemy',enemyType:'ant',x:24,y:176,width:16,height:16,behavior:{type:'ground-patrol',speed:.5}};
  player.x=24;player.y=150;player.vy=4;level.objects.push(enemy);
  stepEnemies(level,player,1);
  assert.equal(enemy.defeated,true);
  assert.equal(level.objects.some(object=>object.type==='enemy'),true);
  assert.equal(player.health,3);
  assert.ok(player.vy<0);
  stepEnemies(level,player,2);
  assert.ok(enemy.y<176,'the defeated enemy should bounce upward');
  for(let frame=3;frame<100;frame++)stepEnemies(level,player,frame);
  assert.equal(level.objects.some(object=>object.type==='enemy'),false);
});

test('a real stepWorld landing stomps a grounded enemy instead of damaging Oskar',()=>{
  const level=makeLevel(),player=makePlayer(level),enemy={type:'enemy',enemyType:'giant-beetle',x:24,y:192,width:16,height:16,behavior:{type:'stationary-guard-placeholder'}};
  player.x=24;player.y=150;player.vy=4;level.objects.push(enemy);
  for(let frame=1;frame<12&&!enemy.defeated;frame++)stepWorld(player,level,new Set(),frame);
  assert.equal(enemy.defeated,true);
  assert.equal(player.health,3);
  assert.ok(player.vy<0,'Oskar should bounce back up after the stomp');
});

test('Oskar can throw a limited blue flame that defeats an enemy',()=>{
  const level=makeLevel(),player=makePlayer(level),enemy={type:'enemy',enemyType:'ant',x:56,y:92,width:16,height:16,behavior:{type:'stationary-guard-placeholder',damage:false}};
  player.x=24;player.y=80;player.onGround=false;level.objects.push(enemy);
  assert.equal(player.blueFlameAmmo,10);
  assert.equal(castBlueFlame(player),true);
  assert.equal(player.blueFlameAmmo,9);
  assert.equal(castBlueFlame(player),false,'the throw cooldown should prevent a second immediate shot');
  for(let frame=1;frame<20;frame++)stepWorld(player,level,new Set(),frame);
  assert.equal(enemy.defeated,true);
  assert.equal(player.projectiles.length,0);
});

test('giant beetle waits for its four-block detection radius',()=>{
  const level=makeLevel(),player=makePlayer(level),beetle={type:'enemy',enemyType:'giant-beetle',x:64,y:192,width:40,height:16,behavior:{type:'charge-on-detect',detectionRadiusBlocks:4,chargeSpeed:2.2,patrolSpeed:.3}};
  level.objects.push(beetle);player.x=145;player.y=176;
  stepEnemies(level,player,1);
  assert.ok(!beetle.charging);
  player.x=140;
  stepEnemies(level,player,2);
  assert.equal(beetle.charging,true);
});

test('charging beetle keeps pursuing and falls through a gap instead of stopping at its edge',()=>{
  const level=makeLevel(),player=makePlayer(level),beetle={type:'enemy',enemyType:'giant-beetle',x:64,y:192,width:16,height:16,direction:1,charging:true,behavior:{type:'charge-on-detect',detectionRadiusBlocks:4,chargeSpeed:2.2,patrolSpeed:.3}};
  level.tiles[13*level.width+5]=0;level.tiles[13*level.width+6]=0;
  player.x=150;player.y=176;level.objects.push(beetle);
  for(let frame=1;frame<40;frame++)stepEnemies(level,player,frame);
  assert.ok(beetle.x>112,'the charge should continue across the gap');
  assert.ok(beetle.y>=176,'gravity should make the beetle fall and land again');
});

test('ant turns around at a hole while larva continues and falls into it',()=>{
  const level=makeLevel(),ant={type:'enemy',enemyType:'ant',x:64,y:192,width:16,height:16,behavior:{type:'ground-patrol',speed:.65,turnAt:['wall','pit-edge']}},larva={type:'enemy',enemyType:'larva',x:64,y:192,width:16,height:16,behavior:{type:'ground-patrol',speed:.55,fallIntoPits:true}};
  level.tiles[13*level.width+5]=0;level.tiles[13*level.width+6]=0;level.objects.push(ant);
  stepEnemies(level,makePlayer(level),1);
  assert.equal(ant.direction,-1);
  level.objects=[larva];
  for(let frame=1;frame<45;frame++)stepEnemies(level,makePlayer(level),frame);
  assert.ok(larva.x>64);
  assert.ok(larva.y>192);
});

test('spider drops from above when Oskar enters its vertical lane',()=>{
  const level=makeLevel(),player=makePlayer(level),spider={type:'enemy',enemyType:'spider',x:48,y:112,width:24,height:16,behavior:{type:'drop-ambush',dropSpeed:1.2,dropDistance:112,laneWidth:40}};
  player.x=52;player.y=176;level.objects.push(spider);
  stepEnemies(level,player,1);
  assert.equal(spider.state,'drop');
  assert.ok(spider.y<112);
});

test('wasp pursues in the air with a wavering path',()=>{
  const level=makeLevel(),player=makePlayer(level),wasp={type:'enemy',enemyType:'wasp',x:120,y:88,width:16,height:16,behavior:{type:'aggressive-air-pursuit',speed:1.25,patternVariation:.45}};
  player.x=176;player.y=80;level.objects.push(wasp);
  stepEnemies(level,player,10);
  assert.ok(wasp.x>120);
  assert.notEqual(wasp.y,88);
});

test('butterfly pushes without reducing health',()=>{
  const level=makeLevel(),player=makePlayer(level),butterfly={type:'enemy',enemyType:'enchanted-butterfly',x:24,y:192,width:16,height:16,behavior:{type:'blocking-drift',damage:false,pushStrength:.35,driftRange:0}};
  player.x=24;player.y=176;level.objects.push(butterfly);
  stepEnemies(level,player,0);
  assert.equal(player.health,3);
  assert.ok(player.vx>0);
});

test('grasshopper uses an adjustable hop rhythm',()=>{
  const level=makeLevel(),player=makePlayer(level),grasshopper={type:'enemy',enemyType:'grasshopper',x:64,y:192,width:24,height:16,behavior:{type:'rhythmic-hop-patrol',speed:.45,hopIntervalFrames:1,hopSpeed:-2.2}};
  level.objects.push(grasshopper);
  stepEnemies(level,player,1);
  assert.ok(grasshopper.y<192);
});

test('centipede jumps a one-block obstacle',()=>{
  const level=makeLevel(),player=makePlayer(level),centipede={type:'enemy',enemyType:'centipede',x:48,y:192,width:32,height:16,behavior:{type:'patrol-hop',speed:.75,maxObstacleHeightBlocks:1,hopSpeed:-2.4}};
  level.tiles[12*level.width+5]=2;level.objects.push(centipede);
  stepEnemies(level,player,1);
  assert.ok(centipede.y<192);
  assert.equal(centipede.direction,1);
  for(let frame=2;frame<100;frame++)stepEnemies(level,player,frame);
  assert.ok(centipede.x>80,`centipede should clear the one-block obstacle, x=${centipede.x}`);
});

test('beetle reaction radius is configurable in blocks',()=>{
  const level=makeLevel(),player=makePlayer(level),beetle={type:'enemy',enemyType:'giant-beetle',x:80,y:176,width:40,height:32,behavior:{type:'charge-on-detect',detectionRadiusBlocks:5,chargeSpeed:2.2,recoveryFrames:48}};
  player.x=24;player.y=176;level.objects.push(beetle);
  stepEnemies(level,player,1);
  assert.equal(beetle.charging,true);
  const far={...beetle,x:160,charging:false,recovery:0,behavior:{...beetle.behavior,detectionRadiusBlocks:3}};
  level.objects=[far];
  stepEnemies(level,player,2);
  assert.equal(far.charging,false);
});
