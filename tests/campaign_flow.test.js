import test from 'node:test';
import assert from 'node:assert/strict';
import {DEFAULT_CAMPAIGN_FLOW,defaultCompletionScreen,normalizeCampaignFlow,buildCampaignTimeline,reorderCampaignTimeline} from '../editor/campaign-flow.js';
import {readFile} from 'node:fs/promises';

test('campaign templates include a Start button and intro link to the first level',()=>{
  const flow=normalizeCampaignFlow();
  assert.equal(flow.startScreen.startLabel,'START');
  assert.equal(flow.startScreen.artworkAsset,'assets/screens/title-screen-oskar-waken.png');
  assert.equal(flow.startScreen.introPages.length,1);
  assert.equal(flow.startScreen.introPages[0].buttons[0].targetLevelId,'01-green-canopy');
  assert.ok(flow.startScreen.introPages[0].characterId);
  assert.ok(flow.startScreen.introPages[0].animationState);
});

test('interactive title screen uses the supplied artwork and advances the campaign timeline',async()=>{
  const html=await readFile(new URL('../editor/index.html',import.meta.url),'utf8');
  const app=await readFile(new URL('../editor/app.js',import.meta.url),'utf8');
  const editor=await readFile(new URL('../editor/campaign-editor.js',import.meta.url),'utf8');
  assert.match(html,/id="startScreenOverlay"/);
  assert.match(html,/id="startScreenStart"[^>]*aria-label="START – gå videre til neste del av tidslinjen"/);
  assert.match(app,/function showTitleScreen\(start,onStart\)/);
  assert.match(app,/startScreenStart\.onclick=\(\)=>\{finishStoryOverlay\(\);onStart\?\.\(\)\}/);
  assert.match(app,/if\(node\.type==='start-screen'\)\{showTitleScreen\(campaignEditor\.flow\.startScreen,advanceCampaign\)/);
  assert.match(app,/startScreenStart\.click\(\)/);
  assert.match(editor,/assets\/screens\/title-screen-oskar-waken\.png/);
  assert.match(editor,/if\(item\.type==='start-screen'\)/);
});

test('campaign timeline sequences the title, intro, levels, ending pages, and minigame',()=>{
  const flow=normalizeCampaignFlow();
  const levels=[{id:'level-one',title:'Skogsstien'},{id:'level-two',title:'Fjellstien'}];
  const timeline=buildCampaignTimeline(flow,levels,{ 'level-one':defaultCompletionScreen('level-one','level-two'), 'level-two':defaultCompletionScreen('level-two',null) });
  assert.deepEqual(timeline.map(node=>node.type),['start-screen','intro-page','level','completion-page','level','completion-page','minigame']);
});

test('timeline cards can be inserted between neighboring campaign steps',()=>{
  const items=[{id:'start'},{id:'level-1'},{id:'story'},{id:'level-2'}];
  assert.deepEqual(reorderCampaignTimeline(items,'story','level-1'),[{id:'start'},{id:'story'},{id:'level-1'},{id:'level-2'}]);
  assert.deepEqual(reorderCampaignTimeline(items,'story','level-2',true),[{id:'start'},{id:'level-1'},{id:'level-2'},{id:'story'}]);
});

test('editor orders the element library between canvas tools and the timeline',async()=>{
  const html=await readFile(new URL('../editor/index.html',import.meta.url),'utf8');
  const editor=await readFile(new URL('../editor/campaign-editor.js',import.meta.url),'utf8');
  const tools=html.indexOf('class="stage-edit-controls"'),timeline=html.indexOf('class="timeline-panel stage-timeline"'),library=html.indexOf('class="panel element-library-panel"');
  assert.ok(tools>=0&&timeline>tools&&timeline<library,'library and timeline follow the build toolbar in the source');
  assert.match(html,/\.canvas-tools\{order:5/);
  assert.match(html,/\.element-library-panel\{order:6/);
  assert.match(html,/\.stage-timeline\{order:7/);
  assert.match(html,/class="campaign-timeline"/);
  assert.match(editor,/class="timeline-thumb"/);
  assert.match(editor,/timelineCardWidth\(item\)/);
  assert.match(editor,/blocks\*4\.5/);
});

test('canvas lower edge resizes the editor and zooms its pixel canvas',async()=>{
  const html=await readFile(new URL('../editor/index.html',import.meta.url),'utf8');
  const app=await readFile(new URL('../editor/app.js',import.meta.url),'utf8');
  assert.match(html,/id="canvasResize"[^>]*aria-valuemin="168"/);
  assert.match(html,/\.canvas-resizer\{[^}]*cursor:ns-resize/s);
  assert.match(app,/canvasResize\?\.addEventListener\('pointerdown'/);
  assert.match(app,/canvasResize\?\.addEventListener\('pointermove'/);
  assert.match(app,/canvasWrap\.style\.height=`\$\{height\}px`/);
  assert.match(app,/canvas\.style\.width=`\$\{width\}px`/);
  assert.match(app,/localStorage\.setItem\('oow-editor-zoom'/);
});

test('timeline opens screens for editing and shows an insertion marker while dragging',async()=>{
  const html=await readFile(new URL('../editor/index.html',import.meta.url),'utf8');
  const editor=await readFile(new URL('../editor/campaign-editor.js',import.meta.url),'utf8');
  assert.match(html,/Klikk på en historieskjerm for å redigere den/);
  assert.match(html,/Dra kortene for å endre rekkefølgen/);
  assert.match(html,/\.timeline-drop-marker\{[^}]*#a7f5a9/s);
  assert.match(editor,/async openTimelineNode\(id\)/);
  assert.match(editor,/this\.open\('start-screen'\)/);
  assert.match(editor,/this\.dropAfter=event\.clientX>=bounds\.left\+bounds\.width\/2/);
});

test('canvas painting follows and interpolates pointer drags, with chest anchored in the clicked tile',async()=>{
  const app=await readFile(new URL('../editor/app.js',import.meta.url),'utf8');
  assert.match(app,/function paintAlong\(e\)/);
  assert.match(app,/function paintOneCell\(x,y\)/);
  assert.match(app,/else if\(tool==='chest'\)\{const width=20,height=16;level\.objects\.push\(\{type:'chest',x:px\+\(cell-width\)\/2,y:py\+\(cell-height\)\/2/);
  assert.match(app,/objectIntersectsCell\(o,x,y,cell,characterById\)/);
});

test('undo is in the canvas toolbar and history is not truncated',async()=>{
  const html=await readFile(new URL('../editor/index.html',import.meta.url),'utf8');
  const app=await readFile(new URL('../editor/app.js',import.meta.url),'utf8');
  const toolbar=html.slice(html.indexOf('class="canvas-tools"'),html.indexOf('</div>',html.indexOf('class="canvas-tools"')));
  assert.match(toolbar,/id="undo"/);
  assert.doesNotMatch(html.slice(html.indexOf('id="editorControls"'),html.indexOf('</section>',html.indexOf('id="editorControls"'))),/id="undo"/);
  assert.match(app,/function snapshot\(\)\{history\.push\(JSON\.stringify\(level\)\)/);
  assert.doesNotMatch(app,/history\.length>60/);
});

test('completion templates use the next timeline item by default',()=>{
  assert.equal(defaultCompletionScreen('level-1','level-2').onComplete,'next-timeline');
  assert.equal(defaultCompletionScreen('last-level',null).onComplete,'next-timeline');
});

test('minigame template contains a climb, key, and three reward chests',()=>{
  const game=normalizeCampaignFlow(DEFAULT_CAMPAIGN_FLOW).minigame;
  assert.equal(game.climbHeightBlocks,14);
  assert.deepEqual(game.chestRewards,['health','life','blue-flame']);
});
