# Pratinjau ekspresi: python3 tools/prev_faces.py mc_m x0 y0 x1 y1 -> /tmp/prev_<k>.png
import sys,json,os
from PIL import Image
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/public'
t=open(R+'/faces.js').read();F=json.loads(t[t.index('=')+1:].strip().rstrip(';'))
k=sys.argv[1];box=tuple(int(v) for v in sys.argv[2:6]);sc=float(sys.argv[6]) if len(sys.argv)>6 else 1
base=Image.open(f'{R}/assets/chars/{k}.png').convert('RGBA');ims=[base.crop(box)]
names=['idle']
for s,b in F[k].items():
    c=base.copy();c.alpha_composite(Image.open(f'{R}/assets/faces/{k}_{s}.png'),(b[0],b[1]));ims.append(c.crop(box));names.append(s)
w,h=ims[0].size;cols=4;rows=(len(ims)+cols-1)//cols
S=Image.new('RGBA',(w*cols,h*rows),(60,60,90,255))
from PIL import ImageDraw
for i,im in enumerate(ims):
    S.alpha_composite(im,((i%cols)*w,(i//cols)*h));ImageDraw.Draw(S).text(((i%cols)*w+4,(i//cols)*h+4),names[i],fill=(255,255,0,255))
if sc!=1:S=S.resize((int(S.width*sc),int(S.height*sc)))
S.save(f'/tmp/prev_{k}.png')
