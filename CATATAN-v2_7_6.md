# Catatan v2.7.6

## Duplikat kartu Lv Maks
- `takeCard`: bila kartu skill biasa sudah Lv Maks dan didapat lagi, langsung dijual `dupGold(k)` emas (tidak jadi salinan). Hasil `sold` ditampilkan di Gacha, AFK, dan Dungeon Skill.
- Upgrade sampai Lv5: sisa duplikat ikut dijual dengan toast.
- `norm()`: save lama yang punya duplikat kartu Lv Maks dijual sekali, toast di menu (`S.mxSold`).

## Titik merah menu Dek
- Sebelumnya dihitung dari seluruh koleksi dan resep Combine. Kini `kUse` = hanya kartu di dek dan kartu senjata yang bisa di-upgrade (emas dan duplikat atau Rune cukup). Titik per kartu di koleksi dan titik tombol Combine di layar Dek tetap.

## Perk bintang (ambang 18)
- Sebelumnya hanya aktif untuk atribut tertinggi. Kini aktif untuk tiap atribut yang mencapai 18 (`SP_EXCL=false` di rpg.js; ubah ke true untuk aturan lama).

## Tes (headless Chromium)
- Duplikat Lv Maks terjual (migrasi dan takeCard), kartu belum maks tetap jadi salinan, titik Dek (False untuk kartu tidak dipakai, True untuk kartu dipakai), perkOf dengan STR 29,4 / INT 18,7 / VIT 29,2 semuanya aktif. Tanpa error konsol.
