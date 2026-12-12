# Catatan v2.5.0

## Tampilan material
- `hdr(judul, extra, materials)` kini bisa menampilkan material di header. Dek: Serpihan Rune + Rune Peleburan. Combine: Rune Peleburan. Karakter: Batu Asah + Rune + Rune Peleburan.

## Tab Efek (Karakter, Ransel)
- Tab baru `Efek` (fungsi `fxView`): daftar efek aktif (nama, deskripsi dengan nilai total, sumber: item, set, perk, Seimbang), rincian set (potongan aktif dan belum), perk atribut aktif, dan bonus rekan. Tab Stat tidak diubah.

## Combine kartu
- Syarat: kedua kartu bahan Lv5 (`EVO_LV`), 450 emas (`EVO_COST`), 2 Rune Peleburan (`EVO_FUSE`).
- Tiap bahan memakai 1 salinan. Hasil mulai Lv1 (sebelumnya mewarisi level tertinggi bahan).
- Rune Peleburan = `S.mats.fuse`, ikon `items/rune_fuse.png`. Sumber: Dungeon Batu & Rune (`DGF`: lantai 1 20% x1, lantai 2 30% x1, lantai 3 45% x1-2) dan toko tab Bahan (`FBAHAN`: 2 = 30 diamond, 5 = 70, 12 = 150).
- 6 resep baru (data.js `EVO`, total 11): Panah Beracun+Kabut Racun = Hujan Racun, Percikan Api+Api Kecil = Badai Bara, Lemahkan+Tembus Zirah = Kutukan Zirah, Kulit Baja+Duri Besi = Bastion Baja, Fokus+Fokus Penuh = Fokus Sempurna, Tinju Baja+Pukulan Lemah = Hantaman Baja. Semua Epic. Gambar kartu baru dibuat dari gabungan ikon bahan (placeholder), bisa diganti file `assets/cards/ev_*.png`.

## Tes (headless Chromium)
- Header, tab Efek, layar Combine, Combine ev_bara (bahan Lv5, fuse 5 ke 3, emas -450, hasil Lv1, salinan bahan berkurang 1), toko, hadiah Dungeon Batu & Rune, battle memakai keenam kartu baru. Tanpa error konsol.
