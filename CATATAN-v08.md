# Last Hand v0.8

Diuji di Chromium headless: tiap efek kartu evolusi dijalankan, lalu giliran penuh Prolog dimainkan (pilih kartu, akhiri giliran, giliran musuh). Tidak ada galat konsol. Belum diuji di HP asli.

## Penyebab bug kartu evolusi
Kartu hasil combine (`ev_*`) tidak terdaftar di peta efek `CFX` (fx.js). Akibatnya semuanya jatuh ke efek bawaan `slash` (melee). Itu sebabnya Meteor Neraka menebas, dan kartu lain tanpa efek khusus.

## Efek baru (fx.js, act.js)
- Meteor Neraka: Malzereth merapal (lingkaran sihir, tongkat, mantra), bola api neraka jatuh dari langit, ledakan dan tiang api merah.
- Panah Petir: 3 panah bersalut listrik, tiap panah disambar petir dari langit saat kena.
- Tebasan Kegelapan: dua tebasan sabit gelap menyilang, pulih 6 dengan partikel ungu terserap ke pemain.
- Benteng Bumi: tiga dinding batu menjulang, debu dan serpihan tanah.
- Berkah Cahaya: tiang cahaya, kubah emas, bintang naik, pulih dengan efek emas.

## Prolog
- Malzereth memakai tongkat, lingkaran sihir, dan perisai (saat Tameng) seperti battle di game. Sebelumnya `HAS=false` sehingga ia merapal tanpa tongkat dan tanpa perisai.
- Aurelian membawa pedang saat menebas (ditambahkan ke `EPROP`).
