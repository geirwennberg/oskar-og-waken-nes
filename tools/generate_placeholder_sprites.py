from pathlib import Path
import struct,zlib
root=Path(__file__).resolve().parents[1]/'assets'/'characters'
# 16x16 original, deliberately rough placeholder sprite concepts. '.' is transparent.
shapes={
'Oskar':[
'......hhhh......','.....hhhhhh.....','.....hhehhh.....','.....hssssh.....','.....hssssh.....','......ssss......','.....tttttt.....','.....tttttt.....','.....bbbbbb.....','.....bbbbbb.....','......bbbbb.....','......rr.rr.....','.....gg...gg....','....ggg...ggg...','................','................'],
'Ingrid':[
'.....hhhhhh.....','....hhhhhhhh....','....hheeeehhh...','....hssssh.h....','.....sssss.h....','......ssss......','.....pppppp.....','....pppppppp....','....pppppppp....','.....pppppp.....','......pppp......','.....rr..rr.....','.....rr..rr.....','....rr....rr....','................','................'],
'Waken':[
'......bb........','.....bbbb..hh...','...bbbbbb.hhhh..','..bbbbbbbhh....','..bbbbeebb......','..bbbsbbbbb.....','..bbbbbbbbbbb...','...bbbbbbbbbbb..','....bbbbbbbbb...','.....bbbbbbbb...','......lllbbb....','.......llbbb....','......bbbbb.....','....bbbb..bbbb..','...bb..........','................'],
'Meiken':[
'......gg........','.....gggg..hh...','...gggggg.hhhh..','..ggggggghh....','..ggggeegg......','..gggs gggg.....','..ggggggggggg...','...ggggggggggg..','....ggggggggg...','.....gggggggg...','......lllggg....','.......llggg....','......ggggg.....','....gggg..gggg..','...gg..........','................'],
'Beiken':[
'......bb........','.....bbbb.......','....bwwwwb......','...bbwwwwbb.....','....wwwwww......','.....wwww.......','....bbbbbb......','...bbbbbbbb.....','..bbbbbbbbbb....','..bbbeebbbb.....','...bbbbbbbb.....','....bb..bb......','....bb..bb......','...bb....bb.....','...bb....bb.....','................'],
'Mjaufi':[
'....gg....gg....','....gggggggg....','...ggwwwwwwgg...','..ggweeeewwgg...','..ggwsswsswgg...','..ggwwkwwwwgg...','...ggwwwwwwgg...','....gggggggg....','.....gttttg.....','....gttttttg....','....gttttttg....','.....ggttgg.....','......gggg......','.....gg..gg.....','....gg....gg....','................'],
'Eikor':[
'....gggggggg....','..gggggggggggg..','.gggwwggggwwggg.','ggggwwggggwwgggg','gggggggggggggggg','gggggggggggggggg','...gggggggggg...','..gggggggggggg..','..gggmmggmmggg..','...ggmmmmmmgg...','....gggggggg....','....gggggggg....','...gggg..gggg...','..gggg....gggg..','..rr........rr..','................'],
'Wizard':[
'......pppp......','.....pppppp.....','....pppppppp....','...pppwwwwppp...','..pppwwwwwwppp..','..pppweeeewppp..','...ppwwsswwpp...','....ppwwwwpp....','.....pppppp.....','.....pppppp.....','....pppppppp....','...pppppppppp...','..pppp..pppppp..','..pppp..pppppp..','.....pp..pp......','....gg....gg.....']}
pal={'.':(0,0,0,0),'h':(125,77,42,255),'s':(244,205,158,255),'t':(239,231,208,255),'b':(40,113,207,255),'r':(212,69,69,255),'g':(67,141,68,255),'p':(223,124,191,255),'l':(163,207,232,255),'w':(238,245,231,255),'e':(39,48,56,255),'k':(36,40,42,255),'m':(112,146,91,255)}
# Correct hand-spaced typo in Meiken rows to maintain exact 16 cells.
shapes['Meiken'][5]='..gggsggggg.....'
W,H=64,32
rgba=bytearray(W*H*4)
for si,(name,rows) in enumerate(shapes.items()):
 ox=(si%4)*16;oy=(si//4)*16
 for y,row in enumerate(rows):
  row=row.ljust(16,'.')[:16]
  for x,ch in enumerate(row):
   c=pal.get(ch,(0,0,0,0));i=((oy+y)*W+ox+x)*4;rgba[i:i+4]=bytes(c)
def chunk(t,d):return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
raw=b''.join(b'\0'+rgba[y*W*4:(y+1)*W*4] for y in range(H))
png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',W,H,8,6,0,0,0))+chunk(b'IDAT',zlib.compress(raw))+chunk(b'IEND',b'')
root.mkdir(parents=True,exist_ok=True);(root/'placeholder_characters.png').write_bytes(png)
(root/'placeholder_characters.json').write_text('''{\n  "status": "temporary-placeholder-art",\n  "tileSize": [16, 16],\n  "sheetSize": [64, 32],\n  "characters": [\n'''+',\n'.join(f'    {{"name": "{n}", "x": {(i%4)*16}, "y": {(i//4)*16}, "width": 16, "height": 16}}' for i,n in enumerate(shapes))+'''\n  ],\n  "note": "Original text-based placeholder pixels. Replace or revise after creative review and reference-image integration."\n}\n''')
print('wrote',root/'placeholder_characters.png')
