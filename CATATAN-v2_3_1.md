# v2.3.1: perbaikan batas kartu dan lengan tokoh Chapter 2 dan 3

## 1. Kartu skill tidak bisa dipilih lebih dari 3
**Penyebab:** cincin energi (Legend ke atas) memberi +1 energi, tetapi juga membatasi kartu per giliran (`lim`: Legend 3, Mythic 4, Immortal 5). Di `sim()` (game.js) batas itu menolak kartu berikutnya walau energi masih sisa, sehingga kartu jadi redup.

**Perbaikan:**
- items.js: flag baru `RING_CAP=false`.
- game.js: `stats()` memberi `lim` hanya bila `RING_CAP` true. Tulisan "maks N kartu/giliran" di detail cincin ikut hilang.
- Sekarang jumlah kartu dibatasi oleh energi saja. Kartu biaya 0 dan kartu pemberi energi tidak ikut dibatasi.
- Untuk menghidupkan batas lama: ubah `RING_CAP` ke `true`.

**Catatan keseimbangan:** cincin Legend ke atas kini murni +1 energi tanpa harga. Simulator di tools/sim belum dijalankan ulang untuk ini.

## 2. Lengan bersendi untuk Eira (Chapter 2) dan Kael (Chapter 3)
**Penyebab:** `rig.js` hanya punya konfigurasi lengan untuk tokoh lama. Eira dan Kael tidak ada di `CFG`, jadi lengan mereka tetap menempel di gambar dan tidak pernah bergerak.

**Perbaikan:**
- tools/gen_ch2.py `eira(arms=False)` dan tools/gen_ch3.py `kael(arms=False)`: badan tanpa lengan, bahu diberi tutup bulat. Gambar asli disimpan di tools/orig/.
- rig.js `CFG`: entri `eira` dan `kael` (lengan dua ruas dengan siku, napas, gestur bicara, tebas, rapal, bersorak, bertahan, kena pukul).
- Busur Kael dilepas dari badan menjadi prop `assets/props/kael_bow.png` (digambar `kael_bow()` di gen_ch3.py). Prop dipegang tangan kanan dan ikut bergerak bersama lengan.
- game.js: `kael_bow` ikut dimuat di awal.

**Belum diubah:** musuh bergambar 640x640 (penjarah, pemanah, ketua, prajurit bayangan, dan lain-lain) tetap satu gambar utuh tanpa lengan bersendi.

## Dites (Chromium headless)
- Cincin Legend terpasang, stage 3: 4 kartu terpilih, kartu ke-5 (biaya 2) terkunci karena energi habis. Tanpa error konsol.
- Eira dan Kael: diam, bersorak, bertahan, tebas. Lengan dan busur bergerak benar, tanpa error konsol.
- Belum dites: adegan cerita Chapter 2 dan 3 secara penuh, perangkat HP asli.

## Versi
VER game.js v2.3.1, VER sw.js lh-v2.3.1, entri v2.3.1 di LOG (extra.js).
