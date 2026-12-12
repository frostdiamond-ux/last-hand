# Ikon tombol pojok (info, log): jalankan dari root proyek: python3 tools/gen_ui3.py (butuh Pillow)
# Hanya membuat info.png dan log.png; ikon lain tidak disentuh.
src=open('tools/gen_ui.py').read().split('UI={')[0]
exec(src)
def u_info(d):
    d.ellipse([60,60,452,452],fill=(70,110,190));d.ellipse([84,84,428,428],fill=(110,160,235))
    d.ellipse([84,84,428,428],outline=(235,245,255),width=12)
    d.ellipse([218,126,294,202],fill=(255,255,255));d.rounded_rectangle([222,226,290,396],24,fill=(255,255,255))
def u_log(d):
    P=(244,232,200);P2=(196,168,110);ink=(120,90,50)
    d.rounded_rectangle([96,110,416,400],20,fill=P2);d.rounded_rectangle([112,124,400,386],14,fill=P)
    for y in(180,236,292):d.rounded_rectangle([150,y,362,y+22],10,fill=ink)
    d.rounded_rectangle([150,336,300,356],10,fill=ink)
    d.rounded_rectangle([70,96,150,160],30,fill=P2);d.ellipse([84,106,136,150],fill=(150,120,70))
    d.rounded_rectangle([362,352,442,416],30,fill=P2);d.ellipse([376,362,428,406],fill=(150,120,70))
for k,fn in {'info':u_info,'log':u_log}.items():save(None,drw(fn),f'{O}/ui/{k}.png',bd=False)
print('ok')
