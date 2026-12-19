import { drawWaterTile, drawRoseThornsTile } from './renderer.js';
const clone=value=>JSON.parse(JSON.stringify(value));
const labels={all:'Alle',terrain:'Terreng',background:'Bakgrunn',platform:'Plattform',backgroundModule:'Bakgrunnsmodul','background-module':'Bakgrunnsmodul',enemy:'Fiende',character:'Figur',chest:'Kiste',object:'Objekt',scenery:'Dekor','start-screen':'Startskjerm','story-screen':'Historieskjerm',minigame:'Minispill','story-button':'Historieknapp'};
const PALETTE_FALLBACK=['#315c36','#77a83e','#b97838','#523a27'];

function previewCanvas(canvas,item,{terrainImage,treeImage}){
  const ctx=canvas.getContext('2d');ctx.imageSmoothingEnabled=false;
  const width=canvas.width,height=canvas.height,palette=item.palette?.length?item.palette:PALETTE_FALLBACK;
  ctx.clearRect(0,0,width,height);ctx.fillStyle='#13241c';ctx.fillRect(0,0,width,height);
  const kind=item.preview?.kind;
  if(kind==='water'||kind==='rose-thorns'){
    ctx.save();ctx.translate(8,0);ctx.scale(3,3);
    if(kind==='water')drawWaterTile(ctx,0,0,18);else drawRoseThornsTile(ctx,0,0);
    ctx.restore();return;
  }
  if(['start-screen','story-screen','minigame','story-button'].includes(kind)){ctx.fillStyle=kind==='minigame'?'#274b2e':'#102944';ctx.fillRect(3,3,width-6,height-6);ctx.fillStyle='#77c43a';ctx.fillRect(4,height-14,width-8,10);ctx.fillStyle='#f2e8c6';ctx.font='bold 7px monospace';ctx.textAlign='center';ctx.fillText(kind==='start-screen'?'OSKAR OG WAKEN':kind==='story-screen'?'HISTORIE':kind==='minigame'?'NØKKELKLATRING':'[ KNAPP ]',width/2,15);ctx.fillStyle=kind==='story-button'?'#d8b341':'#447db6';ctx.fillRect(width/2-20,height/2-4,40,12);ctx.fillStyle='#fff';ctx.font='6px monospace';ctx.fillText(kind==='start-screen'?'Start':kind==='story-button'?'Start bane 1':kind==='minigame'?'NØKKEL  →  KISTE':'Fortsett',width/2,height/2+4);if(kind==='minigame'){ctx.fillStyle='#9a6533';for(let y=height-23;y>16;y-=12)ctx.fillRect((y%24?13:39),y,20,3);ctx.fillStyle='#f4d439';ctx.fillRect(width-13,18,5,6);ctx.fillStyle='#b9823d';for(let x=width-24;x<width;x+=11)ctx.fillRect(x,height-23,7,7)}return}
  if(kind==='terrain'&&terrainImage?.complete&&terrainImage.naturalWidth){const index=Math.max(0,(item.materialId||1)-1);if(terrainImage.naturalWidth>=256&&terrainImage.naturalHeight>=80)ctx.drawImage(terrainImage,15*16,index*16,16,16,8,4,48,48);else ctx.drawImage(terrainImage,index*16,0,16,16,8,4,48,48);return}
  if(item.backgroundAsset){let image=previewCanvas.cache.get(item.backgroundAsset);if(!image){image=new Image();image.onload=()=>previewCanvas(canvas,item,{terrainImage,treeImage});image.src='../'+item.backgroundAsset;previewCanvas.cache.set(item.backgroundAsset,image)}if(image.complete&&image.naturalWidth){const sampleWidth=Math.min(image.naturalWidth,Math.floor(image.naturalHeight*4/3));ctx.drawImage(image,0,0,sampleWidth,image.naturalHeight,0,0,width,height);return}}
  if(item.spriteAsset){let image=previewCanvas.cache.get(item.spriteAsset);if(!image){image=new Image();image.onload=()=>previewCanvas(canvas,item,{terrainImage,treeImage});image.src='../'+item.spriteAsset;previewCanvas.cache.set(item.spriteAsset,image)}if(image.complete&&image.naturalWidth){const scale=Math.min((width-8)/image.naturalWidth,(height-8)/image.naturalHeight);ctx.drawImage(image,Math.floor((width-image.naturalWidth*scale)/2),Math.floor((height-image.naturalHeight*scale)/2),Math.floor(image.naturalWidth*scale),Math.floor(image.naturalHeight*scale));return}}
  if((kind==='canopy'||item.category==='background'||item.category==='background-module')&&treeImage?.complete&&treeImage.naturalWidth){ctx.fillStyle='#76b8ce';ctx.fillRect(0,0,width,height);ctx.globalAlpha=.82;ctx.drawImage(treeImage,8,3,width-16,height-7);ctx.globalAlpha=1;if(kind==='canopy'){ctx.fillStyle=palette[0];for(let x=3;x<width;x+=10){ctx.fillRect(x,5+(x%3),11,14);ctx.fillRect(x+3,16,9,9)}}return}
  if(kind==='root-arch'){
    ctx.fillStyle=palette[0];ctx.fillRect(7,15,10,36);ctx.fillRect(47,15,10,36);ctx.fillRect(14,13,12,9);ctx.fillRect(38,13,12,9);ctx.fillRect(21,20,8,8);ctx.fillRect(33,20,8,8);
    ctx.fillStyle=palette[1];ctx.fillRect(10,22,8,28);ctx.fillRect(46,22,8,28);ctx.fillRect(17,15,11,8);ctx.fillRect(36,15,11,8);ctx.fillRect(23,22,18,7);
    ctx.fillStyle=palette[2];ctx.fillRect(13,29,5,9);ctx.fillRect(46,34,5,8);ctx.fillStyle=palette[4]||palette[3];for(const [x,y] of [[8,12],[20,9],[33,11],[45,8],[14,18],[43,20]])ctx.fillRect(x,y,6,4);return
  }
  if(item.category==='chest'||item.kind==='chest'){
    ctx.fillStyle='#442718';ctx.fillRect(10,20,44,28);ctx.fillStyle='#a4672d';ctx.fillRect(12,18,40,24);ctx.fillStyle='#e2b744';ctx.fillRect(28,28,8,10);ctx.fillRect(9,45,46,4);return
  }
  if(item.category==='enemy'){
    ctx.fillStyle=palette[0];ctx.fillRect(15,20,34,24);ctx.fillRect(20,14,23,12);ctx.fillStyle=palette[1]||'#f0cf59';ctx.fillRect(20,13,22,7);ctx.fillStyle='#fff2d6';ctx.fillRect(40,23,4,4);ctx.fillStyle='#182019';ctx.fillRect(42,24,2,3);return
  }
  if(item.category==='platform'||item.category==='scenery'||item.category==='object'){
    ctx.fillStyle=palette[0];ctx.fillRect(8,34,width-16,12);ctx.fillStyle=palette[1]||'#6aa63d';ctx.fillRect(8,30,width-16,6);ctx.fillStyle=palette[2]||'#c47c37';for(let x=14;x<width-8;x+=14)ctx.fillRect(x,38,2,7);return
  }
  ctx.fillStyle=palette[0];ctx.fillRect(16,16,32,32);ctx.fillStyle=palette[1]||'#79ab42';ctx.fillRect(21,11,23,10);ctx.fillStyle=palette[2]||'#e3bc4e';ctx.fillRect(28,26,8,12);
}
previewCanvas.cache=new Map();

