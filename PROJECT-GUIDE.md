# Project Guide — Last Hand of the Demon King

## Identitas project
- Nama game: **Last Hand of the Demon King**
- Versi arsip yang menjadi dasar panduan: **v2.7.6**
- Judul HTML: `Last Hand of the Demon King`
- Bentuk project pada arsip: game web dengan direktori hosting `public/`.
- Firebase Hosting dikonfigurasi menggunakan `firebase.json` dengan `public` sebagai direktori publik.
- URL hosting yang pernah digunakan pemilik project: https://gameku-60ff9-90272.web.app/ (status URL saat ini tidak diverifikasi).

## Sumber kebenaran
Urutan prioritas saat ada perbedaan:
1. Source code aktual pada branch/commit yang sedang dikerjakan.
2. Instruksi eksplisit terbaru dari pemilik project.
3. Catatan versi yang relevan.
4. `BACA-INI.txt` dan dokumen panduan ini.

Jangan menyelesaikan pertentangan dokumentasi dengan menebak. Tunjukkan konflik dan minta keputusan jika berpengaruh pada implementasi.

## Struktur utama
### `public/`
Direktori aplikasi yang di-host.
- `index.html`: dokumen HTML utama; arsip memuat judul game dan memuat `game.js` sebagai entry module.
- `game.js`: modul utama/orchestrator; mengimpor banyak modul sistem dan mengatur alur aplikasi.
- `data.js`: data konten game seperti kartu, musuh, stage, wilayah, hadiah, dan data terkait.
- `items.js`: data dan logika perlengkapan, rarity, slot, statistik, set, serta efek item.
- `rpg.js`: atribut karakter, derivasi statistik, damage/defense, dan perk.
- `story2.js`: data/logika Babak 2, quest, AFK, Raja Iblis, dan relasi keluarga (berdasarkan komentar header file).
- `extra.js`: adegan bayi/tumbuh kembang, elemen pengingat, Tentang, dan Log Update; konstanta `LOG` dipakai untuk log rilis.
- `style.css`: styling antarmuka.
- `audio.js`: konfigurasi dan fungsi audio.
- `fx.js`: efek visual/animasi pertempuran dan efek UI.
- `scene.js`, `cine.js`, `finale.js`: sistem adegan/cutscene/finale (periksa source sebelum mengubah detail).
- `sprite.js`, `faces.js`, `limbs.js`, `rig.js`, `king.js`: sistem sprite, wajah, anggota tubuh/rig, dan Raja Iblis.
- `fire.js`, `act.js`, `gfx.js`, `lic.js`: modul tambahan; baca implementasi aktual sebelum mengubah.
- `sw.js`, `manifest.webmanifest`, `icons/`: service worker dan metadata/PWA.
- `assets/`: gambar karakter, latar, ikon, logo, dan aset visual lain.

### `tools/`
Alat pembuat dan pengolah aset serta simulator balancing.
- Banyak `gen_*.py` membuat atau memodifikasi aset visual.
- `tools/orig/` menyimpan sejumlah gambar sumber/asli yang dipakai tool tertentu.
- `tools/sim/` berisi simulator dan skrip analisis balancing berbasis `.mjs`.
- `tools/sim/README.txt` menyebut kebutuhan Node 20+ untuk simulator dan menjelaskan skrip simulasi. Periksa dependensi aktual sebelum menjalankan.

### Dokumen root
- `BACA-INI.txt`: aturan rilis, ringkasan isi rilis, cara menjalankan, dan catatan pekerjaan.
- `CATATAN-v*.md`: catatan historis perubahan per versi.
- `firebase.json`: konfigurasi Firebase Hosting.

## Aturan rilis yang tercatat
Lihat `CLAUDE.md` bagian prosedur rilis. Jangan mengubah nomor versi/log untuk perubahan kecil yang belum disetujui sebagai rilis.

## Ringkasan fitur yang dapat dipastikan dari catatan v2.7.6
- Duplikat kartu skill biasa yang sudah Lv Maks otomatis dijual; duplikat berlebih saat upgrade sampai Lv5 juga dijual.
- Titik merah menu Dek dihitung berdasarkan kartu yang dipakai di dek/kartu senjata yang bisa di-upgrade; indikator koleksi dan Combine tetap memiliki aturan tersendiri.
- Perk ambang atribut 18 aktif untuk setiap atribut yang mencapai ambang tersebut (catatan menyebut `SP_EXCL=false`).
- Sistem permainan memiliki kartu, dek, upgrade, Combine, perlengkapan, atribut, perk, stage/wilayah, dungeon, AFK, gacha, toko, tempa, dan progres cerita; detail implementasi harus diperiksa pada source code.

## Lore dan batasan cerita yang harus dijaga
- Demon King dan MC bukan orang yang sama.
- MC adalah karakter pemain yang memiliki pilihan karakter laki-laki atau perempuan.
- Ayah MC adalah raja; keduanya satu orang yang sama.
- Lucien adalah kakak perempuan MC, bukan adik.
- Solenne tetap satu-satunya dewa/antagonis ilahi. Jangan menciptakan entitas baru yang berada di balik Solenne.
- Jangan menambahkan karakter/entitas baru di luar karakter yang sudah ditetapkan tanpa izin.
- Jangan mengubah alur cerita atau dialog tanpa permintaan eksplisit.

## Catatan konflik dokumentasi yang perlu dikonfirmasi
`BACA-INI.txt` pada arsip v2.7.6 menyatakan "Belum dikerjakan: Chapter 4 sampai 10", tetapi bagian "Isi rilis ini" menyatakan v2.7.0 sudah menambahkan Chapter 4, Reruntuhan yang Berbisik, Wilayah 4 (stage 31–40), dan konten terkait. Ini merupakan ketidaksesuaian dokumentasi. Jangan menganggap salah satunya benar tanpa memeriksa implementasi dan/atau meminta konfirmasi pemilik project.

Dokumen `BACA-INI.txt` juga memuat catatan lama "Di Chapter 7 ..."; jangan menganggapnya sebagai status cerita terbaru tanpa verifikasi.

## Catatan kualitas dan pengujian
- Catatan rilis v2.7.1, v2.7.2, v2.7.4, v2.7.5, dan v2.7.6 menyebut pengujian headless Chromium pada perubahan terkait.
- Jangan menganggap semua fitur atau seluruh game telah diuji menyeluruh.
- Catat pengujian yang benar-benar dijalankan pada setiap perubahan.

## Cara menjalankan yang tercatat
- Hosting: deploy folder `public` menggunakan konfigurasi `firebase.json`.
- Lokal: `cd public && python3 -m http.server 8000`; buka `http://localhost:8000`.
- Periksa kebutuhan browser, service worker, dan perilaku save pada source aktual sebelum menyimpulkan pengujian sudah lengkap.
