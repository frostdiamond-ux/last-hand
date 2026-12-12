# v09e: tema UI baru + perbaikan UI no 1-7

## No 1 selesai: tombol "Akhiri giliran" (battle)
- Dulu kotak biru polos setinggi kartu. Sekarang kecil, bingkai emas, ikon play, teks tebal.
- Menyala berdenyut saat ada kartu terpilih; label "N kartu". Redup saat dikunci.
- Warna lewat variabel di `style.css` (`--fr-hi`, `--fr-lo`, `--end-a`, `--end-b`) supaya mudah diganti ke palet baru.
- Id `#end` tetap, jadi tutorial prolog tidak terpengaruh.
- Dites di Chromium headless 844x390 dan 667x320: tanpa galat konsol. Belum diuji di HP asli.

## No 2: bar HP battle
- Bar berbingkai emas dengan kilap, angka HP di dalam bar. Pemain hijau, musuh merah.
- Bar musuh diberi margin kanan supaya tidak tertutup tombol gear.

## No 3: kartu battle
- Bingkai dan cahaya latar sesuai jenis (serang merah, sihir biru, bertahan hijau kebiruan, gelap ungu, terang emas). Nama berpita, deskripsi lebih jelas, badge biaya dan urutan lebih besar.
- Tangan kartu dipendekkan (33vh, maks 120px) supaya tidak terlalu menutupi karakter.

## No 4: energi, tumpukan, rencana musuh
- Orb energi (`.egy`) menampilkan sisa/maks energi. Di sebelahnya hitungan Tarik (tumpukan) dan Buang.
- Rencana musuh diberi label dan berbentuk pil: merah untuk serangan, biru untuk bertahan.
- Catatan: nama class `.orb` sudah dipakai bola sihir di `style.css`, jadi orb energi memakai `.egy`.

## No 5: badge menu
- Tile yang sudah punya badge angka tidak lagi diberi titik merah. Badge angka jadi merah.

## No 6: tombol pojok kanan atas
- Ikon Tentang dan Log jadi PNG baru (`assets/ui/info.png`, `log.png`, dibuat `python3 tools/gen_ui3.py`). Jarak antar tombol dilonggarkan.

## No 7: versi
- Teks versi di layar awal diambil dari `VER` di `game.js` (sekarang v0.9d). Log update ditambah entri v0.9d.

## Tes
- Chromium headless 844x390 dan 667x320, tanpa galat konsol. Belum diuji di HP asli.

## Tema UI baru (gaya visual 1-4, rujukan Casino Card, palet beda)
Palet: indigo malam, bingkai perak-lavender, pil biru es. Emas hanya untuk logo, koin, dan hadiah. Semua warna ada di `:root` pada blok `v0.10` di akhir `style.css` (`--u-fill-a/b`, `--u-bd`, `--u-bd2`, `--u-ic`, `--u-acc-a/b/c`, `--u-acc-tx`). Ganti di situ untuk mengubah seluruh tema.
1. Tombol utama: kartu besar berbingkai, ikon play dalam lingkaran, judul huruf kapital kecil, keterangan "Stage N dari M". Tombol `.pri` lain jadi pil biru es bertulisan gelap.
2. Bingkai seragam: tombol, panel, pil, tab, modal, dan profil memakai bingkai lavender. Profil jadi kapsul.
3. Font disertakan di `assets/fonts` (lisensi OFL ada di folder yang sama): Outfit untuk UI, Gloock untuk judul dan tombol utama. Narasi cerita tetap serif.
4. Menu utama: tombol menu jadi kotak gelap berbingkai dengan ikon garis dan label di bawah, titik merah dan badge angka di pojok kotak. Hadiah AFK jadi kapsul.
- Ikon garis ada di `lic.js` (SVG, ikut warna `--u-ic`): menu, Tentang, Log, Pengaturan, Hadiah AFK. Ikon PNG lama tetap dipakai di toko, tempa, hadiah, dan layar lain.
- Tombol akhiri giliran, bar HP, dan bingkai panel ikut palet baru (variabel `--fr-hi`, `--fr-lo`).

## Belum
- Ikon PNG di layar lain (toko, tempa, ransel, tab) masih berwarna dan bergaya lama. Bisa diganti ikon garis bertahap.
- Belum diuji di HP asli.
