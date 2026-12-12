# Catatan v2.7.0 (Chapter 4: Reruntuhan yang Berbisik)

Mengikuti pola Chapter 3 (v2.3.0). Naskah sumber: Chapter 4 di `Last_Hand_of_the_Demon_King_Naskah_Revisi_10_Chapter`.

- **Wilayah 4: Reruntuhan Kuno** (`REGIONS[3]`, stage 31-40, `need:30`, latar peta `bg_map4`, latar battle `bg_reruntuhan`). Bos: Penjaga Prasasti. Gaya peta `.map.rg3` di style.css.
- **10 musuh**: Kalajengking Batu, Gargoyle Retak, Bisikan Tanpa Wajah, Lentera Melayang, Kitab Terbang, Jasad Peziarah, Golem Kristal, Pemuja Bertudung, Cermin Hantu, Penjaga Prasasti (bos). FOES, FOEFX, STAGES di data.js. Sprite 640x640 (`tools/gen_ch4.py foes`).
- **Seimbang**: stat dasar musuh dituning dengan `tools/sim/tune_ch4.mjs` dan `natural2.mjs` (stage biasa menang ~100% dengan sisa HP 35-40%, bos ~77%, setara bos Chapter 3). `natural2.mjs` juga diperbaiki agar bisa diimpor.
- **10 item drop** (items.js, ikon `tools/gen_ch4_items.py`) dan 3 kartu senjata: Cahaya Lentera (Tongkat Lentera Roh), Bidikan Cermin (Busur Kaca Cermin), Tebasan Prasasti (Bilah Prasasti, drop bos).
- **Mira** (rekan): sprite 800x1120 tanpa lengan (`gen_ch4.py mira`), lengan idle digambar rig (`rig.js` CFG `mira`, `sprite.js` HUM). Bergabung di POST stage 38 (`{join:'mira'}`, `S.miraOn`). Bonus: Serangan Sihir +4, DEF Sihir +3 (`stats()`), tampil di tab Efek dan Catatan (bar Hubungan, `S.mira`). Pilihan memakai kunci efek `mira`.
- **Dua pilihan baru** (story2.js): stage 33 (`c4_ukiran`, ukiran menampilkan sosok Malzereth) dan stage 37 (`c4_ingatan`, setelah ingatan di kristal). Ada percabangan `when` di POST stage 33 (callback `c3_lambang`) dan POST stage 38 (callback `c4_ingatan`).
- **Cerita**: PRE untuk 10 stage, POST untuk stage 33, 35, 36, 37, 38, 39, 40 (story2.js). Simbol kuno sama dengan yang muncul di Prolog. Foreshadow: "Raja dari segala...", Solenne, pemuja menyebut "Darah Lama".
- **Latar baru**: `bg_ruin`, `ukiran`, `lentera`, `perpus`, `makam`, `kristal`, `prasasti`, `reruntuhan`, `map4`.
- **Gambar benda** di percakapan (cine.js): prasasti/ukiran, lentera, kristal, cermin, buku. Ikon di layar pilihan: `tablet`, `crystal`, `mirror`, `book`, `lantern`.
- **Chest bintang Wilayah 4**: `CHESTS4` (6, 12, 18, 24, 30 bintang, id `r4:N`). `chestsOf()` diperluas. `starsOf` (Wilayah 1) kini juga mengecualikan R4.
- **Misi utama baru**: m16 (lewati Aula Berbisik), m17 (kalahkan Penjaga Prasasti), m18 (30 bintang Wilayah 4).
- Versi: game.js `v2.7.0`, sw.js `lh-v2.7.0`, Log Update di extra.js.

Save lama kompatibel: tidak ada migrasi. Wilayah 4 terbuka otomatis bila `S.stage>=30`.

Cara regenerasi aset: `PLAYWRIGHT_BROWSERS_PATH=/opt/pw-browsers python3 tools/gen_ch4.py all` dan `python3 tools/gen_ch4_items.py`.
