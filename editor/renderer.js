import { PLAYER_W, PLAYER_H } from './playtest.js';

export function oskarWalkFrame(animationTicks, frameCount = 6, ticksPerPose = 9) {
  if (frameCount <= 1) return 0;
  return 1 + Math.floor(animationTicks / ticksPerPose) % (frameCount - 1);
}

export function oskarScreenX(worldX, cameraX) {
  return Math.round(worldX) - Math.round(cameraX);
}

const color = {
  forest: '#8bc9d3', 'sick-forest': '#6251a7', 'tree-interior': '#39291f', 'tree-exterior': '#8cc5a1',
  'tree-withered': '#7d887e', brook: '#91d0d7', canopy: '#9bd7e8', roots: '#51463b',
  marsh: '#929d8c', ruins: '#b7b7a5', 'dark-forest': '#77878a', mountain: '#91a5b3',
  'dragon-mountain': '#62586c',
};

export function drawWaterTile(ctx, x, y, frame = 0) {
  const phase = Math.floor(frame / 12) & 3;
  ctx.fillStyle = 'rgba(20,117,190,.82)'; ctx.fillRect(x, y + 3, 16, 13);
  ctx.fillStyle = 'rgba(13,73,143,.7)'; ctx.fillRect(x, y + 11, 16, 5);
  ctx.fillStyle = '#7bd7ed';
  for (let px = 0; px < 16; px += 4) {
    const wave = ((px + phase * 2) >> 2) & 1;
    ctx.fillRect(x + px, y + wave, 3, 2);
  }
  ctx.fillStyle = '#d4f4ec';
  ctx.fillRect(x + ((phase * 5 + 2) % 13), y + 1, 2, 1);
  ctx.fillRect(x + ((phase * 7 + 9) % 14), y + 7, 2, 1);
}

export function drawRoseThornsTile(ctx, x, y) {
  ctx.fillStyle = '#593a25'; ctx.fillRect(x, y, 16, 16);
  ctx.fillStyle = '#85512d'; ctx.fillRect(x, y + 7, 16, 9);
  ctx.fillStyle = '#315f2c'; ctx.fillRect(x, y + 4, 16, 3);
  for (const offset of [1, 6, 11]) {
    ctx.fillStyle = '#285129'; ctx.fillRect(x + offset + 1, y + 2, 2, 4);
    ctx.fillStyle = '#f1c7cb'; ctx.fillRect(x + offset, y + 1, 2, 3);
    ctx.fillStyle = '#d77986'; ctx.fillRect(x + offset, y, 1, 2);
  }
  ctx.fillStyle = '#4b2d22'; ctx.fillRect(x + 3, y + 10, 3, 2); ctx.fillRect(x + 12, y + 12, 2, 2);
}

