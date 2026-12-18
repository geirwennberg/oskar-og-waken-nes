"""Generate a provisional NES-scale 32x32 Waken sprite strip from the supplied design sheet."""
from pathlib import Path
import json,struct,zlib
root=Path(__file__).resolve().parents[1]/'assets'/'characters'
# 16x16 source grid, doubled to a 32x32 gameplay sprite. Profile dragon with horns, cream belly, purple wings.
base=[
'................','...t..t.........','...tttt.........','..tbbbt..t......','..tbbbbtttt.....','.tbbbbbbbbbt....','.tbbbwkbbbbbb...','.tbbbobbbbbbbl..','..tbbbbbbbbbbll.','...tbbbbbbbllll.','....pbbbbbblll..','...ppppbbbbll...','..ppdpppbbb.....','.ppp..bbbbb......','......bb.bb......','.....tt....tt....']
# Canonicalize rows to 16 pixels.
base=[r.ljust(16,'.')[:16] for r in base]
palette={'.':(0,0,0,0),'b':(34,124,229,255),'d':(20,74,166,255),'l':(239,222,180,255),'t':(226,177,82,255),'p':(172,137,213,255),'o':(26,40,66,255),'w':(248,249,242,255),'k':(19,28,43,255)}
frames=[]
for phase in range(4):
 g=[list(r) for r in base]
 # Four friendly wing silhouettes and alternating feet suggest a flap/walk cycle.
 if phase==0:g[10]=list('...pbbbbbbbll...');g[11]=list('..ppppbbbbbll...')
 elif phase==1:g[9]=list('..pppbbbbbbbll..');g[10]=list('.pppppbbbbbll...')
 elif phase==2:g[10]=list('..ppbbbbbbblll..');g[11]=list('...pppbbbblll...')
 else:g[9]=list('...pppbbbbbbll..');g[10]=list('..pppppbbbbbll..')
 frames.append(g)
W,H=128,32;rgba=bytearray(W*H*4)
for f,grid in enumerate(frames):
 for y,row in enumerate(grid):
  for x,ch in enumerate(row):
   color=palette.get(ch,(0,0,0,0))
   for dy in range(2):
    for dx in range(2):
     xx=f*32+x*2+dx;yy=y*2+dy;i=(yy*W+xx)*4;rgba[i:i+4]=bytes(color)
def chunk(t,d):return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
raw=b''.join(b'\0'+rgba[y*W*4:(y+1)*W*4] for y in range(H))
png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',W,H,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(raw))+chunk(b'IEND',b'')
root.mkdir(parents=True,exist_ok=True);(root/'waken_provisional_flight_32x32.png').write_bytes(png)
(root/'waken_provisional_flight_32x32.json').write_text(json.dumps({'status':'provisional','frameSize':[32,32],'sheetSize':[W,H],'frames':[{'index':i,'x':i*32,'y':0,'width':32,'height':32,'durationFrames':5} for i in range(4)],'designBasis':'User-provided Waken sheet in this conversation. Blue dragon, tan horns/spikes, pale belly, lilac wings, large friendly eye. Provisional pixel interpretation, unapproved.'},ensure_ascii=False,indent=2)+'\n')
print(root/'waken_provisional_flight_32x32.png')
