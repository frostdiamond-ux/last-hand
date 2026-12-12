# Catatan v2.7.2

## Titik merah
- Kartu skill biasa: titik hanya bila Lv < 5, emas cukup, dan duplikat cukup (`dupHave >= dupNeed`). Sebelumnya titik muncul hanya karena emas cukup.
- Kartu senjata: titik bila Lv < 5, emas dan Serpihan Rune cukup (Lv berapa pun, sebelumnya hanya Lv1).
- Combine: tombol Combine di layar Dek dan tile Kartu di menu bertitik bila ada resep yang bisa dibuat (`canEvo`).
- Perlengkapan terpasang yang bisa diperkuat (emas dan Batu Asah cukup) bertitik di slot, di sel Ransel, di tab Ransel, dan di tile Karakter/Ransel di menu.
- Tab Stat hanya bertitik bila ada poin stat (`sp`). Tile Karakter di menu bertitik bila ada poin stat atau perlengkapan yang bisa diperkuat.
- Semua logika ada di `dots()` di game.js.

## Peta
- Panel info stage selalu di kanan (`right=true` di `stageMap`), di semua wilayah. Stage di sisi kanan bawah tertutup panel selama panel terbuka, tutup dengan tombol X.

## Karakter
- Mira: dua helai rambut depan di sisi wajah dihapus, helai biru di dahi dipendekkan supaya tidak menutupi wajah. Generator: `python3 tools/gen_ch4.py mira`.
- MC cewek bangsawan (`mc_f`, `mc_f_h`): pita biru di helai rambut kiri diganti warna coklat seperti `mc_f2`.