function drawBackground(ctx, state) {
  const { canvas, level, playing, cameraX, visible } = state;
  const preset = level.background?.preset || 'forest';
  ctx.fillStyle = color[preset] || color.forest;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  if (!visible.background) return;
  const viewWidth = playing ? 256 : canvas.width;
  const offset = playing ? cameraX : 0;

  const forestImage = preset === 'sick-forest' ? state.sickForestImage : state.healthyForestImage;
  if ((preset === 'forest' || preset === 'sick-forest') && forestImage?.complete && forestImage.naturalWidth) {
    const imageWidth = forestImage.naturalWidth;
    const drawBand = (sourceY, bandHeight, cameraFactor) => {
      const scroll = playing ? Math.floor(offset * cameraFactor) : 0;
      const firstX = -(scroll % imageWidth);
      for (let x = firstX - imageWidth; x < viewWidth; x += imageWidth) {
        ctx.drawImage(forestImage, 0, sourceY, imageWidth, bandHeight, x, sourceY, imageWidth, bandHeight);
      }
    };
    drawBand(0, 176, 7 / 8);
    drawBand(176, 64, 1);
    return;
  }

  if (preset === 'tree-interior' || preset === 'roots') {
    for (let x = -(offset * .2 % 48) - 48; x < viewWidth + 48; x += 48) {
      ctx.fillStyle = '#5e3826'; ctx.fillRect(Math.floor(x), 0, 22, 240);
      ctx.fillStyle = '#815034'; ctx.fillRect(Math.floor(x + 4), 0, 4, 240);
      ctx.fillStyle = '#2b241f'; ctx.fillRect(Math.floor(x + 25), 0, 5, 240);
      ctx.fillStyle = '#70452b'; ctx.fillRect(Math.floor(x + 34), 0, 14, 240);
    }
    for (let x = -(offset * .35 % 128) - 128; x < viewWidth + 128; x += 128) {
      ctx.fillStyle = '#c58a3c'; ctx.fillRect(Math.floor(x + 16), 54, 3, 3);
      ctx.fillRect(Math.floor(x + 19), 51, 3, 3); ctx.fillRect(Math.floor(x + 22), 54, 3, 3);
      ctx.fillStyle = '#f3d370'; ctx.fillRect(Math.floor(x + 19), 57, 3, 6);
    }
    return;
  }

  // Pixel-art sky details and distant canopy silhouette.
  for (let x = -(offset * .12 % 128) - 128; x < viewWidth + 128; x += 128) {
    const top = 34 + Math.floor((x / 128 % 3) * 9);
    ctx.fillStyle = 'rgba(218,238,211,.42)';
    ctx.fillRect(Math.floor(x + 24), top, 24, 4);
    ctx.fillRect(Math.floor(x + 18), top + 4, 36, 4);
    ctx.fillRect(Math.floor(x + 30), top + 8, 20, 3);
  }
  for (let x = -(offset * .18 % 96) - 96; x < viewWidth + 96; x += 96) {
    const ground = preset === 'mountain' || preset === 'dragon-mountain' ? '#6a7e78' : '#527e56';
    ctx.fillStyle = ground;
    ctx.fillRect(Math.floor(x + 25), 105, 12, 75);
    ctx.fillRect(Math.floor(x + 7), 91, 47, 24);
    ctx.fillRect(Math.floor(x), 99, 64, 17);
  }

  const image = state.treeImage;
  if (!image?.complete || !image.naturalWidth) return;
  const withered = ['tree-withered', 'marsh', 'dark-forest'].includes(preset) || Number(level.background?.decayStage) > 0;
  const farSpacing = 184, farOffset = -(offset * .14 % farSpacing);
  ctx.save();
  ctx.globalAlpha = withered ? .17 : .25;
  for (let x = farOffset - farSpacing; x < viewWidth + farSpacing; x += farSpacing) {
    ctx.drawImage(image, Math.floor(x), 67, 73, 102);
  }
  ctx.globalAlpha = withered ? .24 : .38;
  const nearSpacing = 256, nearOffset = -(offset * .32 % nearSpacing);
  for (let x = nearOffset - nearSpacing; x < viewWidth + nearSpacing; x += nearSpacing) {
    ctx.drawImage(image, Math.floor(x + 28), 60, 102, 144);
  }
  if (withered) {
    ctx.globalAlpha = .18;
    ctx.fillStyle = '#817462';
    ctx.fillRect(0, 0, viewWidth, 205);
  }
  ctx.restore();
}

