# Catatan v1.8: titik merah, Serpihan Rune, damage Sihir ungu

## Titik merah
- Tempa: titik di menu utama dan tab "Tempa Item" hanya muncul bila ada item tempaan yang terjangkau biayanya dan lebih baik dari item terbaik di ransel (termasuk yang terpasang) untuk slot itu. Titik karena "Naik Tier" (merge) dan tombol Perkuat tidak lagi menyalakan titik Tempa.
- Kartu: titik di menu utama, di sel kartu, dan di tombol Upgrade hanya muncul untuk kartu yang dibawa (dek biasa + kartu senjata terpasang), masih Lv1, dan biayanya sudah terpenuhi. Kartu yang sudah pernah di-upgrade tidak diberi titik. Titik Combine (evolusi) kini hanya di tombol Combine, tidak lagi di menu utama.

## Material baru: Serpihan Rune
Ikon assets/items/rune.png (generator tools/gen_rune.py). Disimpan di `S.mats.rune` (otomatis 0 untuk save lama).

Fungsi: upgrade kartu Skill Weapon (kartu dari senjata Rare ke atas) di menu Kartu. Kartu senjata kini bisa Lv1 sampai Lv5. Tiap level menambah angka damage, blok, dan pulih seperti kartu biasa (kira-kira +20% dari dasar per level), tanpa perk Lv3/Lv5 dan tanpa potongan biaya energi. Level kartu tersimpan per kartu, jadi tetap ada saat senjata dilepas lalu dipakai lagi.

| Naik ke | Emas | Rune |
|---|---|---|
| Lv2 | 100 | 2 |
| Lv3 | 200 | 4 |
| Lv4 | 350 | 7 |
| Lv5 | 550 | 11 |
Total satu kartu sampai Lv5: 1.200 emas dan 24 Rune. Konstanta WUP di game.js.

### Sumber Rune
- Dungeon tab "Serpihan Rune": lantai 1/2/3 memberi 1/2/4. Memakai jatah masuk harian yang sama dengan tab lain.
- Bos stage, saat pertama kali menang: +2.
- Mengulang stage: peluang 12% dapat +1.
- Chest bintang: 1, 2, 3, 4, 6 (total 16).
- Toko, tab Bahan: 2 Rune = 500 emas, 5 Rune = 40 diamond, 12 Rune = 90 diamond (konstanta RBAHAN).
- Layar Karakter, tab bahan, menampilkan jumlah Rune dan sumbernya.

## Damage Sihir ungu
Angka damage yang muncul di musuh dari kartu berjenis Sihir, Gelap, atau Terang kini berwarna ungu (#c77dff). Kartu Fisik tetap merah, dan damage racun/duri tetap merah. fx.js `pop` kini menerima beberapa kelas dipisah spasi.

## Versi
VER di game.js v1.8, sw.js lh-v1.8, entri v1.8 di LOG (extra.js).
