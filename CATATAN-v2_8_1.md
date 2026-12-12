# Catatan v2.8.1

## Ksatria Rahmat beranimasi
- Sprite dipecah (tools/gen_ch5.py, `ksatria_parts`): `ksatria_body`, `ksatria_upL/foreL/sword` (lengan kiri memegang pedang), `ksatria_upR/foreR`. `ksatria.png` tetap gambar utuh pose diam (dipakai ikon dan peta).
- limbs.js: `BODY.ksatria`, fungsi `knight` (bahu > siku > pergelangan, pedang ikut berputar). Tabel pose `KL` dan `KR`: idle, windup, swing, atk, cast, release, guard, hurt, happy, cheer, plus gestur saat bicara. Memakai pegas yang sama dengan Golem, jadi otomatis ikut aksi serangan, terluka, dan bertahan, juga saat tampil di dialog.
- Titik putar dalam persen kanvas 640: bahu kiri 31,9 / 46,9; siku kiri 23,4 / 62,8; pergelangan kiri 17,5 / 81,3; bahu kanan 68,1 / 46,9; siku kanan 76,6 / 62,8.

## Efek kartu baru (fx.js)
- `sayap_elang`: `wingslash` (dua kepakan sayap batu, bulu berhamburan) plus efek fokus karena kartu menarik kartu.
- `bidik_ordo`: `orderarrow` (panah cahaya emas, tiang cahaya dan simbol silang saat kena).
- `tebas_rahmat`: `rahmatslash` (tiang cahaya, tebasan bulan sabit putih-emas, petir benang) plus `goldheal` untuk pulih.

## Gambar objek di dialog (cine.js, daftar `OB`)
- Baru: panji, tombak, gada, pedang, benang, lonceng, gulungan, gerbang benteng, helm, boneka, bongkahan batu. Cocok otomatis dengan kata di teks dialog, maksimal 2 gambar per kalimat, dan tidak berulang dalam 5 kalimat berikutnya.
- Kata `pedang` dan `benang` juga ada di Chapter 1-4, jadi gambarnya ikut muncul di sana.

## Tes (headless Chromium)
- Lima pose Ksatria di battle, tiga efek kartu, objek di PRE stage 50 (pedang dan lonceng). Tanpa error konsol.