export function createElementLibrary({terrainImage,treeImage,getCharacters,getTreeModules,getTerrainMaterials=()=>[],onPlace,onEnemyUpdate,onTerrainUpdate=()=>{},initialElements=[]}){
  const categorySelect=document.querySelector('#elementCategory'),tabs=document.querySelector('#elementTabs'),grid=document.querySelector('#elementCards'),preview=document.querySelector('#elementPreview'),editor=document.querySelector('#elementJson'),editorPanel=document.querySelector('#elementJsonEditor'),toggleJson=document.querySelector('#toggleElementJson'),status=document.querySelector('#elementStatus');
  let builtins=[],custom=clone(initialElements),overrides={},selected=null;
  try{const saved=JSON.parse(localStorage.getItem('oow-element-library-v1')||'{}');if(Array.isArray(saved.custom))custom=[...custom.filter(item=>!saved.custom.some(savedItem=>savedItem.id===item.id)),...saved.custom];overrides=saved.overrides||{}}catch{}

  function collectBuiltins(){
    const items=[];
    const addOptions=(selector,category,make)=>{for(const option of document.querySelectorAll(`${selector} option`)){const item=make(option);if(item)items.push(item)}};
    for(const source of getTerrainMaterials())items.push({id:`terrain-${source.material_id}`,sourceId:source.id,name:source.name_no,category:'terrain',type:'terrain',materialId:source.material_id,size:[16,16],solid:true,palette:source.palette?.preview_rgb||['#764323','#b87935','#4c7936','#b0d750'],paletteBytes:source.palette?.nes_color_indices,pixelRows:source.pixels,fillMaterial:source.fill_material_id,fillPixelRows:source.fill_pixels,fillPalette:source.fill_palette?.preview_rgb,preview:{kind:'terrain'},description:source.repeat?.notes||'Sammenhengende NES-terrengkloss.'});
    addOptions('#backgroundPreset','background',o=>{const backgroundAsset=o.value==='forest'?'assets/worlds/tilbuttskogen-v2/frisk_tilbuttskog_v2_2816x240.png':o.value==='sick-forest'?'assets/worlds/tilbuttskogen-v2/syk_tilbuttskog_v2_2816x240.png':'';return{id:`background-${o.value}`,name:o.textContent,category:'background',type:'background',preset:o.value,size:[2816,240],layer:'background',parallax:.125,palette:['#8bc9d3','#527e56','#365e3b'],...(backgroundAsset?{backgroundAsset}:{}),preview:{kind:backgroundAsset?'background-image':'forest'},description:backgroundAsset?'Tilbuttskogen v2 · panoramabakgrunn med 7/8 parallax øverst og 1:1 i nedre bånd.':'Bakgrunnstema med lagvis dybde.'}});
    addOptions('#treeModule','platform',o=>{const m=getTreeModules().find(x=>x.id===o.value);return m?{id:`module-${m.id}`,sourceId:m.id,name:m.name,category:m.layer==='background'?'background-module':'platform',type:'tree-module',size:m.size,layer:m.layer,collision:m.collision,role:m.role,palette:['#54341f','#936034','#43823a','#92bf43'],preview:{kind:m.id==='leaf-canopy'?'canopy':'module'}}:null});
    addOptions('#enemyType','enemy',o=>{const c=getCharacters().find(x=>x.id===o.value);return c?{id:`enemy-${c.id}`,sourceId:c.id,name:c.name,category:'enemy',type:'enemy',size:c.frame,role:c.role,behavior:clone(c.behavior||{}),palette:c.palette||PALETTE_FALLBACK,spriteAsset:c.spriteAsset,preview:{kind:'enemy'},description:c.status}:null});
    addOptions('#characterCatalog','character',o=>{const c=getCharacters().find(x=>x.id===o.value);return c?{id:`character-${c.id}`,sourceId:c.id,name:c.name,category:'character',type:'character',size:c.frame,role:c.role,behavior:clone(c.behavior||{}),palette:c.palette||PALETTE_FALLBACK,spriteAsset:c.spriteAsset,preview:{kind:'character'},description:c.status}:null});
    addOptions('#chestContent','chest',o=>({id:`chest-${o.value}`,name:o.textContent,category:'chest',type:'chest',contents:{type:o.value,count:o.value==='blue-flame'?3:1},size:[20,16],collision:'solid',palette:['#482919','#a8692d','#e4bd43'],preview:{kind:'chest'}}));
    const tools=[['metal','Metallbit'],['checkpoint','Checkpoint'],['boss-area','Bossområde'],['tree-entrance','Treinngang'],['tree-exit','Treutgang'],['character-switch','Karakterbytte']];
    for(const [id,name] of tools)items.push({id:`object-${id}`,sourceId:id,name,category:'object',type:id,size:id==='metal'?[16,16]:[id==='boss-area'?192:24,id==='boss-area'?144:24],collision:id==='metal'?'pickup':id==='checkpoint'?'trigger':'none',palette:['#41270f','#be7019','#ffdd52'],...(id==='metal'?{spriteAsset:'assets/objects/metal-fragment-gold-16x16.png'}:{}),preview:{kind:id==='metal'?'metal':id}});
    items.push({id:'template-start-screen',name:'Startskjerm · Start',category:'start-screen',type:'screen-template',size:[256,240],preview:{kind:'start-screen'},description:'Startskjerm med Start-knapp og sekvens av historiesider før første bane.'},{id:'template-story-screen',name:'Historieskjerm · baneslutt',category:'story-screen',type:'screen-template',size:[256,240],preview:{kind:'story-screen'},description:'Banesluttskjerm med tekst, karakteranimasjoner og handlingsknapper.'},{id:'template-climb-minigame',name:'Minispill · nøkkelklatring',category:'minigame',type:'minigame-template',size:[256,240],preview:{kind:'minigame'},description:'Klatre opp, hent en nøkkel og velg én av tre låste kister.'},{id:'template-story-button',name:'Historieknapp · lenke til bane',category:'story-button',type:'story-button',size:[96,32],preview:{kind:'story-button'},description:'Knapp som kan navngis og lenkes til en bane eller startskjermen.'});
    return items.map(item=>{
      const saved=overrides[item.id];
      const obsoleteMetalPreview=item.id==='object-metal'&&saved?.size?.[0]===24&&!saved.spriteAsset;
      return{...item,...(obsoleteMetalPreview?{}:saved)};
    });
  }
  function all(){return [...builtins,...custom]}
  function setJsonEditorOpen(open){editorPanel.hidden=!open;toggleJson.setAttribute('aria-expanded',String(open));toggleJson.textContent=open?'Skjul JSON':'Rediger JSON'}
  function pick(item){selected=item;editor.value=JSON.stringify(item,null,2);previewCanvas(preview,item,{terrainImage,treeImage});if(item.category==='terrain'){onPlace(clone(item));status.textContent=`${item.name} · terrengpensel valgt · klikk eller dra i banen for å male`}else if(['enemy','character','chest','object','platform','background-module','scenery','start-screen','story-screen','minigame','story-button'].includes(item.category)){onPlace(clone(item));status.textContent=['start-screen','story-screen','minigame','story-button'].includes(item.category)?`${item.name} · mal åpnet`:`${item.name} · valgt · klikk i banen for å plassere`}else status.textContent=`${item.name} · ${labels[item.category]||item.category} · ${item.size?.join('×')||'størrelse mangler'} px`}
  function makeCategoryTabs(){
    if(!tabs)return;
    for(const option of categorySelect.options){
      const button=document.createElement('button');button.type='button';button.className='element-tab';button.id=`element-tab-${option.value}`;button.dataset.category=option.value;button.setAttribute('role','tab');button.setAttribute('aria-controls','elementCards');
      const title=document.createElement('span');title.textContent=option.textContent;const count=document.createElement('small');count.className='element-tab-count';count.setAttribute('aria-hidden','true');button.append(title,count);
      button.onclick=()=>{categorySelect.value=option.value;categorySelect.dispatchEvent(new Event('change',{bubbles:true}))};
      button.onkeydown=event=>{if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;event.preventDefault();const buttons=[...tabs.querySelectorAll('[role="tab"]')],index=buttons.indexOf(button);const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[next].focus();buttons[next].click()};
      tabs.append(button);
    }
  }
  function updateCategoryTabs(){
    if(!tabs)return;
    const items=all(),active=categorySelect.value;
    for(const button of tabs.querySelectorAll('[role="tab"]')){const category=button.dataset.category;const count=category==='all'?items.length:items.filter(item=>item.category===category).length;button.setAttribute('aria-selected',String(category===active));button.tabIndex=category===active?0:-1;button.querySelector('.element-tab-count').textContent=String(count)}
    const selectedTab=tabs.querySelector(`[data-category="${CSS.escape(active)}"]`);if(selectedTab)grid.setAttribute('aria-labelledby',selectedTab.id);
  }
  function refresh(){builtins=collectBuiltins();const filter=categorySelect.value;grid.innerHTML='';for(const item of all().filter(x=>filter==='all'||x.category===filter)){const card=document.createElement('button');card.type='button';card.className='element-card';card.title=`${item.name} · ${labels[item.category]||item.category}`;const mini=document.createElement('canvas');mini.width=64;mini.height=48;previewCanvas(mini,item,{terrainImage,treeImage});const name=document.createElement('span');name.textContent=item.name;const tag=document.createElement('small');tag.textContent=labels[item.category]||item.category;card.append(mini,name,tag);card.onclick=()=>pick(item);grid.append(card)}updateCategoryTabs()}
  function persist(){localStorage.setItem('oow-element-library-v1',JSON.stringify({custom,overrides}));refresh()}
  makeCategoryTabs();categorySelect.onchange=refresh;
  toggleJson.onclick=()=>setJsonEditorOpen(editorPanel.hidden);
  editor.addEventListener('input',()=>{try{const value=JSON.parse(editor.value);previewCanvas(preview,value,{terrainImage,treeImage});status.textContent='Forhåndsvisning oppdatert · lagre for å bruke JSON-en'}catch{status.textContent='JSON-en er ikke gyldig ennå'}});
  document.querySelector('#saveElementJson').onclick=()=>{try{const value=JSON.parse(editor.value);if(!value.id||!value.name||!value.category||!Array.isArray(value.size)||value.size.length!==2||!value.preview?.kind)throw Error('JSON må ha id, name, category, size [bredde,høyde] og preview.kind');if(value.size.some(n=>!Number.isFinite(n)||n<1||n>512))throw Error('Størrelsen må være mellom 1 og 512 piksler');if(value.category==='terrain'&&(!Array.isArray(value.pixelRows)||value.pixelRows.length!==16||value.pixelRows.some(row=>typeof row!=='string'||row.length!==16||/[^0-3]/.test(row))))throw Error('Terreng trenger 16 rader med 16 palettindekser fra 0 til 3');const existingCustom=custom.findIndex(x=>x.id===value.id);if(existingCustom>=0)custom[existingCustom]=value;else if(builtins.some(x=>x.id===value.id))overrides[value.id]=value;else custom.push(value);selected=value;persist();pick(value);if(value.category==='enemy'&&value.sourceId)onEnemyUpdate(value);if(value.category==='terrain'&&value.materialId)onTerrainUpdate(value);status.textContent=`${value.name} lagret · forhåndsvisning og elementdata oppdatert`}catch(error){status.textContent=`Kan ikke lagre JSON: ${error.message}`}};
  document.querySelector('#addNewElement').onclick=()=>{const serial=custom.filter(x=>x.id.startsWith('custom-element-')).length+1,category=categorySelect.value==='all'?'scenery':categorySelect.value,isBackground=['background','background-module'].includes(category),kind=isBackground?'canopy':category==='chest'?'chest':category==='enemy'?'enemy':'root-arch';const item={id:`custom-element-${serial}`,name:'Nytt element',category,type:'custom-element',size:isBackground?[64,48]:[32,32],layer:isBackground?'background':'foreground',collision:'none',parallax:.16,palette:['#49301f','#8d5429','#c17c38','#3f7c31','#8acb39'],preview:{kind},description:'Egendefinert element. Endre feltene i JSON og lagre.'};pick(item);setJsonEditorOpen(true);status.textContent='Nytt element er klart. Rediger JSON-en og trykk «Lagre JSON».'};
  document.querySelector('#placeLibraryElement').onclick=()=>{if(!selected)return status.textContent='Velg et element først';onPlace(clone(selected));status.textContent=`${selected.name} valgt for bruk i banen`};
  document.querySelector('#copyElementJson').onclick=async()=>{try{await navigator.clipboard.writeText(editor.value);status.textContent='JSON kopiert til utklippstavlen'}catch{status.textContent='Nettleseren blokkerte utklippstavlen. Marker JSON-en og kopier manuelt.'}};
  refresh();for(const item of builtins)if(overrides[item.id]?.category==='terrain')onTerrainUpdate({...item,...overrides[item.id]});return{refresh,pick,getSelected:()=>selected,getTerrainRules:()=>Object.fromEntries(all().filter(item=>item.category==='terrain'&&(item.tileValue||item.materialId)).map(item=>[item.tileValue??item.materialId,clone(item)]))};
}
