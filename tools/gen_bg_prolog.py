# Latar prolog: python3 tools/gen_bg_prolog.py  (butuh playwright + chromium)
# Hasil: public/assets/bg_{jalan,singgasana,alun,asterfall,simbol,taman,latihan,balkon,kembang,puncak}.png  (python3 tools/gen_bg_prolog.py puncak = hanya puncak)
import os, random, math
from playwright.sync_api import sync_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));A=f'{ROOT}/public/assets'
W,H=1280,720
DEFS='''<defs>
<filter id="b4"><feGaussianBlur stdDeviation="4"/></filter><filter id="b12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="12"/></filter><filter id="b30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>
<radialGradient id="warm"><stop offset="0" stop-color="#ffd27a" stop-opacity=".95"/><stop offset=".5" stop-color="#ff9a3a" stop-opacity=".4"/><stop offset="1" stop-color="#ff9a3a" stop-opacity="0"/></radialGradient>
<radialGradient id="gold"><stop offset="0" stop-color="#fff2b0" stop-opacity=".95"/><stop offset=".5" stop-color="#e4bd5e" stop-opacity=".4"/><stop offset="1" stop-color="#e4bd5e" stop-opacity="0"/></radialGradient>
<radialGradient id="vio"><stop offset="0" stop-color="#d9a8ff" stop-opacity=".95"/><stop offset=".5" stop-color="#8a4de0" stop-opacity=".4"/><stop offset="1" stop-color="#8a4de0" stop-opacity="0"/></radialGradient>
<linearGradient id="vig" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset=".3" stop-color="#000" stop-opacity="0"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
</defs>'''
def lg(id,c,x2=0,y2=1):
    return f'<linearGradient id="{id}" x1="0" y1="0" x2="{x2}" y2="{y2}">'+''.join(f'<stop offset="{o}" stop-color="{k}"/>' for o,k in c)+'</linearGradient>'
def rect(x,y,w,h,f,extra=''):return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{f}" {extra}/>'
def stars(n,seed,ymax=300):
    r=random.Random(seed);return ''.join(f'<circle cx="{r.randint(0,W)}" cy="{r.randint(0,ymax)}" r="{r.choice([1,1,1.5,2])}" fill="#fff" opacity="{r.uniform(.4,1):.2f}"/>' for _ in range(n))
def person(x,y,s,col,r=None):
    return f'<g transform="translate({x},{y}) scale({s})" fill="{col}"><circle cx="0" cy="-58" r="11"/><path d="M-16 0 Q-18 -34 -9 -46 L9 -46 Q18 -34 16 0Z"/></g>'
def crowd(y0,y1,xs,seed,cols,s0=.9,s1=1.5):
    r=random.Random(seed);o=''
    for x in xs:
        t=r.random();y=y0+(y1-y0)*t;o+=person(x+r.randint(-14,14),y,s0+(s1-s0)*t,r.choice(cols))
    return o
def banner(x,y,w,h,c1,c2):
    return f'<g><rect x="{x-2}" y="{y-6}" width="{w+4}" height="6" fill="#6a4a1a"/><path d="M{x} {y} h{w} v{h} l{-w/2} -16 l{-w/2} 16Z" fill="{c1}"/><path d="M{x+6} {y+6} h{w-12} v{h-18} l{-(w-12)/2} -12 l{-(w-12)/2} 12Z" fill="none" stroke="{c2}" stroke-width="3"/></g>'
def castle(cx,y,s,col):
    return f'<g transform="translate({cx},{y}) scale({s})" fill="{col}"><rect x="-120" y="-120" width="240" height="120"/><rect x="-150" y="-170" width="46" height="170"/><rect x="104" y="-170" width="46" height="170"/><rect x="-24" y="-230" width="48" height="230"/><path d="M-150 -170 l23 -44 l23 44Z M104 -170 l23 -44 l23 44Z M-24 -230 l24 -56 l24 56Z"/><rect x="-60" y="-70" width="120" height="70" fill="#0006"/></g>'
def lantern(x,y,c='#ffd27a'):
    return f'<circle cx="{x}" cy="{y}" r="26" fill="url(#warm)"/><rect x="{x-5}" y="{y-8}" width="10" height="16" rx="3" fill="{c}"/>'
