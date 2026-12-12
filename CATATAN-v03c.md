# Last Hand v0.3c - perbaikan bug dan tampilan lebih sederhana

## Bug yang diperbaiki (semuanya bentrok nama CSS)
- Panel stage di peta (tombol Lawan) tertimpa: class `.info` dipakai juga oleh tombol ⓘ/📜 di menu, sehingga panel jadi `position:fixed` dan tombol Lawan jadi bulat. Menu sekarang memakai `.hubinfo`.
- Chip hadiah (emas, EXP, dll) di layar hasil stage terbang keluar layar: `@keyframes rise` tertimpa animasi adegan. Adegan sekarang memakai `crise`.
- Angka damage di pertempuran: class `.pop` bentrok dengan adegan, sekarang adegan memakai `.cpop`.
- Animasi buka peti gacha menghilang di tengah jalan: class `.flash` bentrok. Adegan sekarang `.cflash`.
- Animasi denyut node stage: `@keyframes pulse` bentrok, diganti `dpulse` untuk adegan.
- `.cur` (emas/diamond) ikut mengenai node stage, `.card.sp` ikut mengenai sprite, `.cb .ch` ikut mengenai layout lama. Masing-masing diganti nama (`.curs`, `.spc`, `.cb .cc`).

## Tampilan lebih sederhana
- Menu utama: satu baris ikon, muat di HP landscape. Pemain baru hanya melihat Karakter, Ransel, Kartu. Tempa, Toko, Gacha, Quest, dan Hadiah AFK terbuka setelah stage 1 dimenangkan (ubah syarat di variabel `adv` pada fungsi `menu`). Tile Labirin disembunyikan sampai fiturnya ada.
- Peta: panel stage lebih ringkas, tombol Lawan selalu terlihat, ada petunjuk "Ketuk lingkaran 1" saat belum pernah menang.
- Pertempuran: petunjuk singkat "Pilih kartu, lalu ketuk Akhiri giliran." dan label "Energi".
- Profil menu dibuat kecil: avatar 34px, nama + Lv, bar EXP tipis, emas dan diamond dalam satu baris.
- Perbaikan: menu error saat belum ada save (pemain baru atau setelah hapus progres), membuat loading macet dan tombol tidak bisa ditekan.

## Cerita ditulis ulang (sesuai naskah Naskah_Cerita_Dialog.md)
- Prolog, Babak 1 (kelahiran, latihan, upacara Rahmat, pengasingan), dan Babak 2 memakai naskah baru dengan bahasa santai.
- Babak 2 sekarang punya cerita sebelum stage (`PRE` di story2.js: Lorong Berdebu, Penjaga, Danau Lendir, Makam Tua, Gerbang Batu) dan sesudah stage (`POST`: tambah Laba-laba, Makam, Sarang Pemburu).
- Pilihan sekarang bisa punya jawaban sendiri: elemen ketiga `choice` berisi langkah yang diputar hanya untuk pilihan itu.
- Nama `Raja Dorian` ditambahkan ke daftar tokoh (satu sprite dengan Lord Dorian).
- Teks Bayangan, laporan AFK, dan surat Ibu/Ayah disesuaikan.
- Babak 3 dan 4 serta ending BELUM dimasukkan: butuh stage, peta, dan fitur team baru. Naskahnya siap dipindahkan bertahap.
