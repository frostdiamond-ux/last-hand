# Catatan v2.0.1: perbaikan Tekad Terakhir

## Masalah
Di playCard (game.js), kartu dengan `self` (Kutukan, Tebasan Makam) yang membuat HP <= 0 langsung mengembalikan 'lose' tanpa memanggil saveMe(), jadi Tekad Terakhir dilewati.

## Perbaikan
`if(B.hp<=0&&!(await saveMe()))return 'lose';` di playCard.

## Pengujian (Chromium headless, hook debug hanya di salinan uji)
Zirah Epic dengan Tekad 30%:
- Serangan musuh: HP -28 pulih ke 20 (30% dari 64), lanjut giliran 2.
- Racun (tickMe): terpicu, HP 19 dari maks 62.
- Bakar (tickMe): terpicu, sama.
- Kartu self-damage (Kutukan di HP 2): terpicu (sebelum perbaikan: langsung "Kau tumbang").
- Kematian kedua dalam satu battle: tidak terpicu lagi, modal Bangkit muncul.
- Tangan 6 kartu (perk Tarik +1): muat dan tanpa tumpang tindih di 568x320, 667x375, 740x360, 900x420. Kartu terkecil 71px di 568px.

## Masih belum
Keseimbangan angka (lihat CATATAN-v2_0.md).