function drawTerrain(ctx, state) {
  const { level, visible } = state;
  const image = state.groundImage;
  if (!visible.terrain) return;
  const atlasReady = image?.complete && image.naturalWidth >= 80 && image.naturalHeight >= 32;
  for (let y = 0; y < level.height; y++) {
    for (let x = 0; x < level.width; x++) {
      const tile = level.tiles[y * level.width + x];
      if (!tile) continue;
      const tileX = x * 16, tileY = y * 16;
      if (tile === 6) { drawWaterTile(ctx, tileX, tileY, state.animationFrame || 0); continue; }
      if (tile === 7) { drawRoseThornsTile(ctx, tileX, tileY); continue; }
      const material = Math.max(1, Math.min(5, tile)) - 1;
      if (atlasReady && image.naturalWidth >= 256 && image.naturalHeight >= 80) {
        const solid = (tx, ty) => tx >= 0 && tx < level.width && ty >= 0 && ty < level.height && level.tiles[ty * level.width + tx] > 0 && level.tiles[ty * level.width + tx] !== 6;
        const exposedMask = (solid(x, y - 1) ? 0 : 1) | (solid(x + 1, y) ? 0 : 2) | (solid(x, y + 1) ? 0 : 4) | (solid(x - 1, y) ? 0 : 8);
        ctx.drawImage(image, exposedMask * 16, material * 16, 16, 16, x * 16, y * 16, 16, 16);
      } else if (atlasReady) {
        const above = y > 0 ? level.tiles[(y - 1) * level.width + x] : 0;
        const sourceY = above ? 16 : 0;
        ctx.drawImage(image, material * 16, sourceY, 16, 16, x * 16, y * 16, 16, 16);
      } else {
        ctx.fillStyle = ['#805333', '#777c82', '#477c38', '#795536', '#8a4a25'][material];
        ctx.fillRect(x * 16, y * 16, 16, 16);
      }
    }
  }
}

function drawSprite(ctx, image, object, x, y, width, height) {
  if (!image.complete || !image.naturalWidth) return false;
  const totalFrames = Math.max(1, Number(image.frameCount) || 1);
  const range = image.stateFrameRanges?.[object.animationState];
  const start = Math.max(0, Math.min(totalFrames - 1, Number(range?.start) || 0));
  const frames = range ? Math.max(1, Math.min(totalFrames - start, Number(range.count) || 1)) : totalFrames;
  const animated = image.animatedStates?.includes(object.animationState);
  const frame = start + (animated ? Math.floor((object.animTicks ?? object.timer ?? 0) / 9) % frames : 0);
  const sourceWidth = image.naturalWidth / totalFrames;
  ctx.save();
  if ((object.face ?? object.direction ?? 1) < 0) {
    ctx.translate(x + width, y);
    ctx.scale(-1, 1);
    ctx.drawImage(image, frame * sourceWidth, 0, sourceWidth, image.naturalHeight, 0, 0, width, height);
  } else ctx.drawImage(image, frame * sourceWidth, 0, sourceWidth, image.naturalHeight, x, y, width, height);
  ctx.restore();
  return true;
}

function drawFallbackEnemy(ctx, object, x, y, width, height) {
  const appearance = {
    'giant-beetle': ['#593c90', '#8a64dd'], larva: ['#579326', '#9fdf38'],
    spider: ['#763a87', '#d95bd8'], wasp: ['#a97814', '#ffd044'],
    'enchanted-butterfly': ['#853d9d', '#ec7bc9'], ant: ['#a7461f', '#f26b32'],
    grasshopper: ['#4e8121', '#a8e52f'], 'nest-fly': ['#554773', '#aa9bdf'],
    centipede: ['#a76517', '#e89b29'], 'mushroom-guardian': ['#a63833', '#f4e0b1'],
  }[object.enemyType] || ['#527c38', '#a4bd63'];
  const bob = Math.floor(((object.timer || 0) / 8) % 2);
  ctx.fillStyle = '#1d211d';
  ctx.fillRect(x + 2, y + height - 3 + bob, Math.max(5, width - 4), 3);
  ctx.fillStyle = appearance[0];
  ctx.fillRect(x + 2, y + 4 + bob, Math.max(5, width - 4), Math.max(5, height - 6));
  ctx.fillStyle = appearance[1];
  ctx.fillRect(x + 4, y + 2 + bob, Math.max(3, width - 8), 4);
  ctx.fillStyle = '#fff5d9'; ctx.fillRect(x + width - 7, y + 6 + bob, 3, 3);
  ctx.fillStyle = '#202119'; ctx.fillRect(x + width - 6, y + 7 + bob, 1, 2);
}

