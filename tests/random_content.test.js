import test from 'node:test';
import assert from 'node:assert/strict';
import { scatterLevelContent } from '../editor/random-content.js';

function sampleLevel(){
  const width=96,height=15,tiles=Array(width*height).fill(0);
  for(let x=0;x<width;x++)tiles[13*width+x]=tiles[14*width+x]=1;
  return{id:'test',width,height,tiles,spawn:{x:32,y:160},collectibleTarget:{metal:20},objects:[
    {type:'exit',x:(width-4)*16,y:160},
    {type:'metal',x:320,y:180,source:'hand-placed'},
    {type:'enemy',enemyType:'ant',x:560,y:176,source:'hand-placed'}
  ]};
}
const catalog=[{id:'ant',category:'enemy',frame:[16,16],behavior:{type:'patrol'}}];
const fixedRandom=()=>0.37;

test('random scatter fills the level and preserves manually placed objects',()=>{
  const level=sampleLevel();
  const result=scatterLevelContent(level,catalog,fixedRandom);
  assert.equal(result.metalTotal,20);
  assert.equal(result.enemyTotal,6);
  assert.ok(level.objects.some(object=>object.type==='exit'));
  assert.ok(level.objects.some(object=>object.source==='hand-placed'&&object.type==='metal'));
  assert.ok(level.objects.some(object=>object.source==='hand-placed'&&object.type==='enemy'));
  assert.ok(level.objects.filter(object=>object.generatedBy&&object.type==='enemy').every(object=>object.provisional));
});

test('repeating random scatter replaces only its own generated placements',()=>{
  const level=sampleLevel();
  scatterLevelContent(level,catalog,fixedRandom);
  const once=level.objects.filter(object=>object.generatedBy).map(object=>[object.type,object.x,object.y]);
  scatterLevelContent(level,catalog,fixedRandom);
  const twice=level.objects.filter(object=>object.generatedBy).map(object=>[object.type,object.x,object.y]);
  assert.deepEqual(twice,once);
  assert.equal(level.objects.filter(object=>object.source==='hand-placed').length,2);
});
