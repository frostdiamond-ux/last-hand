# v09i: mekanisme Raja Iblis, tombak Penjaga dihapus

## Hotbar Raja Iblis
- Ada di bawah bar HP pemain saat battle (tidak ada di prolog Malzereth vs Aurelian).
- 9 petak. Tiap kartu yang dimainkan mengisi petak sebanyak biaya energinya (kartu 0 energi tetap mengisi 1). Isi hotbar terbawa antar giliran dan kosong lagi di awal battle baru.
- Saat penuh, hotbar menyala dan menampilkan damage ultimate. Ketuk saat giliran sedang disusun (bukan saat animasi jalan). Tidak memakai energi dan tidak masuk antrean kartu, jadi kartu yang sudah dipilih tetap di antrean.

## Ultimate
- Pemain berubah wujud jadi Raja Iblis (sprite `rajaiblis`), maju, memanggil lingkaran sihir ungu di kaki musuh, petir dan ledakan gelap, lalu kembali ke wujud semula.
- Damage = (20 + 2 x level + 0,4 x HP maks + 4 x bonus serang + 2 x bonus blok + 2 x Raja Iblis, nilai minus dihitung 0) x pengali tingkat.
- Pengali tingkat Raja Iblis (dari S.shadow): Jinak 0,85 / Berbisik 1 / Menghasut 1,2 / Mendominasi 1,5.
- Damage menembus blok musuh.
- Tab Stat di menu Karakter menampilkan tingkat Raja Iblis dan damage ultimate saat ini.
- Kode: `public/king.js` (rumus, animasi), `game.js` (hotbar, `kingGo`), `style.css` bagian "v0.9i".
- Angka dasar (KMAX, rumus, KMULT) ada di bagian atas king.js kalau mau diseimbangkan.

## Stage 5
- Tombak di gambar `assets/chars/penjaga.png` dihapus (tombak itu tergambar langsung di gambar, bukan prop kode). Gambar asli tidak disimpan di zip ini.

## PWA / APK
- `public/sw.js` (service worker, offline) didaftarkan dari index.html. Naikkan `VER` di sw.js tiap rilis.
- `public/.well-known/assetlinks.json` masih kerangka: ganti `sha256_cert_fingerprints` dengan fingerprint dari PWABuilder (ada di zip hasil, atau lewat `keytool -list -v -keystore ...`). Ganti `package_name` kalau Package ID-mu beda.
- `firebase.json`: aturan ignore `**/.*` dihapus karena membuang folder `.well-known`.