export function objectBounds(object,getCharacter=()=>null){
  const character=object.type==='character'?getCharacter(object.characterId):object.type==='enemy'?getCharacter(object.enemyType):null;
  const width=Number(object.width)||character?.frame?.[0]||(object.type==='boss-area'?192:object.type==='chest'?20:object.type==='exit'?16:object.type==='checkpoint'?16:object.type==='tree-module'?16:24);
  const height=Number(object.height)||character?.frame?.[1]||(object.type==='boss-area'?144:object.type==='chest'?16:object.type==='checkpoint'?28:object.type==='exit'?32:object.type==='tree-module'?16:20);
  const left=Number(object.x)||0,top=Number(object.y)||0;
  return{left,top,right:left+width,bottom:top+height,width,height};
}
export function objectIntersectsCell(object,column,row,cellSize=16,getCharacter=()=>null){
  const bounds=objectBounds(object,getCharacter),left=column*cellSize,top=row*cellSize;
  return bounds.left<left+cellSize&&bounds.right>left&&bounds.top<top+cellSize&&bounds.bottom>top;
}

function drawObject(ctx, state, object, index) {
  const x = Math.round(object.x || 0), y = Math.round(object.y || 0);
  const def = object.type === 'character' ? state.getCharacter(object.characterId) : object.type === 'enemy' ? state.getCharacter(object.enemyType) : null;
  const width = object.width || (def?.frame?.[0] || (object.type === 'chest' ? 20 : 24));
  const height = object.height || (def?.frame?.[1] || (object.type === 'chest' ? 16 : object.type === 'checkpoint' ? 28 : 20));
  if (state.playing && (object.type === 'checkpoint' || object.type === 'boss-area')) return;
  switch (object.type) {
    case 'metal': {
      const shardImage = state.getSprite?.('assets/objects/metal-fragment-gold-16x16.png', { frameCount: 1 });
      if (drawSprite(ctx, shardImage || {}, object, x - 4, y - 4, 16, 16)) break;
      ctx.fillStyle = '#493016'; ctx.fillRect(x + 1, y + 3, 7, 5); ctx.fillRect(x + 3, y + 1, 4, 9);
      ctx.fillStyle = '#d78a24'; ctx.fillRect(x + 2, y + 3, 5, 5); ctx.fillRect(x + 4, y + 2, 3, 7);
      ctx.fillStyle = '#ffe56a'; ctx.fillRect(x + 3, y + 2, 2, 3); ctx.fillRect(x + 2, y + 4, 2, 2); break;
    }
    case 'character': {
      if (drawSprite(ctx, def?.spriteAsset ? state.getSprite(def.spriteAsset, def.preview) : {}, object, x, y, width, height)) break;
      ctx.fillStyle = '#286db3'; ctx.fillRect(x + 3, y + 6, width - 6, height - 8);
      ctx.fillStyle = '#e8b680'; ctx.fillRect(x + 4, y + 1, width - 8, 7);
      ctx.fillStyle = '#18211c'; ctx.fillRect(x + width - 5, y + 3, 2, 2); break;
    }
    case 'enemy': {
      const enemyImage = def?.spriteAsset ? state.getSprite(def.spriteAsset, def.preview) : {};
      if (object.defeated) {
        ctx.save(); ctx.translate(x + width / 2, y + height / 2); ctx.rotate((object.defeatFrames || 0) * .14);
        if (!drawSprite(ctx, enemyImage, object, -width / 2, -height / 2, width, height)) drawFallbackEnemy(ctx, object, -width / 2, -height / 2, width, height);
        ctx.restore(); break;
      }
      if (drawSprite(ctx, enemyImage, object, x, y, width, height)) {
        if (object.enemyType === 'spider' && (object.state === 'drop' || object.state === 'hang')) {
          ctx.strokeStyle = '#d4d4c8'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(x + width / 2, 0); ctx.lineTo(x + width / 2, y); ctx.stroke();
        }
        break;
      }
      drawFallbackEnemy(ctx, object, x, y, width, height); break;
    }
    case 'custom-element':
      drawCustomElement(ctx,object,x,y,width,height);break;
    case 'tree-module': {
      const module = state.getTreeModule(object.moduleId), background = module?.layer === 'background';
      ctx.fillStyle = background ? 'rgba(66,89,49,.72)' : '#673f26'; ctx.fillRect(x, y, width, height);
      ctx.fillStyle = background ? 'rgba(36,61,38,.82)' : '#b57738';
      if (module?.id.includes('ledge') || module?.id === 'root-floor') ctx.fillRect(x, y, width, Math.min(5, height));
      if (module?.id === 'hollow-doorway') { ctx.fillStyle = '#19231e'; ctx.fillRect(x + width * .28, y + height * .34, width * .44, height * .66); }
      break;
    }
    case 'chest':
      ctx.fillStyle = '#422716'; ctx.fillRect(x, y + 3, 20, 13);
      ctx.fillStyle = '#a66a2d'; ctx.fillRect(x + 1, y + 1, 18, 11);
      ctx.fillStyle = '#e8be4e'; ctx.fillRect(x + 7, y + 5, 6, 5); break;
    case 'checkpoint':
      ctx.fillStyle = '#675032'; ctx.fillRect(x, y, 3, 28); ctx.fillStyle = '#e67448'; ctx.fillRect(x + 3, y, 15, 9); break;
    case 'boss-area':
      ctx.strokeStyle = '#bb4262'; ctx.setLineDash([5, 4]); ctx.strokeRect(x, y, width || 192, height || 144); ctx.setLineDash([]); break;
    case 'tree-entrance': case 'tree-exit':
      ctx.fillStyle = '#634326'; ctx.fillRect(x, y, 24, 32); ctx.fillStyle = '#19231e'; ctx.fillRect(x + 7, y + 9, 10, 23); break;
    case 'character-switch':
      ctx.fillStyle = '#4a78c5'; ctx.fillRect(x, y, 20, 20); ctx.fillStyle = '#f3ecd8'; ctx.fillRect(x + 7, y + 4, 6, 12); break;
    case 'exit':
      ctx.fillStyle = '#d7e4bd'; ctx.fillRect(x, y, 16, 32); ctx.fillStyle = '#477b55'; ctx.fillRect(x + 4, y + 4, 8, 10); break;
    case 'platform':
      ctx.fillStyle = '#795d3e'; ctx.fillRect(x, y, width, height); break;
    default: break;
  }
  if (index === state.selectedObject) {
    ctx.strokeStyle = '#fff06a'; ctx.lineWidth = 2;
    ctx.strokeRect(x - 2, y - 2, width + 4, height + 4); ctx.lineWidth = 1;
  }
}

