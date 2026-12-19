const CELL=16;
const GENERATED='editor-random-scatter-v1';

function shuffled(values,random){
  const result=[...values];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}
  return result;
}

function groundSurfaces(level,widthPx){
  const span=Math.max(1,Math.ceil(widthPx/CELL)),surfaces=[];
  for(let row=1;row<level.height;row++)for(let column=1;column<=level.width-span;column++){
    let supported=true,clear=true;
    for(let offset=0;offset<span;offset++){
      const here=level.tiles[row*level.width+column+offset]||0;
      const above=level.tiles[(row-1)*level.width+column+offset]||0;
      if(!here)supported=false;
      if(above)clear=false;
    }
    if(supported&&clear)surfaces.push({x:column*CELL,y:row*CELL,column,row});
  }
  return surfaces;
}

function farFrom(x,objects,minimum,types){
  return objects.every(object=>!types.includes(object.type)||Math.abs((object.x||0)-x)>=minimum);
}

export function scatterLevelContent(level,characters=[],random=Math.random){
  level.objects=level.objects.filter(object=>object.generatedBy!==GENERATED);
  const metals=level.objects.filter(object=>object.type==='metal');
  const enemies=level.objects.filter(object=>object.type==='enemy');
  const metalTarget=Math.max(metals.length,Math.min(Number(level.collectibleTarget?.metal)||40,Math.max(8,Math.floor(level.width/2))));
  const enemyTarget=Math.max(enemies.length,Math.min(24,Math.max(6,Math.ceil(level.width/16))));
  const enemyPool=characters.filter(character=>character.behavior?.type&&(
    character.category==='enemy'||character.id==='giant-beetle'
  ));
  let metalsAdded=0,enemiesAdded=0;

  const metalCandidates=shuffled(groundSurfaces(level,8),random);
  for(const surface of metalCandidates){
    if(metals.length>=metalTarget)break;
    const x=surface.x+4;
    if(Math.abs(x-(level.spawn?.x||0))<CELL*5)continue;
    if(!farFrom(x,level.objects,CELL*2,['metal']))continue;
    if(!farFrom(x,level.objects,CELL,['chest','checkpoint','boss-area','tree-entrance','tree-exit']))continue;
    const item={type:'metal',x,y:surface.y-12,route:'optional',generatedBy:GENERATED};
    level.objects.push(item);metals.push(item);metalsAdded++;
  }

  const enemyTypeCount=Math.max(1,enemyPool.length);
  for(let attempt=0;attempt<enemyTarget*8&&enemies.length<enemyTarget&&enemyPool.length;attempt++){
    const character=enemyPool[Math.floor(random()*enemyTypeCount)];
    const width=Number(character.frame?.[0])||16,height=Number(character.frame?.[1])||16;
    const candidates=shuffled(groundSurfaces(level,width),random);
    const surface=candidates.find(candidate=>candidate.x>=CELL*2&&
      Math.abs(candidate.x-(level.spawn?.x||0))>=CELL*7&&
      !level.objects.some(object=>{
        if(!['enemy','chest','checkpoint','boss-area','tree-entrance','tree-exit'].includes(object.type))return false;
        const objectWidth=object.width||16;
        return Math.abs((object.x||0)-candidate.x)<Math.max(CELL*5,(width+objectWidth)/2);
      }));
    if(!surface)continue;
    const behavior=JSON.parse(JSON.stringify(character.behavior));
    const airborne=['aggressive-air-pursuit','air-patrol','air-patrol-placeholder'].includes(behavior.type);
    const y=Math.max(0,surface.y-height-(airborne?CELL*2:0));
    const enemy={type:'enemy',enemyType:character.id,animationState:'move',x:surface.x,y,startX:surface.x,startY:y,direction:1,width,height,behavior,provisional:true,generatedBy:GENERATED};
    enemy.startY=y;
    level.objects.push(enemy);enemies.push(enemy);enemiesAdded++;
  }

  return{metalsAdded,enemiesAdded,metalTotal:metals.length,enemyTotal:enemies.length,metalTarget,enemyTarget};
}
