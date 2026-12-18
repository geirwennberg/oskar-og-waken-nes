"""Generate editable, provisional campaign level layouts from documented design targets."""
import json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
W,H=192,15
specs=[
 ('01-green-canopy','Den grønne skogen','forest','Enclosed forest path with the first tree-climbing lesson.','Enchanted Giant Beetle',[(24,),(42,),(61,),(78,),(94,),(112,),(130,),(148,),(166,),(181,)]),
 ('02-brook-and-falls','Bekkene og fossene','brook','Cross shallow streams, stepping stones, and a waterfall ledge.','Hubert',[(23,),(40,),(58,),(76,),(94,),(111,),(130,),(148,),(166,),(181,)]),
 ('03-high-boughs','De høye tretoppene','canopy','A vertical branch route with optional Waken flight rewards.','Enchanted Raven',[(24,),(42,),(60,),(78,),(96,),(114,),(132,),(150,),(168,),(183,)]),
 ('04-under-the-roots','Under røttene','roots','A hollow giant tree descends into root chambers and climbs out again.','Root King',[(23,),(41,),(59,),(77,),(95,),(113,),(131,),(149,),(167,),(182,)]),
 ('05-wilting-marsh','Den visnende myra','marsh','Withered trees, sinking ground motifs, and safe dry stepping routes.','Enchanted Bog Troll',[(23,),(41,),(59,),(77,),(95,),(113,),(131,),(149,),(167,),(182,)]),
 ('06-forgotten-ruins','De glemte ruinene','ruins','Broken forest stonework, bridges, and a readable ruin route.','Stone Warden',[(24,),(42,),(60,),(78,),(96,),(114,),(132,),(150,),(168,),(183,)]),
 ('07-shadow-clearing','Den mørke lysningen','dark-forest','A late-game forest route showing severe loss of leaves and light.','',[(24,),(42,),(60,),(78,),(96,),(114,),(132,),(150,),(168,),(183,)]),
 ('08-mountain-pass','Stien mot Dragefjellet','mountain','A rocky approach with tree remnants and exposed gaps.','',[(24,),(42,),(60,),(78,),(96,),(114,),(132,),(150,),(168,),(183,)]),
 ('09-wizard-outskirts','Trollmannens utkant','dark-forest','A final forest approach with an optional high route and a quiet checkpoint.','',[(24,),(42,),(60,),(78,),(96,),(114,),(132,),(150,),(168,),(183,)])]
biomes={'forest':'Lush green trees, flowers, bright sky','brook':'Clear stream, waterfall mist, green banks','canopy':'Open sky, distant forest canopy, layered boughs','roots':'Dark hollow oak interior, roots and bark','marsh':'Withered reeds, gray-green trees, muted sky','ruins':'Old stone arches reclaimed by vines','dark-forest':'Sparse bare trees, dim sky, few remaining leaves','mountain':'Forest foothills, stone ledges, distant mountain'}

