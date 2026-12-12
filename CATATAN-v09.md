# v09 (percobaan): animasi tubuh

Karakter manusia (12 sprite) sekarang punya rig ringan: rambut, jubah, lengan, kaki, jenggot, dan ujung jubah panjang bergerak mengikuti gerakan.

- File baru: `public/rig.js`. Sprite tetap satu PNG utuh, dipasang pada jaring WebGL2 lalu digeser tiap frame. Tidak ada aset baru.
- Gerakan diambil otomatis dari posisi sprite di layar (lunge, hop, terpental, melangkah ikut bereaksi tanpa kode tambahan), ditambah dorongan dari aksi: tebas, bidik/tembak, rapal, bertahan, kena pukul, sorak.
- Dipasang di: `sprite.js` (attach), `scene.js` dan `act.js` (kick), `style.css` (.rg).
- Aman kalau gagal: tanpa WebGL2, gambar gagal jadi tekstur, atau konteks hilang, sprite kembali jadi gambar biasa. Mode "kurangi gerakan" mematikan rig.
- Sudah dites di Chromium headless (WebGL2 software): 12 sprite terpasang, tanpa error konsol, wajah tetap pas, jaring tidak robek di gerak ekstrem. Belum diuji di HP: yang perlu dilihat adalah kehalusan dan beban di perangkat.
- Bug yang sudah dibereskan saat tes: arah lengan terbalik, dan jaring terlipat (garis horizontal di jubah) saat ayunan besar.
- Angka yang bisa disetel di `rig.js`: `CFG` (lebar badan, kaki, ahoge, jenggot per karakter), gain di fungsi `dyn` (70 jubah, 42 rambut, .16 lengan), dan `KICK` (kekuatan aksi).

## Tambahan: tangan pemegang senjata
- Pedang, tongkat, dan busur sekarang dipegang tangan: telapak di titik genggam senjata dan lengan lurus dari bahu ke telapak. Dihitung ulang tiap frame dari posisi senjata, jadi ikut menebas, berayun, ditarik, dan memudar bersama senjatanya (`holdProp` di `rig.js`, dipanggil dari `scene.js` dan `act.js`). Perisai belum.
- Hanya untuk 12 karakter manusia. Warna lengan baju dan kulit tiap karakter ada di `CFG` (`sl`, `sk`), posisi bahu di `sh`. Lengan dasar sprite yang menjuntai tetap ada (belum dipisah).
- Aurelian: pedang bawaan di gambar (yang tampak melayang di samping) dihapus dari `assets/chars/aurelian.png`, sisi kanan jubah direkonstruksi dari sisi kiri. Aslinya ada di zip v08.
- Dites di Chromium headless: scene (pedang, busur, tongkat) dan battle (tebasan Aurelian), tanpa error konsol.
- Busur: dua tangan. Satu memegang busur, satu lagi menarik tali dan anak panah (bergeser halus ke arah nok saat ditarik, kembali ke tali saat dilepas). Lengan penarik dari bahu seberang.
