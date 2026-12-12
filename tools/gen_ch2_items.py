# Ikon item drop Chapter 2: python3 tools/gen_ch2_items.py  (memakai penggambar di gen_items.py dengan palet warna baru)
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import gen_items as G
def pal(base, lt, dk, lea, lea2, gem=(120, 200, 140), tr=(150, 112, 70)):
    return dict(nm='ch2', base=base, lt=lt, dk=dk, tr=tr, gem=gem, lea=lea, lea2=lea2, rust=(164, 86, 44))
NEW = {
  # kunci: (slot, tier, palet)
  'sepatu_serigala': ('sepatu', 1, pal((120,124,140),(176,180,196),(70,72,88),(118,122,138),(74,76,92))),
  'sarung_gagak':    ('sarung', 1, pal((52,50,78),(108,104,150),(28,26,48),(54,52,82),(34,32,56),gem=(220,60,60))),
  'helm_jerami':     ('helm',   0, pal((214,186,96),(244,224,150),(150,122,52),(200,170,84),(150,122,52))),
  'parang_penjarah': ('pedang', 2, pal((176,184,200),(236,240,250),(98,106,126),(126,70,50),(84,46,34))),
  'busur_penjarah':  ('panah',  1, pal((96,150,100),(160,210,150),(52,92,60),(110,76,44),(76,52,30))),
  'zirah_rampasan':  ('zirah',  2, pal((150,40,60),(220,100,110),(86,20,36),(96,56,40),(60,34,26))),
}
# v2.2: drop 4 stage tambahan Wilayah 2. python3 tools/gen_ch2_items.py v22  (hanya membuat 4 ikon ini)
NEW2 = {
  'sabuk_ular':    ('sabuk',   1, pal((80,140,90),(140,200,130),(46,90,58),(84,140,92),(48,92,60),gem=(240,226,60))),
  'celana_taring': ('celana',  2, pal((122,82,54),(168,122,82),(78,51,34),(124,84,56),(78,52,34),gem=(244,236,216))),
  'cincin_taring': ('cincin',  2, pal((200,190,170),(244,236,216),(130,120,100),(160,150,130),(110,100,84),gem=(255,90,58))),
  'tongkat_balai': ('tongkat', 2, pal((150,110,70),(200,160,110),(96,66,40),(122,82,50),(84,56,34),gem=(255,190,70))),
}
if __name__ == '__main__':
    G.register()
    for k, (slot, t, P) in (NEW2 if sys.argv[1:] == ['v22'] else {**NEW, **NEW2}).items():
        fn, rot = G.SLOT_FN[slot]
        G.build(k, fn, rot, P, t, None, G.SLOT_SC.get(slot, 1.0))
        print('ok', k)