function drawPixelHeart(ctx, x, y, active) {
  const rows = ['11011', '11111', '01110', '00100'];
  ctx.fillStyle = 'rgba(8,16,12,.8)';
  for (const [row, pattern] of rows.entries()) {
    for (let col = 0; col < pattern.length; col++) if (pattern[col] === '1') ctx.fillRect(x + col * 2 + 1, y + row * 2 + 1, 2, 2);
  }
  ctx.fillStyle = active ? '#f04f57' : '#725457';
  for (const [row, pattern] of rows.entries()) {
    for (let col = 0; col < pattern.length; col++) if (pattern[col] === '1') ctx.fillRect(x + col * 2, y + row * 2, 2, 2);
  }
}

function drawCustomElement(ctx, object, x, y, width, height) {
  const item=object.elementData||{},kind=item.preview?.kind,p=item.palette?.length?item.palette:['#49301f','#8d5429','#c17c38','#3f7c31','#8acb39'];
  ctx.save();ctx.translate(x,y);ctx.scale(width/64,height/56);
  if(kind==='canopy'){
    ctx.fillStyle=p[0];ctx.fillRect(5,14,54,22);ctx.fillRect(11,7,14,14);ctx.fillRect(27,4,15,16);ctx.fillRect(43,8,15,15);
    ctx.fillStyle=p[1]||'#276239';ctx.fillRect(1,18,16,17);ctx.fillRect(14,11,15,18);ctx.fillRect(29,9,16,19);ctx.fillRect(45,13,18,18);
    ctx.fillStyle=p[2]||'#4c853a';for(const [a,b] of [[5,20],[20,14],[35,12],[49,17],[13,25],[33,23],[53,25]])ctx.fillRect(a,b,7,5);
    ctx.fillStyle=p[3]||'#8bc54c';for(const [a,b] of [[10,17],[25,12],[40,14],[52,20],[19,22],[37,25]])ctx.fillRect(a,b,4,3);
  }else if(kind==='enemy'){
    ctx.fillStyle=p[0];ctx.fillRect(15,23,34,22);ctx.fillRect(21,16,24,14);ctx.fillRect(18,42,7,8);ctx.fillRect(39,42,7,8);
    ctx.fillStyle=p[1]||'#9fdf38';ctx.fillRect(20,14,23,8);ctx.fillStyle='#fff4d8';ctx.fillRect(39,23,5,5);ctx.fillStyle='#172018';ctx.fillRect(41,24,2,3);
  }else if(kind==='root-arch'){
    ctx.fillStyle=p[0];ctx.fillRect(7,15,10,36);ctx.fillRect(47,15,10,36);ctx.fillRect(14,13,12,9);ctx.fillRect(38,13,12,9);ctx.fillRect(21,20,8,8);ctx.fillRect(33,20,8,8);
    ctx.fillStyle=p[1]||'#8d5429';ctx.fillRect(10,22,8,28);ctx.fillRect(46,22,8,28);ctx.fillRect(17,15,11,8);ctx.fillRect(36,15,11,8);ctx.fillRect(23,22,18,7);
    ctx.fillStyle=p[2]||'#c17c38';ctx.fillRect(13,29,5,9);ctx.fillRect(46,34,5,8);
    ctx.fillStyle=p[4]||p[3]||'#8acb39';for(const [a,b] of [[8,12],[20,9],[33,11],[45,8],[14,18],[43,20]])ctx.fillRect(a,b,6,4);
  }else{ctx.fillStyle=p[0];ctx.fillRect(8,16,48,32);ctx.fillStyle=p[1]||'#77a83e';ctx.fillRect(13,10,38,10);ctx.fillStyle=p[2]||'#c17c38';ctx.fillRect(18,24,28,14)}
  ctx.restore();
}

