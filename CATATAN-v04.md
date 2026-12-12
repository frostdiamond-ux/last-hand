# Last Hand v0.4

Belum diuji di browser oleh saya (sesuai permintaan). Kalau ada yang aneh, kabari bagian mana.

## Perbaikan bug
- Api Kecil / kartu sihir macet (lingkaran sihir muncul lalu tidak lanjut): semua animasi kartu dan serangan musuh kini punya batas waktu (`TO` di game.js). Kalau satu animasi macet, pertarungan tetap lanjut. Bola api (`fire.js`) juga punya batas waktu sendiri. Seluruh giliran punya penjaga 30 detik.
- Kartu tidak bisa dibatalkan: kartu Tarik (Fokus, Badai Es, dll) dulu terkunci setelah dipilih. Sekarang bisa dibatalkan; kartu yang tadi ditarik kembali ke tumpukan.
- Lingkaran sihir kini pusatnya tepat di garis kaki (telapak), bukan melayang di pinggang.

## Animasi musuh
- Musuh bersenjata (Goblin, Goblin Pemburu, Penjaga, Kerangka) kini membawa senjata/busur yang diayun atau ditarik. Ada gerak ancang-ancang dan maju yang lebih halus.

## Misi
- Titik merah di tab Harian dan Utama bila ada hadiah belum diklaim. Tombol "Klaim semua" per tab.
- Misi siap klaim di atas, lalu yang berjalan, lalu yang selesai. Tempa dan Toko: yang bisa dilakukan di atas, diberi bingkai emas.
- Titik merah Hadiah AFK hanya muncul saat penuh (8 jam).

## Tampilan awal
- Loading dan layar Mulai cerita: logo PNG di tengah atas, tombol di tengah, tanpa karakter.

## Karakter
- Bayangan diganti Raja Iblis (sprite baru `rajaiblis`, dengan ekspresi). Muncul sebagai sosok hantu di belakang tokoh utama saat bicara.
- Karakter baru: Guru Sihir (`gurusihir`) dan Pengawal (`pengawal`), lengkap dengan ekspresi. Dibuat ulang dengan `python3 tools/gen_new_chars.py`.

## Dialog lebih hidup (`scene.js`)
- Dua karakter tampil bersamaan, yang bicara terang, yang lain redup.
- Latihan pedang, sihir, dan panah: karakter memegang pedang/busur/tongkat, mengayun, menarik busur, panah melesat ke target, bola sihir membesar lalu mengecil, lingkaran sihir di kaki.
- Tag aksi ada di elemen ke-4 baris cerita (contoh `['Lucien','Lihat baik-baik.','atk','swing']`). Tanpa tag, aksi dipilih otomatis dari ekspresi dan tanda baca. Langkah `{mode:'sword'|'bow'|'magic'|null}` menentukan prop selama satu adegan latihan.

## Prolog
- Pertarungan Raja Iblis vs Pahlawan kini tutorial: kotak panduan dengan sorotan. Bisa dilewati.
- Tidak ada batas giliran. Adegan lanjut hanya setelah HP Malzereth 0. Saat HP 50 atau kurang, Aurelian memakai Divine Judgement (`finale.js`): lingkaran emas di bawah kaki pahlawan dan Raja Iblis, pedang raksasa jatuh dari langit. Serangan Aurelian naik tiap giliran setelah giliran 3 supaya pasti berakhir.
