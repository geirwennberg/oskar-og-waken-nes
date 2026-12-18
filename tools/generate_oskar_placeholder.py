"""Create a provisional 16x32 Oskar walking strip from the supplied written/visual brief."""
from pathlib import Path
import json, struct, zlib
root=Path(__file__).resolve().parents[1]/'assets'/'characters'
# 16-pixel-wide upright sprite: sandy tousled hair, blue T-shirt, grey trousers, green/white trainers.
rows=[
'................','.....hhhhhh.....','...hhhhhhhhhh...','..hhhhhhhhhhhh..','..hhhhhsshhhhhh.','..hhhhsssssshhh.','..hhssseesssshh.','..hhssseesssshh.','...hsssssssssh..','....hsssssssh...','.....sssss......','......ss........','....bbbbbbbb....','...bbbbbbbbbb...','..bbbbbbbbbbbb..','..bbbbbbbbbbbb..','..bbbbbbbbbbbb..','...bbbbbbbbbb...','....bbbbbbbb....','.....gggggg.....','....gggggggg....','....gggggggg....','....gggggggg....','....gggg..gg....','....ggg....gg...','....gg......gg..','...ggg......ggg.','..wwgg......ggww','..wwgg......ggww','...ggg......ggg.','................','................']
assert len(rows)==32 and all(len(r)==16 for r in rows)
palette={'.':(0,0,0,0),'h':(201,124,42,255),'s':(247,205,160,255),'e':(36,39,42,255),'b':(38,100,207,255),'g':(146,151,158,255),'w':(239,242,234,255)}
# Six close keyframes with alternating foot placements. Keep head and torso stable for NES-friendly animation.
frames=[]
for phase in range(6):
 frame=[list(r) for r in rows]
 if phase in (1,4):
  frame[26]=list('...ggg....ggg...');frame[27]=list('..wwgg....ggww..');frame[28]=list('..wwgg....ggww..')
 elif phase in (2,5):
  frame[24]=list('...ggg....ggg...');frame[25]=list('..wwgg....ggww..')
 elif phase==3:
  frame[24]=list('....gg....gg....');frame[25]=list('....gg....gg....');frame[27]=list('...wwgg..ggww...')
 frames.append(frame)
W,H=16*6,32;rgba=bytearray(W*H*4)
for f,frame in enumerate(frames):
 for y,row in enumerate(frame):
  for x,ch in enumerate(row):
   i=(y*W+f*16+x)*4;rgba[i:i+4]=bytes(palette[ch])
def chunk(t,d):return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
raw=b''.join(b'\0'+rgba[y*W*4:(y+1)*W*4] for y in range(H))
png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',W,H,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(raw))+chunk(b'IEND',b'')
root.mkdir(parents=True,exist_ok=True);(root/'oskar_provisional_walk_16x32.png').write_bytes(png)
(root/'oskar_provisional_walk_16x32.json').write_text(json.dumps({'status':'provisional','frameSize':[16,32],'sheetSize':[W,H],'frames':[{'index':i,'x':i*16,'y':0,'width':16,'height':32,'durationFrames':4} for i in range(6)],'designBasis':'User-provided Oskar design sheet in this conversation. Sandy tousled hair, blue T-shirt, grey trousers, green-and-white trainers. This generated pixel art is temporary and has not been approved.'},ensure_ascii=False,indent=2)+'\n')
print(root/'oskar_provisional_walk_16x32.png')
