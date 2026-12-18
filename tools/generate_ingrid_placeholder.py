"""Generate an original temporary 16x26 Ingrid walking strip from the supplied character sheet."""
from pathlib import Path
import json,struct,zlib
root=Path(__file__).resolve().parents[1]/'assets'/'characters'
rows=[
'......hhhh......','....hhhhhhhh....','...hhhhhhhhhh...','..hhhhhshhhhhh..','..hhhhsssshhhhh.','..hhssseessshhh..','..hhssseessshhh..','...hssssssssh....','....hssssssh.....','.....sssss.......','......ss..........','.....pppppp......','....pppppppp.....','...pppppppppp....','...pppppppppp....','....pppppppp.....','.....pppppp......','.....pp..pp......','.....pp..pp......','.....ww..ww......','.....rr..rr......','....rr....rr.....','................','................']
rows.extend(['....rr....rr.....','....rr....rr.....'])
rows=[r.ljust(16,'.')[:16] for r in rows]
palette={'.':(0,0,0,0),'h':(236,183,48,255),'s':(248,210,167,255),'e':(48,70,95,255),'p':(226,63,142,255),'w':(244,242,230,255),'r':(220,65,72,255)}
frames=[]
for phase in range(4):
 frame=[list(r) for r in rows]
 if phase in (1,3):
  frame[20]=list('....ww....ww....');frame[21]=list('....rr....rr....')
 if phase==2:
  frame[18]=list('......pppp......');frame[19]=list('.....ww..ww.....')
 frames.append(frame)
W,H=64,26;rgba=bytearray(W*H*4)
for f,frame in enumerate(frames):
 for y,row in enumerate(frame):
  for x,ch in enumerate(row):
   i=(y*W+f*16+x)*4;rgba[i:i+4]=bytes(palette[ch])
def chunk(t,d):return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
raw=b''.join(b'\0'+rgba[y*W*4:(y+1)*W*4] for y in range(H))
png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',W,H,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(raw))+chunk(b'IEND',b'')
root.mkdir(parents=True,exist_ok=True);(root/'ingrid_provisional_walk_16x26.png').write_bytes(png)
(root/'ingrid_provisional_walk_16x26.json').write_text(json.dumps({'status':'provisional','frameSize':[16,26],'visibleTarget':[13,26],'sheetSize':[W,H],'frames':[{'index':i,'x':i*16,'y':0,'width':16,'height':26,'durationFrames':6} for i in range(4)],'designBasis':'User-provided Ingrid design sheet in this conversation. Blond hair with clips, pink princess-inspired dress, and pink shoes. User-selected target is about 20% shorter and narrower than Oskar 16x32. Temporary generated pixel art; unapproved.'},ensure_ascii=False,indent=2)+'\n')
print(root/'ingrid_provisional_walk_16x26.png')
