# v2.2.0: Wilayah 2 jadi 10 stage

**Isi**
- 4 stage disisipkan (bos tetap stage 10): Tepi Sungai (ular), Kincir Air Tua (babi), Sumur Desa (anjing), Balai Desa (perisai). Urutan: serigala, gagak, ular, babi, sawah, penjarah, anjing, pemanah, perisai, ketua. REGIONS[1].to = 20.
- Musuh baru di FOES dan FOEFX (data.js), sprite di assets/chars, dibuat oleh `tools/gen_ch2b.py` (juga bg_sungai, bg_balai, bg_map2 baru dengan kincir dan balai).
- Item drop baru (items.js): sabuk_ular, celana_taring, cincin_taring, tongkat_balai (kartu pelita_balai). Ikon: `python3 tools/gen_ch2_items.py v22`.
- Cerita PRE untuk 4 stage baru di story2.js; Kebun Jerami kini memakai latar ladang.
- CHESTS2 jadi 6/12/18/24/30. Misi m10 v16, m11 v20, m12 30 bintang. R2 diperluas.

**Save lama (v2.1)** di norm() game.js, penanda `S.w2`: S.stage dipetakan 13->15, 14->16, 15->18, 16->20. Stage baru yang terlewati masuk `S.sk`: tampil terbuka, hadiah pertama, drop, dan cerita PRE tetap didapat saat dimainkan (`fresh(i)`). Chest r2 lama dipetakan lewat CHESTS2_OLD.

**Keseimbangan** (`tools/sim/natural2.mjs`, `tools/sim/tune_ch2b.mjs`): stage 11-18 menang 100%, Balai Desa 94%, bos 66%. Sawah, penjarah, anjing, pemanah, ketua diperkuat (HP dan damage).

**Belum diuji:** semua hal di browser (save v2.1, peta, cerita, battle stage baru, chest, perangkat nyata). Hanya simulator yang dijalankan.
