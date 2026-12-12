# v1.3 — Iklan hadiah (Watch ads to progress)

Prinsip: iklan mempercepat, tidak menghalangi. Semua lewat adGate(slot, cap, onReward); gagal dimuat = tanpa hadiah ("Iklan belum tersedia").

| Tempat | Hadiah iklan | Batas | Slot |
|---|---|---|---|
| Menang | Emas dan EXP x2 | 5 per hari | dbl (sudah ada) |
| Kalah | Bangkit dengan HP 40% | 1 per battle | rv |
| Pilih kartu | Acak ulang | 1 per hadiah | sudah ada |
| AFK | Batas 8 jam jadi 12 jam, sampai klaim berikutnya | 1 per hari | afkx |
| Dungeon | Masuk tambahan | 2 per hari (sebelumnya 3) | dgx |
| Peti Biasa | Buka gratis ke-4 | 2 per hari | gch |
| Quest | Ganti satu quest harian (DAILY_ALT) | 1 per hari | qsw |

## Bebas Iklan
- Flag S.noAds. watchAd() langsung memberi hadiah tanpa menonton. Jatah harian tetap berlaku.
- Tombol Beli di Toko, tab Paket. purchase() masih percobaan (hanya konfirmasi, tidak menagih). WAJIB diganti Google Play Billing sebelum rilis.

## Teknis
- game.js: finish/fin di battle (Bangkit), afkView (#akx), openChest(...,'ad'), dDef/questView (ganti quest), purchase.
- story2.js: afkCap, AFK_MAX2, DAILY_ALT. Quest "Masuk Dungeon" memakai qa('dgn').
- Versi v1.3, cache lh-v1.3.
- Catatan: alur Bangkit belum diuji sampai modal muncul di browser (tes otomatis tidak sempat kalah). Fitur lain sudah diuji.