function drawHud(ctx, state) {
  const { player } = state;
  ctx.save();
  ctx.font = '7px monospace'; ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(8,16,12,.9)'; ctx.fillStyle = '#f6f1d9';
  ctx.strokeText(`LIV ${player.lives}`, 6, 14); ctx.fillText(`LIV ${player.lives}`, 6, 14);
  for (let i = 0; i < 3; i++) drawPixelHeart(ctx, 36 + i * 12, 6, i < player.health);
  ctx.fillStyle = 'rgba(8,16,12,.8)'; ctx.fillRect(82, 8, 46, 5);
  ctx.fillStyle = '#e4c464'; ctx.fillRect(83, 9, Math.min(44, player.flightEnergy / (300 / 44)), 3);
  ctx.strokeStyle = 'rgba(8,16,12,.9)'; ctx.lineWidth = 1; ctx.strokeRect(82.5, 8.5, 45, 4);
  ctx.fillStyle = '#d9efff'; ctx.lineWidth = 2;
  ctx.strokeText(`ILD ${player.blueFlameAmmo ?? 0}`, 136, 14); ctx.fillText(`ILD ${player.blueFlameAmmo ?? 0}`, 136, 14);
  ctx.restore();
  if (player.gameOver) {
    ctx.fillStyle = 'rgba(15,24,19,.84)'; ctx.fillRect(27, 93, 202, 45);
    ctx.fillStyle = '#fff2c8'; ctx.font = 'bold 14px monospace'; ctx.fillText('SLUTT PÅ LIV', 73, 113);
    ctx.font = '9px monospace'; ctx.fillText('Trykk Enter for å prøve igjen', 53, 129);
  }
}

function drawBlueFlame(ctx, flame) {
  const x=Math.round(flame.x), y=Math.round(flame.y), pulse=Math.floor((flame.life||0)/4)%2;
  ctx.fillStyle='#0756a3';ctx.fillRect(x+2,y,5,9);ctx.fillRect(x,y+2,9,5);
  ctx.fillStyle='#168df2';ctx.fillRect(x+2,y+1,5,7);ctx.fillRect(x+1,y+2,7,5);
  ctx.fillStyle='#c8f2ff';ctx.fillRect(x+3,y+2,3,4);
  if(pulse){ctx.fillStyle='#4dcaff';ctx.fillRect(x+4,y-2,2,2);ctx.fillRect(x-2,y+4,2,2)}
}

