# Catatan v1.5

## Perbaikan tata letak pertarungan
- Nama musuh tidak turun baris lagi (nama panjang mengecil, "Aurelian Vance" di prolog). Bar darah musuh tidak tertutup.
- Rencana musuh jadi satu kartu dengan label di dalam pembungkus, diberi jarak dari bar darah.
- Kotak tutorial prolog pindah ke celah tengah, tidak menutup bar darah musuh.
- Header tetap (nama, darah, hotbar Raja Iblis). Energi 3/3, blok, status melayang di zona bawahnya, jadi tidak saling menimpa. Musuh diberi ruang kosong setara hotbar Raja Iblis supaya kedua sprite sama tinggi.
- Ikon blok (deff) pindah ke kanan sprite, tidak tertutup bulatan 3/3.
- Tombol Auto: di atas Akhiri giliran, pojok kanan bawah. Satu kolom dengan tombol Akhiri, tetap pas walau kartu tarik +2.
- Perisai dipegang tangan karakter (rig.js GRIP.shield) dan ikut gerak tubuh saat bertahan.
- Teks "Otomatis dipakai: Cincin..." tidak muncul lagi saat pemilihan karakter atau cerita.

## Dek
- Menu Dek: bagian Dek Skill Weapon (otomatis dari senjata, ketuk untuk detail) di atas Dek Skill Biasa dan Koleksi.

## Statistik perlengkapan (items.js, SEC)
- Peluang Kritis (%), Damage Kritis (%, dasar 150%), Bonus Damage, Tahan Racun, Tahan Api, Bonus Defense (%, maks 50%), Elak (%, maks 40%), Pulih HP per giliran.
- Dibagi per slot (helm, zirah, celana, sepatu, sabuk, cincin, sarung tangan, senjata), naik per tier dan per level penguatan.
- Dipakai di battle: kritis per pukulan, elak dan defense saat musuh menyerang, tahan racun dan api pada damage status, pulih HP tiap giliran.

## Ditunda
- Retexture semua equipment (atas permintaan).