def house(x,y,w,h,wall,roof):
    return f'<g><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{wall}"/><path d="M{x-10} {y} L{x+w/2} {y-h*.55} L{x+w+10} {y}Z" fill="{roof}"/><rect x="{x+w*.15}" y="{y+h*.3}" width="{w*.2}" height="{h*.28}" fill="#ffd27a"/><rect x="{x+w*.6}" y="{y+h*.3}" width="{w*.2}" height="{h*.28}" fill="#ffd27a"/><rect x="{x+w*.42}" y="{y+h*.55}" width="{w*.16}" height="{h*.45}" fill="#4a2f1a"/></g>'
def hero_statue(cx,y,s,col='#cfd6e6'):
    return f'<g transform="translate({cx},{y}) scale({s})"><rect x="-70" y="0" width="140" height="40" fill="#8c93a6"/><rect x="-50" y="-60" width="100" height="60" fill="#a4abbd"/><g fill="{col}"><path d="M-22 -60 L-30 -170 Q-34 -190 -14 -196 L14 -196 Q34 -190 30 -170 L22 -60Z"/><circle cx="0" cy="-212" r="17"/><path d="M-30 -165 L-62 -230 L-54 -236 L-20 -176Z"/><path d="M-58 -232 L-58 -330 L-52 -340 L-46 -330 L-46 -232Z" fill="#fff"/><rect x="-72" y="-240" width="30" height="8" fill="#e4bd5e"/><path d="M-24 -176 q-30 40 -26 110 l22 0 q-2 -50 14 -90Z" opacity=".7"/></g></g>'

