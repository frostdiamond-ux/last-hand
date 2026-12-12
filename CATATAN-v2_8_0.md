# Catatan v2.8.0 - Chapter 5: Benteng Terakhir

Sumber cerita: naskah bab 9 (Naskah Revisi 10 Chapter). Wilayah 5, stage 41-50, `need:40`, latar `benteng`/`map5`.

## Stage (data.js STAGES, rg:4)
| No | Stage | Musuh | Drop |
|---|---|---|---|
| 41 | Gerbang Benteng | Pemecah Gerbang | Sarung Tangan Cakar Perayap |
| 42 | Tembok Utara | Perayap Tembok | Helm Prajurit Benteng |
| 43 | Menara Jaga | Penombak Batu | Cincin Panji Benteng |
| 44 | Atap Barak | Elang Batu | Tongkat Sayap Elang (kartu Sayap Elang) |
| 45 | Halaman Latihan | Pelontar Retak | Sabuk Komandan |
| 46 | Gudang Senjata | Anjing Pecahan | Sepatu Penjaga Tembok |
| 47 | Ruang Komando | Api Penjaga | Zirah Pelat Benteng |
| 48 | Ruang Catatan | Boneka Benang | Celana Benang Rahmat |
| 49 | Gerbang Selatan | Pengikut Ordo | Busur Panji Ordo (kartu Bidikan Ordo) |
| 50 | Lapangan Benteng (bos) | Ksatria Rahmat | Bilah Rahmat Putih (kartu Tebasan Rahmat), Epic |

## Cerita (story2.js)
- PRE untuk 10 stage. POST: 41, 46, 48, 50. Adegan naskah: Komandan menolak bantuan (41), setelah pertempuran (46), Benang Rahmat (48), Ksatria Rahmat dan Ordo (PRE 50, POST 50).
- Pilihan: stage 41 fate `c5_komandan` (jawaban pada Komandan; efek kael/eira/mira/sh), stage 48 fate `c5_benang` (setelah Mira menemukan benang; efek mira/eira/kael/sh). Callback `when` ada di POST 41 dan POST 50.
- Misi utama: m19 (stage 47), m20 (stage 50), m21 (30 bintang Wilayah 5, `starsOf5`).
- Pembicara baru: `Komandan`, `Ksatria`, `Ksatria Rahmat` (WHO di game.js). Tidak ada rekan baru.

## Aset (tools/gen_ch5.py, tools/gen_ch5_items.py)
- chars: komandan, pemecah, perayap, penombak, elang, pelontar, anjingbatu, apiroh, boneka, pengikut, ksatria (640x640).
- bg: benteng (battle dan peta), btgerbang, bttembok, btbarak, btkomando, bthalaman, btlapangan, map5. Kelas peta `.map.rg4` di style.css.
- 10 ikon item di assets/items.

## Keseimbangan
- HPK/DMK ditambah entri Wilayah 5 (1,14 dan 1,12). OVR khusus stage 41 [1,.98], 42 [1.11,1.09], 43 dan 45 [1.08,1.06].
- Simulator `tools/sim/tune_ch5.mjs`: stage biasa menang 100% dengan sisa HP 36-57%, bos Ksatria Rahmat menang 82% (sisa HP 15%).
- CHESTS5: bintang 6, 12, 18, 24, 30 (emas ikut pengurangan 20% seperti wilayah lain).

## Tes (headless Chromium)
- Peta Wilayah 5, adegan intro, pilihan Komandan, battle Pemecah Gerbang dan Ksatria Rahmat, layar hasil bos (latar benteng, drop Bilah Rahmat Putih). Tanpa error konsol.
