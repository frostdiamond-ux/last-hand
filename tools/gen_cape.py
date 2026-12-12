# Lapisan jubah (panel putih) untuk MC cowok dan Lucien: python3 tools/gen_cape.py
# Dipasang di ATAS lengan penahan senjata (rig.js), jadi lengan tampak keluar dari bawah jubah.
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
A='public/assets/chars'
for k in ['mc_m','lucien']:
    im=Image.open(f'{A}/{k}.png').convert('RGBA');a=np.array(im)
    rgb=a[...,:3].astype(int);al=a[...,3]
    light=(rgb.min(axis=2)>185)&(al>200)
    light[:345]=False
    light=ndi.binary_closing(light,iterations=3)
    lab,n=ndi.label(light)
    sizes=ndi.sum(light,lab,range(1,n+1))
    keep=[i+1 for i,s in enumerate(sizes) if s>15000]
    m=np.isin(lab,keep)
    m=ndi.binary_fill_holes(m)
    m=ndi.binary_dilation(m,iterations=7)&(al>0)
    m[:340]=False
    m=ndi.binary_fill_holes(m)
    soft=ndi.gaussian_filter(m.astype(float),1.0)
    out=a.copy();out[...,3]=(al*soft).astype(np.uint8)
    Image.fromarray(out).save(f'{A}/{k}_cape.png')
    print(k,'komponen',len(keep),'piksel',int(m.sum()))
