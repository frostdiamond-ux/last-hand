# v2.3.0: Chapter 3, Hutan Tanpa Arah

**Isi**
- Wilayah 3: Hutan Kabut, stage 21-30 (REGIONS[2], bg `map3`, latar layar peta `rimba`). Terbuka setelah Pemimpin Penjarah (stage 20).
- Stage: Tepi Hutan Kabut (rusa), Jalan Setapak Berkabut (kunang), Akar Merambat (akar), Gua Lumut (beruang), Pohon yang Berpindah (bayangan), Lembah Gema (serkabut), Pohon Tua Bermata (burhan), Pos Jaga Runtuh (panbay), Jantung Hutan (pohon), Altar Kabut (rimba, bos Penjaga Hutan).
- Cerita bab 7 naskah di story2.js (PRE/POST). Pilihan baru di stage 25 (fate `c3_lambang`, efek `kael:`), dipakai lagi di akhir chapter. Panggilan balik ke pilihan Eira Chapter 2 (`b3_eira`) di Pos Jaga Runtuh.
- Langkah baru `{ifname:'Kael',yes,no}`: cabang bila nama pemain sama dengan Kael (nama bawaan MC).
- `{join:'kael'}`: `S.kaelOn` (+3 DEF Fisik, +2 Blok di `stats()`), `S.kael` hubungan.
- Ilustrasi benda (cine.js OB): busur, anak panah, kuda, obor, jerat, lambang pasukan Malzereth (menggantikan lambang Aldervane bila disebut bersamaan), zirah, kompas, bulu, pintu batu, peta. Layar pilihan: `dcrest`, `map`, `mist`.
- CHESTS3 (id `r3:N`), misi m13-m15, `starsOf3`.
- Aset: `tools/gen_ch3.py` (Kael, 10 musuh, 5 latar, peta) dan `tools/gen_ch3_items.py` (10 ikon item).

**Keseimbangan** (`tools/sim/natural2.mjs`): stage 21-29 menang 100% (sisa HP 40-71%), bos 77%.

**Dites** (Chromium headless, 844x390): peta Wilayah 3, stage 21 (cerita, Kael, busur, kuda, battle), stage 25 (pilihan, lambang), stage 30 (pintu, peta, Kael bergabung). Tanpa error konsol.
**Belum dites:** stage 22-24 dan 26-29 di browser, perangkat HP asli.
