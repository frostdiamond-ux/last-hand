# Ikon item drop Chapter 4 (Reruntuhan Kuno): python3 tools/gen_ch4_items.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen_items as G
def pal(base, lt, dk, lea, lea2, gem=(106, 232, 208), tr=(110, 84, 54)):
    return dict(nm='ch4', base=base, lt=lt, dk=dk, tr=tr, gem=gem, lea=lea, lea2=lea2, rust=(120, 90, 50))
NEW = {
  'sarung_sengat':   ('sarung',  3, pal((138,138,146),(190,190,204),(84,84,96),(106,100,120),(66,60,80),gem=(180,92,255))),
  'helm_gargoyle':   ('helm',    3, pal((120,120,132),(184,184,200),(70,70,84),(90,90,104),(56,56,70),gem=(106,232,208))),
  'cincin_bisik':    ('cincin',  3, pal((200,194,240),(240,236,255),(120,112,170),(160,150,210),(110,100,160),gem=(180,92,255))),
  'tongkat_lentera': ('tongkat', 3, pal((96,92,106),(170,164,184),(58,54,70),(120,90,60),(80,60,40),gem=(255,176,74))),
  'sabuk_kitab':     ('sabuk',   3, pal((138,58,90),(200,120,150),(80,30,54),(168,128,63),(110,80,36),gem=(106,232,208))),
  'sepatu_peziarah': ('sepatu',  3, pal((122,98,70),(180,152,112),(80,62,42),(122,98,70),(80,62,42),gem=(255,176,74))),
  'zirah_kristal':   ('zirah',   3, pal((122,106,240),(191,184,255),(64,52,138),(96,96,110),(60,60,74),gem=(255,255,255))),
  'celana_pemuja':   ('celana',  3, pal((42,26,64),(100,70,140),(20,10,36),(74,47,106),(40,24,60),gem=(180,92,255))),
  'busur_cermin':    ('panah',   3, pal((201,160,74),(240,214,140),(122,90,34),(90,70,50),(60,46,34),gem=(159,208,255))),
  'pedang_prasasti': ('pedang',  4, pal((138,138,150),(210,214,228),(78,78,92),(106,100,120),(66,60,80),gem=(106,232,208))),
}
if __name__ == '__main__':
    G.register()
    for k, (slot, t, P) in NEW.items():
        fn, rot = G.SLOT_FN[slot]
        G.build(k, fn, rot, P, t, None, G.SLOT_SC.get(slot, 1.0))
        print('ok', k)
