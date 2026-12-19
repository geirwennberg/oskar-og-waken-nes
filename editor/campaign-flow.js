export const DEFAULT_CAMPAIGN_FLOW={
  version:1,
  startScreen:{title:'Oskar&Ingrid The Quest of Tobut Forest',startLabel:'START',artworkAsset:'assets/screens/title-screen-oskar-waken.png',introPages:[{id:'intro-1',title:'Et eventyr begynner',text:'Tilbuttskogen trenger hjelp. Bli med Oskar på eventyr!',characterId:'oskar',animationState:'idle',duration:4,buttons:[{label:'Start bane 1',targetLevelId:'01-green-canopy'}]}]},
  minigame:{title:'Klatre etter nøkkelen',instructions:'Klatre opp, hent nøkkelen og lås opp én av de tre kistene.',climbHeightBlocks:14,chestRewards:['health','life','blue-flame']}
};

export function normalizeCampaignFlow(value={}){
  const copy=structuredClone(DEFAULT_CAMPAIGN_FLOW);
  if(value.startScreen)copy.startScreen={...copy.startScreen,...value.startScreen,introPages:Array.isArray(value.startScreen.introPages)?value.startScreen.introPages:copy.startScreen.introPages};
  if(value.minigame)copy.minigame={...copy.minigame,...value.minigame,chestRewards:Array.isArray(value.minigame.chestRewards)?value.minigame.chestRewards:copy.minigame.chestRewards};
  if(Array.isArray(value.timeline))copy.timeline=value.timeline;
  return copy;
}

export function defaultCompletionScreen(levelId,nextLevelId){
  return{title:'Bane fullført!',pages:[{id:`completion-${levelId}-1`,title:'Godt jobbet!',text:'Du har hjulpet Tilbuttskogen videre.',characterId:'oskar',animationState:'celebrate',duration:4,buttons:[]}],onComplete:'next-timeline',sourceLevelId:levelId};
}

export function buildCampaignTimeline(flow,manifest,completionScreens={}){
  const nodes=[{id:'start',type:'start-screen',label:'Startskjerm'}];
  for(const page of flow.startScreen.introPages)nodes.push({id:`intro:${page.id}`,type:'intro-page',label:page.title||'Historieside'});
  manifest.forEach((level,index)=>{
    nodes.push({id:`level:${level.id}`,type:'level',levelId:level.id,label:level.title});
    const screen=completionScreens[level.id];for(const [pageIndex,page]of(screen?.pages||[]).entries())nodes.push({id:`completion:${level.id}:${page.id||pageIndex}`,type:'completion-page',levelId:level.id,pageId:page.id||String(pageIndex),label:page.title||`Historie etter ${level.title}`});
  });
  nodes.push({id:'minigame:key-climb',type:'minigame',label:flow.minigame.title||'Minispill · nøkkelklatring'});
  const byId=new Map(nodes.map(node=>[node.id,node]));const ordered=[];for(const existing of flow.timeline||[]){const node=byId.get(existing.id);if(node&&!ordered.some(item=>item.id===node.id))ordered.push(node)}for(const node of nodes)if(!ordered.some(item=>item.id===node.id))ordered.push(node);flow.timeline=ordered.map(node=>({...node}));return flow.timeline;
}

export function reorderCampaignTimeline(items,fromId,toId,after=false){
  const ordered=[...items],from=ordered.findIndex(item=>item.id===fromId);if(from<0)return ordered;
  const [item]=ordered.splice(from,1),target=toId?ordered.findIndex(node=>node.id===toId):ordered.length;
  if(target<0)return [...ordered.slice(0,from),item,...ordered.slice(from)];
  ordered.splice(Math.min(ordered.length,target+(after&&toId?1:0)),0,item);return ordered;
}