def build(spec,idx):
 id,title,bg,desc,boss,metal_xs=spec; tiles=[0]*(W*H)
 # Full floor is explicit; selected stream and chasm areas are gaps with traversable bridge tiles.
 for x in range(W): tiles[13*W+x]=1;tiles[14*W+x]=1
 gaps=[(34,37),(86,89),(138,141)] if idx in (1,2,4,7) else [(48,51),(119,122)]
 for a,b in gaps:
  for x in range(a,b+1):tiles[13*W+x]=tiles[14*W+x]=0
 # Three distinctive elevation sequences per level, with shared navigation rhythm but varied silhouettes.
 for x in range(14,W-8,13):
  rise=1+((x//13+idx)%3)
  y=13-rise
  for xx in range(x,x+4): tiles[y*W+xx]=2
 # Hollow-tree / canopy / ruin bonus platform pockets.
 if bg in ('canopy','roots','ruins'):
  for x,y,n in [(29,7,7),(67,5,8),(103,8,7),(155,6,9)]:
   for xx in range(x,x+n): tiles[y*W+xx]=2
 # Common readable opening / midcourse / exit pauses.
 for x in range(6,14): tiles[12*W+x]=0
 objs=[{'type':'checkpoint','x':96*16,'y':12*16,'label':'Midway checkpoint'}, {'type':'exit','x':(W-5)*16,'y':12*16}]
 # Collectibles are split into exactly 30 route-visible and 10 optional elevated placements.
 metal_id=0
 for cluster,cx in enumerate(metal_xs):
  for n in range(3):
   metal_id+=1
   y=(10 if n==1 else 11)*16
   objs.append({'type':'metal','x':cx[0]*16+n*8,'y':y,'route':'main','id':f'{id}-metal-{metal_id:02d}'})
  metal_id+=1
  objs.append({'type':'metal','x':cx[0]*16+8,'y':(6+cluster%3)*16,'route':'optional','id':f'{id}-metal-{metal_id:02d}'})
 # Enemy groups move between safe open stretches. The editor can retune their type and patrol width.
 enemy_types=['enchanted-beetle','larva','spider','spell-bird','mushroom-creature']
 for j,x in enumerate([27,54,73,105,127,158,174]):
  objs.append({'type':'enemy','enemyType':enemy_types[(idx+j)%len(enemy_types)],'x':x*16,'y':12*16,'patrol':4,'facing':1 if j%2==0 else -1})
 objs += [
  {'type':'chest','x':69*16,'y':8*16,'contents':{'type':'blue-flame','count':3}},
  {'type':'chest','x':160*16,'y':5*16,'contents':{'type':'green-flame','count':1},'route':'optional'},
  {'type':'tree-entrance','x':42*16,'y':10*16,'prefab':'hollow-oak-small'},
  {'type':'tree-exit','x':54*16,'y':6*16,'prefab':'hollow-oak-small'}]
 if boss:
  objs += [{'type':'boss-area','x':166*16,'y':4*16,'width':18*16,'height':9*16,'boss':boss,'fragment':idx+1},
           {'type':'chest','x':176*16,'y':11*16,'contents':{'type':'diamond-fragment','count':1},'lockedUntil':'boss-defeated'}]
 # Background art is parameterized by named backdrop and stages of forest decay.
 decay=min(3,max(0,idx//2))
 return {'id':id,'title':title,'proposal':True,'status':'editable-proposal','description':desc,'biome':bg,'background':{'preset':bg,'description':biomes[bg],'decayStage':decay,'parallax':True},'width':W,'height':H,'spawn':{'x':3*16,'y':11*16},'exit':{'x':(W-5)*16,'y':12*16},'tiles':tiles,'backgroundTiles':[0]*(W*H),'objects':objs,'boss':boss or None,'diamondFragment':idx+1 if boss else None,'collectibleTarget':{'metal':40,'mainRoute':30,'optionalRoute':10},'music':'forest-'+bg,'notes':'Codex-authored first-pass proposal. All placements, spacing, object types, and lengths are intended for free editing in the browser editor.'}

out=ROOT/'levels';out.mkdir(exist_ok=True)
levels=[]
for i,s in enumerate(specs):
 d=build(s,i);(out/f'{d["id"]}.json').write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n');levels.append({'id':d['id'],'title':d['title'],'file':f'{d["id"]}.json','proposal':True})
# Final location is a separate special stage, preserving the nine ordinary-stage count.
final={'id':'10-dragon-mountain-final','title':'Dragefjellet – finalen','proposal':True,'status':'editable-proposal','description':'Enter through three locks, defeat the wizard, then walk freely through the prison and use the same keys to free Mjaufi, Meiken, and Beiken.','biome':'dragon-mountain','background':{'preset':'dragon-mountain','description':'Dark stone mountain interior, sparse dead trees, purple-lit cave sky','decayStage':3,'parallax':True},'width':128,'height':15,'spawn':{'x':3*16,'y':11*16},'exit':{'x':119*16,'y':12*16},'tiles':[1 if y in (13,14) else 0 for y in range(15) for x in range(128)],'backgroundTiles':[0]*(128*15),'objects':[{'type':'three-lock-gate','x':18*16,'y':9*16,'keysRequired':3},{'type':'checkpoint','x':55*16,'y':12*16,'label':'Before wizard chamber'},{'type':'boss-area','x':68*16,'y':4*16,'width':26*16,'height':9*16,'boss':'Evil Wizard','phaseCount':3,'finalBoss':True},{'type':'chest','x':86*16,'y':11*16,'contents':{'type':'diamond-fragment','count':1},'lockedUntil':'boss-defeated'},{'type':'prison','x':101*16,'y':10*16,'cells':[{'friend':'Mjaufi','keyId':1},{'friend':'Meiken','keyId':2},{'friend':'Beiken','keyId':3}],'noEnemies':True,'noTimeLimit':True}], 'boss':'Evil Wizard','diamondFragment':7,'keysRequired':3,'collectibleTarget':{'metal':0},'music':'dragon-mountain-final','notes':'Special finale. All elements are editable and provisional.'}
(out/f'{final["id"]}.json').write_text(json.dumps(final,ensure_ascii=False,indent=2)+'\n');levels.append({'id':final['id'],'title':final['title'],'file':f'{final["id"]}.json','proposal':True})
(out/'index.json').write_text(json.dumps({'schemaVersion':2,'levels':levels},ensure_ascii=False,indent=2)+'\n')