export function drawScene(state) {
  const { ctx, canvas, level, playing, cameraX, player } = state;
  if (!level) return;
  ctx.imageSmoothingEnabled = false;
  drawBackground(ctx, state);
  if (playing) { ctx.save(); ctx.translate(-cameraX, 0); }
  for (let index=0;index<level.objects.length;index++) {
    const object=level.objects[index];
    if(object.type!=='custom-element'||object.layer!=='background')continue;
    ctx.save();if(playing){const parallax=Math.max(0,Math.min(1,Number(object.elementData?.parallax)||.16));ctx.translate(cameraX*(1-parallax),0)}
    drawObject(ctx,state,object,index);ctx.restore();
  }
  drawTerrain(ctx, state);
  for (let index=0;index<level.objects.length;index++) {
    const object=level.objects[index];
    if(object.type==='custom-element'&&object.layer==='background')continue;
    if(object.type==='enemy'||object.type==='character')continue;
    drawObject(ctx,state,object,index);
  }
  const playerX=playing?player.x:level.spawn.x,playerY=playing?player.y:level.spawn.y;
  const actors=[{kind:'player',y:playerY+PLAYER_H,rank:0}];
  for(let index=0;index<level.objects.length;index++){
    const object=level.objects[index];
    if(object.type!=='enemy'&&object.type!=='character')continue;
    const def=state.getCharacter(object.type==='enemy'?object.enemyType:object.characterId);
    const bounds=objectBounds(object,state.getCharacter),drawBehindPlayer=object.type==='character'&&def?.category==='story-npc';
    actors.push({kind:'object',object,index,y:bounds.bottom,rank:drawBehindPlayer?-1:1});
  }
  actors.sort((a,b)=>a.y-b.y||a.rank-b.rank);
  for(const actor of actors){
    if(actor.kind==='object'){drawObject(ctx,state,actor.object,actor.index);continue}
    const px=Math.round(playerX),py=Math.round(playerY),sprite=state.oskarImage;
    if(!sprite?.complete||!sprite.naturalWidth)continue;
    const frameCount=Math.max(1,Math.floor(sprite.naturalWidth/PLAYER_W));
    const frame=playing&&player.onGround&&Math.abs(player.vx)>.2?oskarWalkFrame(player.animTicks,frameCount):playing&&!player.onGround?(player.vy<0?2:4):0;
    ctx.save();
    if(playing&&player.face<0){ctx.translate(px+PLAYER_W,py);ctx.scale(-1,1);ctx.drawImage(sprite,frame*PLAYER_W,0,PLAYER_W,PLAYER_H,0,0,PLAYER_W,PLAYER_H)}
    else ctx.drawImage(sprite,frame*PLAYER_W,0,PLAYER_W,PLAYER_H,px,py,PLAYER_W,PLAYER_H);
    ctx.restore();
  }
  if(playing)for(const flame of player.projectiles||[])drawBlueFlame(ctx,flame);
  if (playing) ctx.restore();
  if (playing) {
    drawHud(ctx, state);
    ctx.fillStyle = '#f6f1d9'; ctx.font = '8px monospace';
    ctx.fillText(`SPILLTEST · hopp: mellomrom · C blå ildkule · metall: ${player.metal}`, 7, 43);
  } else {
    ctx.strokeStyle = 'rgba(28,54,42,.18)';
    for (let x = 0; x <= level.width; x++) { ctx.beginPath(); ctx.moveTo(x * 16, 0); ctx.lineTo(x * 16, canvas.height); ctx.stroke(); }
    for (let y = 0; y <= level.height; y++) { ctx.beginPath(); ctx.moveTo(0, y * 16); ctx.lineTo(canvas.width, y * 16); ctx.stroke(); }
  }
}
