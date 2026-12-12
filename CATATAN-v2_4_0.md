# Catatan v2.4.0

## Bug arah musuh
- Sprite `rusa` dan `serkabut` aslinya menghadap kanan, jadi di battle membelakangi MC. Kini ada set `FLIPFOE` di game.js, class `.sp.fl` membalik gambar badan (`.b`) lewat CSS. Hanya berlaku di battle. Musuh lain tidak berubah.

## Layar hasil stage
- Latar battle dan layar hasil memakai `stageBg(idx)` = `bd` milik wilayah (Wilayah 1 gua, Wilayah 2 padang, Wilayah 3 rimba).
- Di bawah judul "X selesai" ada nama wilayah.

## Kartu skill
- Hadiah kartu setelah battle stage dihapus (`want` tidak lagi membuat `pendCard`). Pilihan kartu yang sudah tertunda di save lama tetap bisa dipilih.
- Sumber kartu: Dungeon Skill, Gacha, dan hadiah AFK (AFK dan Gacha tidak diubah).
- `takeCard`: duplikat tidak jadi emas lagi, tapi menambah `S.col[k]` (jumlah salinan). Save lama (semua 1) tetap aman.
- Upgrade kartu skill biasa (Lv1 ke Lv5): emas `UPC` ditambah duplikat yang dilebur (salinan pertama tidak dihitung). Kartu senjata tetap pakai Rune.
  - Common, Basic, Rare: 1, 2, 3, 4 duplikat
  - Epic, Legend: 1, 1, 2, 3
  - Mythic, Immortal: 1, 1, 1, 2
- Combine: tiap bahan memakai 1 salinan. Kartu hilang dari koleksi hanya bila salinan habis.
- Kartu di dek menampilkan lencana jumlah salinan (xN).

## Dungeon
- Tab baru Skill (Level 1-3). Jumlah kartu: 1, 2, 3. Peluang rarity (%):
  | Level | Common | Basic | Rare | Epic | Legend | Mythic | Immortal |
  |---|---|---|---|---|---|---|---|
  | 1 | 38 | 32 | 20 | 8 | 1,7 | 0,25 | 0,05 |
  | 2 | 25 | 30 | 25 | 14 | 4,5 | 1,2 | 0,3 |
  | 3 | 14 | 24 | 28 | 20 | 10 | 3,2 | 0,8 |
  Konstanta: `DGK` di game.js. Kartu hasil Combine (`ev_`) dan kartu prolog tidak masuk kolam.
- Tab Batu & Rune menggantikan Batu Asah dan Rune. Batu Asah pasti (3, 5, 8). Serpihan Rune berpeluang (`DGR`): Lantai 1: 50% x1-2, Lantai 2: 65% x1-3, Lantai 3: 80% x2-4.
- Bintang dungeon lama untuk tab `rune` tidak dipakai lagi.

## Tes (headless Chromium)
- 40.000 roll per level cocok dengan tabel di atas.
- Upgrade memakai duplikat, hadiah dungeon skill, hadiah Batu & Rune, layar hasil stage 26, battle Serigala Kabut (menghadap kiri).
