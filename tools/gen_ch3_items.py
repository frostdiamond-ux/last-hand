# Ikon item drop Chapter 3 (Hutan Kabut): python3 tools/gen_ch3_items.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen_items as G
def pal(base, lt, dk, lea, lea2, gem=(160, 255, 140), tr=(110, 84, 54)):
    return dict(nm='ch3', base=base, lt=lt, dk=dk, tr=tr, gem=gem, lea=lea, lea2=lea2, rust=(120, 90, 50))
NEW = {
  'sepatu_rusa':     ('sepatu',  1, pal((138,106,74),(201,164,122),(90,66,48),(138,106,74),(90,66,48))),
  'cincin_kunang':   ('cincin',  2, pal((200,200,150),(242,255,170),(120,130,80),(160,160,120),(110,110,80),gem=(230,255,110))),
  'sarung_akar':     ('sarung',  2, pal((106,74,46),(148,112,74),(66,44,26),(106,74,46),(66,44,26),gem=(242,210,58))),
  'celana_lumut':    ('celana',  2, pal((80,120,60),(130,180,100),(50,80,40),(90,70,54),(58,44,34))),
  'helm_bayangan':   ('helm',    2, pal((52,52,74),(96,96,130),(24,24,42),(60,40,80),(40,26,54),gem=(192,58,90))),
  'sabuk_kabut':     ('sabuk',   2, pal((168,180,200),(224,232,244),(106,120,144),(150,160,180),(100,110,130),gem=(138,240,255))),
  'tongkat_bulu':    ('tongkat', 2, pal((110,106,126),(182,176,198),(70,66,90),(90,70,50),(60,46,34),gem=(242,160,32))),
  'busur_kabut':     ('panah',   2, pal((120,140,150),(200,214,220),(70,86,96),(90,70,50),(60,46,34),gem=(180,92,255))),
  'zirah_kulitkayu': ('zirah',   3, pal((106,74,46),(150,116,80),(64,44,26),(90,138,58),(60,100,40))),
  'pedang_rimba':    ('pedang',  3, pal((122,138,122),(200,220,190),(74,90,74),(106,74,46),(66,44,26),gem=(168,255,138))),
}
if __name__ == '__main__':
    G.register()
    for k, (slot, t, P) in NEW.items():
        fn, rot = G.SLOT_FN[slot]
        G.build(k, fn, rot, P, t, None, G.SLOT_SC.get(slot, 1.0))
        print('ok', k)