def bg(name):
    r=random.Random(hash(name)&0xffff)
    if name=='jalan':
        b=lg('s',[(0,'#79b8ee'),(.6,'#cfe6f8'),(1,'#fbe9c8')])+lg('rd',[(0,'#b9a27a'),(1,'#7d6a4c')])
        o=rect(0,0,W,H,'url(#s)')
        o+='<ellipse cx="330" cy="130" rx="150" ry="34" fill="#fff" opacity=".7"/><ellipse cx="900" cy="90" rx="190" ry="40" fill="#fff" opacity=".6"/>'
        o+=castle(640,360,1.45,'#8a93b8')+castle(640,372,1.3,'#6e789f')
        o+=rect(0,360,W,H-360,'#5f8f4a')
        o+=f'<path d="M560 360 L720 360 L1180 720 L100 720Z" fill="url(#rd)"/>'
        for k in range(7):
            t=k/6;y=380+t*330;x1=640-(80+t*480);x2=640+(80+t*480)
            o+=f'<line x1="{x1}" y1="{y}" x2="{x2}" y2="{y}" stroke="#fff" stroke-opacity=".12" stroke-width="3"/>'
        # banners both sides
        for k in range(5):
            t=k/4;y=250+t*140;s=.5+t*.8;xl=300-t*260;xr=980+t*260
            o+=f'<g transform="translate({xl},{y}) scale({s})"><rect x="-4" y="-40" width="8" height="260" fill="#5a3e1a"/>{banner(-24,-40,48,120,"#e4bd5e","#fff")}</g>'
            o+=f'<g transform="translate({xr},{y}) scale({s})"><rect x="-4" y="-40" width="8" height="260" fill="#5a3e1a"/>{banner(-24,-40,48,120,"#fff","#e4bd5e")}</g>'
        o+=crowd(470,700,list(range(-20,330,38)),1,['#3a2f44','#4b3a30','#2d3b50','#5a3f4a','#33503f'])
        o+=crowd(470,700,list(range(950,1300,38)),2,['#3a2f44','#4b3a30','#2d3b50','#5a3f4a','#33503f'])
        for i in range(60):
            o+=f'<ellipse cx="{r.randint(0,W)}" cy="{r.randint(100,700)}" rx="5" ry="3" fill="{r.choice(["#ffd1e0","#fff","#ffe9a8"])}" opacity=".85" transform="rotate({r.randint(0,180)} 0 0)"/>'.replace('transform="rotate','data-r="')
        return b,o
    if name=='singgasana':
        b=lg('f',[(0,'#2a2038'),(1,'#120e1c')])+lg('c',[(0,'#7a1626'),(1,'#a82036')])
        o=rect(0,0,W,H,'url(#f)')
        o+=rect(0,0,W,430,'#241a36')
        # far wall + throne window light
        o+=f'<ellipse cx="640" cy="250" rx="320" ry="260" fill="url(#gold)" opacity=".55"/>'
        o+=f'<path d="M570 430 V250 Q640 150 710 250 V430Z" fill="#fff2b0" opacity=".9"/>'
        o+=f'<g fill="#3a2a1c"><rect x="590" y="360" width="100" height="14"/><rect x="600" y="300" width="80" height="60"/><path d="M590 300 l14 -60 h72 l14 60Z"/></g><circle cx="640" cy="276" r="14" fill="#e4bd5e"/>'
        # floor
        o+=rect(0,430,W,H-430,'#1c1528')
        o+=f'<path d="M575 430 L705 430 L1000 720 L280 720Z" fill="url(#c)"/><path d="M575 430 L580 430 L290 720 L280 720Z" fill="#e4bd5e"/><path d="M705 430 L700 430 L990 720 L1000 720Z" fill="#e4bd5e"/>'
        # pillars
        for k in range(4):
            t=k/3;s=.45+t*.9;yb=430+t*170;xl=470-t*330;xr=810+t*330
            for x in (xl,xr):
                o+=f'<g transform="translate({x},{yb}) scale({s})"><rect x="-34" y="-460" width="68" height="470" fill="#3b2f55"/><rect x="-44" y="-480" width="88" height="26" fill="#54447a"/><rect x="-44" y="-10" width="88" height="22" fill="#54447a"/><rect x="-34" y="-460" width="14" height="470" fill="#fff" opacity=".07"/></g>'
        for k in range(3):
            t=k/2;s=.5+t*.7;yb=300+t*80
            for x in (440-t*170,840+t*170):
                o+=f'<g transform="translate({x},{yb}) scale({s})">{banner(-30,0,60,150,"#e4bd5e","#7a1626")}</g>'
        # nobles
        o+=crowd(500,690,list(range(60,300,40)),5,['#2b2440','#43304a','#2a3b5a','#5a2e3a'],.9,1.4)
        o+=crowd(500,690,list(range(1000,1250,40)),6,['#2b2440','#43304a','#2a3b5a','#5a2e3a'],.9,1.4)
        return b,o
    if name=='alun':
        b=lg('s',[(0,'#2b2a66'),(.55,'#c0627a'),(1,'#ffc27a')])
        o=rect(0,0,W,H,'url(#s)')+stars(40,3,160)
        o+=castle(1010,420,1.0,'#4b4470')
        for x,y,w,h,c in [(40,330,150,170,'#6a5470'),(190,300,130,200,'#7a5a6e'),(330,350,120,150,'#665068'),(840,340,130,160,'#6a5470'),(1130,310,140,190,'#7a5a6e')]:
            o+=house(x,y+60,w,h,c,'#4a2f48')
        o+=rect(0,500,W,220,'#6c6074')
        for k in range(8):
            o+=f'<line x1="0" y1="{520+k*30}" x2="{W}" y2="{520+k*30}" stroke="#000" stroke-opacity=".1"/>'
        o+=hero_statue(640,480,1.15)
        o+=f'<ellipse cx="640" cy="130" rx="180" ry="130" fill="url(#gold)" opacity=".45"/>'
        # lantern strings
        for y0 in (90,150):
            o+=f'<path d="M0 {y0} Q320 {y0+80} 640 {y0} T1280 {y0}" stroke="#2a1a22" stroke-width="3" fill="none"/>'
            for i in range(14):
                x=i*100+30;yy=y0+40*math.sin(i*math.pi/3.2)+22;o+=lantern(x,yy,r.choice(['#ffd27a','#ff9a8a','#ffe9a8']))
        o+=crowd(560,700,list(range(-20,420,44)),8,['#2a2038','#3b2a30','#243046'],1,1.6)
        o+=crowd(560,700,list(range(860,1300,44)),9,['#2a2038','#3b2a30','#243046'],1,1.6)
        return b,o
    if name=='asterfall':
        b=lg('s',[(0,'#f6b278'),(.5,'#fbd9a0'),(1,'#fff0c8')])+lg('g',[(0,'#7fa655'),(1,'#4e7a38')])
        o=rect(0,0,W,H,'url(#s)')+'<circle cx="900" cy="280" r="110" fill="#fff6c8" opacity=".8"/><circle cx="900" cy="280" r="46" fill="#fffbe0"/>'
        o+='<path d="M0 360 Q200 290 420 350 T860 330 T1280 350 V720 H0Z" fill="#8aa8a0" opacity=".6"/>'
        o+=rect(0,400,W,320,'url(#g)')
        for k in range(9):
            t=k/8;y=470+t*250
            o+=f'<path d="M0 {y} Q640 {y-40+t*30} {W} {y}" stroke="#6b4a2a" stroke-width="{4+t*10}" fill="none" opacity=".55"/>'
        for x,y,w,h,c in [(90,400,120,90,'#b78a5a'),(250,420,100,80,'#c49a68'),(960,392,130,95,'#b78a5a'),(1110,416,110,84,'#c49a68'),(420,380,90,70,'#a67c4c')]:
            o+=house(x,y,w,h,c,'#7a3b2a')
        o+=f'<path d="M520 400 L760 400 L980 720 L300 720Z" fill="#b99e70" opacity=".85"/>'
        o+=hero_statue(640,520,.5,'#e9e2cf')
        for x in (150,1130):o+=f'<g transform="translate({x},600)"><rect x="-6" y="-60" width="12" height="70" fill="#5a3e1a"/><rect x="-26" y="-92" width="52" height="38" fill="#7a3b2a"/></g>'
        return b,o
    if name=='simbol':
        b=lg('f',[(0,'#150f24'),(1,'#080612')])
        o=rect(0,0,W,H,'url(#f)')
        o+=f'<ellipse cx="640" cy="360" rx="520" ry="360" fill="url(#vio)" opacity=".35"/>'
        o+=''.join(f'<rect x="{x}" y="0" width="70" height="720" fill="#1d1632" opacity=".6"/>' for x in (60,1150))
        o+=rect(0,560,W,160,'#0d0a18')
        cx,cy=640,330
        o+=f'<g stroke="#d9a8ff" fill="none" filter="url(#b4)" opacity=".5"><circle cx="{cx}" cy="{cy}" r="170" stroke-width="12"/><circle cx="{cx}" cy="{cy}" r="120" stroke-width="8"/></g>'
        o+=f'<g stroke="#f2d9ff" fill="none"><circle cx="{cx}" cy="{cy}" r="170" stroke-width="4"/><circle cx="{cx}" cy="{cy}" r="120" stroke-width="3"/><circle cx="{cx}" cy="{cy}" r="196" stroke-width="1.5" stroke-dasharray="4 10"/>'
        for i in range(12):
            a=i*math.pi/6;o+=f'<line x1="{cx+120*math.cos(a)}" y1="{cy+120*math.sin(a)}" x2="{cx+170*math.cos(a)}" y2="{cy+170*math.sin(a)}" stroke-width="2"/>'
        o+=f'<line x1="{cx}" y1="{cy-170}" x2="{cx}" y2="-20" stroke-width="5"/><line x1="{cx}" y1="{cy-170}" x2="{cx}" y2="-20" stroke-width="16" opacity=".25" filter="url(#b4)"/></g>'
        o+=f'<g fill="#f2d9ff"><circle cx="{cx}" cy="{cy}" r="14"/><path d="M{cx-52} {cy+50} L{cx} {cy-60} L{cx+52} {cy+50} L{cx} {cy+20}Z" opacity=".85"/></g>'
        o+=stars(30,11,500)
        o+=f'<g fill="#2a1f3a"><rect x="500" y="560" width="280" height="22" rx="6"/><rect x="520" y="582" width="30" height="80"/><rect x="730" y="582" width="30" height="80"/></g>'
        o+=lantern(300,540,'#ff9a8a')+lantern(980,540,'#ff9a8a')
        return b,o
    if name=='taman':
        b=lg('s',[(0,'#a8d8f0'),(1,'#f0f6d8')])+lg('g',[(0,'#7cb24c'),(1,'#4a8a38')])
        o=rect(0,0,W,H,'url(#s)')+'<ellipse cx="260" cy="110" rx="140" ry="30" fill="#fff" opacity=".7"/>'
        o+=castle(1000,330,.9,'#a7a4c4')
        o+=rect(0,330,W,390,'url(#g)')
        o+=''.join(f'<path d="M{x} 360 q40 -70 80 0 v40 h-80Z" fill="#3f7a34"/>' for x in range(0,1280,110))
        o+=f'<path d="M520 400 L760 400 L1000 720 L280 720Z" fill="#d8c9a0" opacity=".9"/>'
        o+=f'<g transform="translate(640,470)"><ellipse cx="0" cy="70" rx="150" ry="34" fill="#8fa0b8"/><ellipse cx="0" cy="62" rx="130" ry="26" fill="#9fd8f0"/><rect x="-12" y="-10" width="24" height="70" fill="#b8c0d0"/><ellipse cx="0" cy="-12" rx="46" ry="12" fill="#b8c0d0"/><path d="M0 -12 q-34 -30 -56 22 M0 -12 q34 -30 56 22 M0 -12 v-46" stroke="#cfeaff" stroke-width="4" fill="none"/></g>'
        for i in range(70):
            x=r.randint(0,W);y=r.randint(450,710);o+=f'<circle cx="{x}" cy="{y}" r="{r.choice([3,4,5])}" fill="{r.choice(["#ff8fb0","#fff","#ffe27a","#c79bff"])}"/>'
        return b,o
    if name=='latihan':
        b=lg('s',[(0,'#7fb6e8'),(1,'#e8f0f8')])+lg('d',[(0,'#c9ad7c'),(1,'#9c8458')])
        o=rect(0,0,W,H,'url(#s)')
        o+=rect(0,250,W,150,'#8a86a2')+''.join(rect(x,226,44,28,'#8a86a2') for x in range(0,1280,88))
        o+=''.join(f'<rect x="{x}" y="250" width="3" height="150" fill="#000" opacity=".12"/>' for x in range(0,1280,64))
        o+=castle(1090,300,.7,'#7a7898')
        o+=rect(0,400,W,320,'url(#d)')
        o+=''.join(f'<ellipse cx="{r.randint(0,W)}" cy="{r.randint(420,700)}" rx="{r.randint(20,60)}" ry="6" fill="#000" opacity=".06"/>' for _ in range(24))
        # rack
        o+=f'<g transform="translate(150,500)"><rect x="-70" y="-6" width="140" height="10" fill="#5a3e1a"/><rect x="-70" y="-80" width="8" height="90" fill="#5a3e1a"/><rect x="62" y="-80" width="8" height="90" fill="#5a3e1a"/>'+''.join(f'<rect x="{-50+i*30}" y="-150" width="7" height="145" fill="#cfd6e6" transform="rotate({-8+i*6} {-46+i*30} -5)"/>' for i in range(4))+'</g>'
        o+=f'<g transform="translate(1130,500)"><rect x="-6" y="-120" width="12" height="130" fill="#5a3e1a"/><circle cx="0" cy="-150" r="64" fill="#e8dcc0" stroke="#5a3e1a" stroke-width="6"/><circle cx="0" cy="-150" r="44" fill="#c43a3a"/><circle cx="0" cy="-150" r="24" fill="#fff"/><circle cx="0" cy="-150" r="10" fill="#c43a3a"/></g>'
        return b,o
    if name=='balkon':
        b=lg('s',[(0,'#080a22'),(.6,'#1f2a5a'),(1,'#5a4a7a')])
        o=rect(0,0,W,H,'url(#s)')+stars(90,7,420)
        o+='<circle cx="930" cy="170" r="150" fill="#cfe0ff" opacity=".15" filter="url(#b30)"/><circle cx="930" cy="170" r="64" fill="#f2f6ff"/><circle cx="912" cy="154" r="10" fill="#d4dcf0"/><circle cx="950" cy="190" r="14" fill="#d4dcf0"/>'
        o+=castle(300,520,1.1,'#1a1838')
        for i in range(60):
            o+=f'<rect x="{r.randint(0,W)}" y="{r.randint(470,560)}" width="6" height="8" fill="#ffd27a" opacity="{r.uniform(.4,1):.2f}"/>'
        o+=rect(0,520,W,200,'#2a2342')
        o+=rect(0,500,W,26,'#4a4268')+''.join(f'<rect x="{x}" y="526" width="26" height="130" rx="8" fill="#3b3458"/>' for x in range(20,1280,70))
        o+=rect(0,650,W,70,'#1a1530')
        o+=lantern(120,470)+lantern(1160,470)
        return b,o
    if name=='puncak':
        b=lg('s',[(0,'#1a0509'),(.45,'#5a1220'),(.8,'#c2432f'),(1,'#f08a4a')])+lg('mt',[(0,'#2a2230'),(1,'#120d18')])+lg('rk',[(0,'#4a4252'),(1,'#1c1722')])
        o=rect(0,0,W,H,'url(#s)')+stars(40,9,200)
        o+='<circle cx="640" cy="430" r="230" fill="url(#warm)" opacity=".55" filter="url(#b30)"/><circle cx="640" cy="430" r="70" fill="#ffd9a0" opacity=".85"/>'
        for k,(y,c,a) in enumerate([(380,'#3a2634',.55),(430,'#2a1c2a',.75),(480,'#1a1220',.95)]):
            pts=[(0,H)];x=0
            while x<=W:
                pts.append((x,y-r.randint(10,120)));x+=r.randint(60,110)
            pts+=[(W,H)];o+='<polygon points="'+' '.join(f'{x},{yy}' for x,yy in pts)+f'" fill="{c}" opacity="{a}"/>'
        o+=''.join(f'<ellipse cx="{r.randint(0,W)}" cy="{r.randint(300,520)}" rx="{r.randint(120,260)}" ry="{r.randint(14,28)}" fill="#ffb9a0" opacity="{r.uniform(.08,.18):.2f}" filter="url(#b12)"/>' for _ in range(9))
        o+='<path d="M-20 720 L-20 560 L120 520 L300 545 L520 575 L760 575 L980 545 L1160 520 L1300 555 L1300 720Z" fill="url(#rk)"/>'
        o+='<path d="M0 600 L180 585 L420 610 L760 612 L1100 590 L1280 600 L1280 720 L0 720Z" fill="#241d2b"/>'
        for x,w,h in [(70,50,60),(210,36,40),(1000,56,70),(1150,40,50)]:
            o+=f'<path d="M{x} 600 l{-w/2} {h} h{w}Z" fill="#14101a"/>'
        o+=''.join(f'<line x1="{x}" y1="{y}" x2="{x+r.randint(-40,40)}" y2="{y+r.randint(20,60)}" stroke="#0a0710" stroke-width="3"/>' for x,y in [(300,600),(470,612),(820,612),(930,598)])
        o+=''.join(f'<rect x="{r.randint(0,W)}" y="{r.randint(250,600)}" width="3" height="3" fill="#ffb066" opacity="{r.uniform(.3,.9):.2f}"/>' for _ in range(40))
        return b,o
    if name=='kembang':
        b=lg('s',[(0,'#05071a'),(1,'#2a2a5a')])
        o=rect(0,0,W,H,'url(#s)')+stars(60,5,300)
        cols=['#ff6a8a','#ffd45a','#7ad0ff','#b88aff','#8affc0']
        for k,(x,y) in enumerate([(300,200),(640,150),(980,230),(470,320),(820,310)]):
            c=cols[k%5];o+=f'<circle cx="{x}" cy="{y}" r="140" fill="{c}" opacity=".12" filter="url(#b30)"/>'
            for i in range(28):
                a=i*2*math.pi/28;l=r.randint(70,120)
                o+=f'<line x1="{x+14*math.cos(a)}" y1="{y+14*math.sin(a)}" x2="{x+l*math.cos(a)}" y2="{y+l*math.sin(a)}" stroke="{c}" stroke-width="4" stroke-linecap="round"/><circle cx="{x+l*math.cos(a)*1.12}" cy="{y+l*math.sin(a)*1.12}" r="4" fill="#fff"/>'
        o+=castle(640,560,1.4,'#0d0d28')
        o+=''.join(f'<rect x="{r.randint(300,980)}" y="{r.randint(440,560)}" width="5" height="8" fill="#ffd27a"/>' for _ in range(30))
        o+=rect(0,560,W,160,'#0a0a1e')
        o+=crowd(600,710,list(range(0,1300,34)),12,['#14142e','#1c1a34'],1.2,1.8)
        return b,o

import sys
NAMES=sys.argv[1:] or ['jalan','singgasana','alun','asterfall','simbol','taman','latihan','balkon','kembang']   # argumen opsional: hanya buat latar tertentu (mis. puncak)
with sync_playwright() as p:
    br=p.chromium.launch();pg=br.new_page(viewport={'width':W,'height':H})
    for n in NAMES:
        d,body=bg(n)
        svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">{DEFS}<defs>{d}</defs>{body}<rect width="{W}" height="{H}" fill="url(#vig)"/></svg>'
        pg.set_content(f'<body style="margin:0;background:#000">{svg}</body>');pg.screenshot(path=f'{A}/bg_{n}.png');print(n,os.path.getsize(f'{A}/bg_{n}.png'))
    br.close()
