# MC bangsawan (cowok dan cewek): python3 tools/gen_noble.py
O='public/assets/chars'
HEAD='''<defs><filter id="b"><feGaussianBlur stdDeviation="3"/></filter>
<linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset=".65" stop-opacity="0"/><stop offset="1" stop-opacity=".6"/></linearGradient>
<linearGradient id="sh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".25"/><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>'''
def wrap(b):return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 560">{HEAD}{b}<rect width="400" height="560" fill="url(#f)"/></svg>'
def eyes(iris,lash):
    o=''
    for x,s in((168,-1),(232,1)):
        o+=f'<ellipse cx="{x}" cy="234" rx="16" ry="10" fill="#f4ece4"/><circle cx="{x}" cy="234" r="8.5" fill="{iris}"/><circle cx="{x}" cy="234" r="4" fill="#120a14"/><circle cx="{x+s*-3}" cy="231" r="2.4" fill="#fff" opacity=".9"/>'
        o+=f'<path d="M{x-17} 233 Q{x} 221 {x+17} 233" stroke="{lash}" stroke-width="{4 if lash!="#1a1220" else 3}" fill="none" stroke-linecap="round"/>'
    return o
def face(skin,brow,lips,blush=False):
    o=f'<ellipse cx="128" cy="236" rx="9" ry="16" fill="{skin}"/><ellipse cx="272" cy="236" rx="9" ry="16" fill="{skin}"/>'
    o+=f'<ellipse cx="200" cy="224" rx="70" ry="88" fill="{skin}"/>'
    o+='<path d="M200 244 Q194 262 202 268" stroke="#000" stroke-opacity=".3" stroke-width="3" fill="none" stroke-linecap="round"/>'
    o+=f'<path d="M150 212 Q168 204 188 210 M250 212 Q232 204 212 210" stroke="{brow}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    o+=f'<path d="M182 282 Q200 292 218 282" stroke="{lips}" stroke-width="5" fill="none" stroke-linecap="round"/>'
    if blush:o+='<ellipse cx="156" cy="262" rx="14" ry="8" fill="#e08a8a" opacity=".25"/><ellipse cx="244" cy="262" rx="14" ry="8" fill="#e08a8a" opacity=".25"/>'
    return o
NAVY='#1f2c4d';NAVY2='#2a3a64';GOLD='#d4a24c';GOLD2='#f0cf86';CREAM='#f1e8d6'
def male():
    sk='#e8c9a8';hr='#2a1c1c';o=''
    # jubah pendek di punggung
    o+=f'<path d="M30 560 L58 392 Q120 352 200 352 Q280 352 342 392 L370 560Z" fill="#141c34"/>'
    # badan jaket
    o+=f'<path d="M10 560 L48 410 Q110 360 200 358 Q290 360 352 410 L390 560Z" fill="{NAVY}"/>'
    o+=f'<path d="M10 560 L48 410 Q110 360 200 358 Q290 360 352 410 L390 560Z" fill="url(#sh)"/>'
    # kerah tegak + cravat
    o+=f'<path d="M156 340 L176 366 L200 352 L224 366 L244 340 L244 366 L200 410 L156 366Z" fill="{NAVY2}" stroke="{GOLD}" stroke-width="3"/>'
    o+=f'<path d="M176 358 L200 420 L224 358 L200 372Z" fill="{CREAM}"/><path d="M188 376 L200 420 L212 376Z" fill="#d8ccb4"/>'
    o+=f'<circle cx="200" cy="384" r="7" fill="#4a7ae0" stroke="{GOLD}" stroke-width="3"/>'
    # tali bahu emas dan kancing
    for x in(78,322):o+=f'<path d="M{x-46} 408 Q{x} 378 {x+46} 408 L{x+40} 428 Q{x} 402 {x-40} 428Z" fill="{GOLD}"/><path d="M{x-40} 416 Q{x} 390 {x+40} 416" stroke="{GOLD2}" stroke-width="3" fill="none"/>'
    for y in(450,490,530):o+=f'<circle cx="200" cy="{y}" r="6" fill="{GOLD}"/>'
    o+=f'<path d="M200 430 V560" stroke="{GOLD}" stroke-width="2" opacity=".6"/>'
    o+=f'<path d="M96 470 L150 560 M304 470 L250 560" stroke="{GOLD}" stroke-width="3" opacity=".55"/>'
    # leher dan wajah
    o+=f'<path d="M176 292 H224 V352 Q200 372 176 352Z" fill="{sk}"/><path d="M176 330 Q200 350 224 330 V344 Q200 364 176 344Z" fill="#000" fill-opacity=".18"/>'
    o+=face(sk,'#2a1c1c','#9a5a4a')
    # rambut pendek rapi, poni menyamping
    o+=f'<path d="M126 224 Q108 104 202 98 Q296 104 274 224 Q268 176 248 160 Q214 186 160 170 Q142 186 126 224Z" fill="{hr}"/>'
    o+=f'<path d="M150 150 Q190 132 236 146 Q262 156 268 190 Q236 150 190 158 Q160 164 150 150Z" fill="#4a3030" opacity=".6"/>'
    o+='<path d="M160 168 Q192 150 234 160 M170 150 Q200 136 232 148" stroke="#5a3e3a" stroke-width="3" fill="none" opacity=".7"/>'
    o+=eyes('#7a5ac8','#1a1220')
    # lingkaran emas tipis (tanda bangsawan)
    o+=f'<path d="M142 150 Q200 128 258 150" stroke="{GOLD}" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="200" cy="138" r="6" fill="#4a7ae0" stroke="{GOLD}" stroke-width="2"/>'
    return wrap(o)
def female():
    sk='#f0d6c2';hr='#3a1e24';o=''
    # rambut panjang di belakang, bergelombang
    o+=f'<path d="M104 190 Q80 330 112 430 Q96 480 130 520 L160 470 L200 500 L240 470 L270 520 Q304 480 288 430 Q320 330 296 190Z" fill="{hr}"/>'
    # gaun
    o+=f'<path d="M0 560 L40 420 Q110 366 200 364 Q290 366 360 420 L400 560Z" fill="#4a2352"/>'
    o+=f'<path d="M0 560 L40 420 Q110 366 200 364 Q290 366 360 420 L400 560Z" fill="url(#sh)"/>'
    # lengan mengembang
    for x,s in((70,-1),(330,1)):
        o+=f'<ellipse cx="{x}" cy="432" rx="52" ry="42" fill="#5c2c66"/><path d="M{x-44} 440 Q{x} 468 {x+44} 440" stroke="{GOLD}" stroke-width="4" fill="none"/>'
    # korset dan sulaman
    o+=f'<path d="M132 380 Q200 400 268 380 L282 560 H118Z" fill="#2a1a46"/>'
    o+=f'<path d="M150 400 Q200 420 250 400" stroke="{GOLD}" stroke-width="3" fill="none"/>'
    for i,y in enumerate(range(430,560,34)):o+=f'<path d="M{150+i*4} {y} L200 {y+20} L{250-i*4} {y}" stroke="{GOLD}" stroke-width="3" fill="none" opacity=".75"/>'
    # kerah renda dan leher terbuka
    o+=f'<path d="M150 352 Q200 392 250 352 L262 378 Q200 424 138 378Z" fill="{CREAM}"/>'
    for x in range(150,252,18):o+=f'<circle cx="{x}" cy="{378+ (6 if 170<x<230 else 0)}" r="6" fill="{CREAM}" stroke="#d8ccb4" stroke-width="2"/>'
    o+=f'<path d="M176 292 H224 V340 Q200 372 176 340Z" fill="{sk}"/><path d="M176 326 Q200 346 224 326 V338 Q200 360 176 338Z" fill="#000" fill-opacity=".14"/>'
    o+=f'<path d="M184 372 Q200 398 216 372" stroke="{GOLD}" stroke-width="3" fill="none"/><path d="M200 396 L194 410 L200 422 L206 410Z" fill="#c1448a" stroke="{GOLD}" stroke-width="2"/>'
    o+=face(sk,'#3a1e24','#c0606a',True)
    # poni miring dan rambut samping
    o+=f'<path d="M122 236 Q100 96 202 94 Q300 98 278 236 Q276 180 252 156 Q224 190 176 168 Q140 182 122 236Z" fill="{hr}"/>'
    o+=f'<path d="M122 236 Q106 300 128 340 Q140 300 140 250Z M278 236 Q294 300 272 340 Q260 300 260 250Z" fill="{hr}"/>'
    o+='<path d="M150 150 Q196 128 244 148 M164 170 Q200 148 240 164" stroke="#6a3a44" stroke-width="3" fill="none" opacity=".7"/>'
    # kepang di bahu kiri dengan pita
    o+=f'<path d="M122 300 Q96 360 108 420 Q122 470 112 520" stroke="{hr}" stroke-width="30" fill="none" stroke-linecap="round"/>'
    for y in(330,370,410,450,490):o+=f'<path d="M{96+ (y-330)//30} {y} Q112 {y+14} {128-(y-330)//40} {y}" stroke="#241018" stroke-width="3" fill="none"/>'
    o+=f'<path d="M104 470 L82 492 L106 500 L116 478 L136 494 L128 468Z" fill="#c1272d"/><circle cx="116" cy="474" r="7" fill="#e0474c"/>'
    o+=eyes('#7a5ac8','#1a1220')
    # tiara kecil
    o+=f'<path d="M150 146 Q200 120 250 146" stroke="{GOLD}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M188 132 L200 100 L212 132Z" fill="{GOLD}"/><circle cx="200" cy="112" r="6" fill="#c1448a"/><circle cx="162" cy="142" r="4" fill="{GOLD2}"/><circle cx="238" cy="142" r="4" fill="{GOLD2}"/>'
    # jepit rambut
    o+=f'<path d="M254 164 L276 150" stroke="{GOLD}" stroke-width="5" stroke-linecap="round"/><circle cx="278" cy="148" r="6" fill="#4a7ae0"/>'
    return wrap(o)
open(f'{O}/mc_m.svg','w').write(male());open(f'{O}/mc_f.svg','w').write(female())
