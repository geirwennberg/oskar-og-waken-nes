import test from 'node:test';
import assert from 'node:assert/strict';
import {DEFAULT_CAMPAIGN_FLOW,defaultCompletionScreen,normalizeCampaignFlow,buildCampaignTimeline} from '../editor/campaign-flow.js';
import {readFile} from 'node:fs/promises';

test('campaign templates include a Start button and intro link to the first level',()=>{
  const flow=normalizeCampaignFlow();
  assert.equal(flow.startScreen.startLabel,'Start');
  assert.equal(flow.startScreen.introPages.length,1);
  assert.equal(flow.startScreen.introPages[0].buttons[0].targetLevelId,'01-green-canopy');
  assert.ok(flow.startScreen.introPages[0].characterId);
  assert.ok(flow.startScreen.introPages[0].animationState);
});

test('campaign timeline sequences the title, intro, levels, ending pages, and minigame',()=>{
  const flow=normalizeCampaignFlow();
  const levels=[{id:'level-one',title:'Skogsstien'},{id:'level-two',title:'Fjellstien'}];
  const timeline=buildCampaignTimeline(flow,levels,{ 'level-one':defaultCompletionScreen('level-one','level-two'), 'level-two':defaultCompletionScreen('level-two',null) });
  assert.deepEqual(timeline.map(node=>node.type),['start-screen','intro-page','level','completion-page','level','completion-page','minigame']);
});

test('editor places proportional mini-preview timeline below the build toolbar',async()=>{
  const html=await readFile(new URL('../editor/index.html',import.meta.url),'utf8');
  const editor=await readFile(new URL('../editor/campaign-editor.js',import.meta.url),'utf8');
  const tools=html.indexOf('class="stage-edit-controls"'),timeline=html.indexOf('class="timeline-panel stage-timeline"'),library=html.indexOf('class="panel element-library-panel"');
  assert.ok(tools>=0&&timeline>tools&&timeline<library,'timeline follows the build toolbar and precedes the library');
  assert.match(html,/class="campaign-timeline"/);
  assert.match(editor,/class="timeline-thumb"/);
  assert.match(editor,/timelineCardWidth\(item\)/);
  assert.match(editor,/blocks\*4\.5/);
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
