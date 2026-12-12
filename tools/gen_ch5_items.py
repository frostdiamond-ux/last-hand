# Ikon item drop Chapter 5 (Benteng Terakhir): python3 tools/gen_ch5_items.py
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen_items as G
def pal(base, lt, dk, lea, lea2, gem=(106, 232, 208), tr=(110, 84, 54)):
    return dict(nm='ch5', base=base, lt=lt, dk=dk, tr=tr, gem=gem, lea=lea, lea2=lea2, rust=(120, 90, 50))
NEW = {
  'sarung_perayap':  ('sarung',  3, pal((120,126,138),(180,188,204),(70,76,90),(96,100,112),(60,62,74),gem=(106,232,208))),
  'helm_prajurit':   ('helm',    3, pal((140,150,170),(200,210,228),(80,88,106),(90,100,120),(56,62,80),gem=(232,194,90))),
  'cincin_panji':    ('cincin',  3, pal((46,74,138),(110,140,210),(30,50,96),(232,194,90),(168,132,42),gem=(232,194,90))),
  'tongkat_elang':   ('tongkat', 3, pal((110,110,124),(176,176,192),(64,64,78),(150,110,60),(100,70,40),gem=(106,232,208))),
  'sabuk_komandan':  ('sabuk',   3, pal((46,74,138),(110,140,210),(30,50,96),(232,194,90),(168,132,42),gem=(232,194,90))),
  'sepatu_penjaga':  ('sepatu',  3, pal((90,96,112),(150,158,176),(56,60,74),(90,96,112),(56,60,74),gem=(106,232,208))),
  'zirah_benteng':   ('zirah',   3, pal((150,160,180),(208,218,234),(86,94,112),(46,74,138),(30,50,96),gem=(232,194,90))),
  'celana_benang':   ('celana',  3, pal((200,150,90),(236,196,140),(130,90,50),(232,194,90),(168,132,42),gem=(255,242,192))),
  'busur_ordo':      ('panah',   3, pal((244,240,230),(255,252,244),(190,182,160),(232,194,90),(168,132,42),gem=(232,194,90))),
  'pedang_rahmat':   ('pedang',  4, pal((236,238,244),(255,255,255),(160,168,186),(232,194,90),(168,132,42),gem=(255,236,160))),
}
if __name__ == '__main__':
    G.register()
    for k, (slot, t, P) in NEW.items():
        fn, rot = G.SLOT_FN[slot]
        G.build(k, fn, rot, P, t, None, G.SLOT_SC.get(slot, 1.0))
        print('ok', k)
