# Catatan v1.9: sinergi dek dan sifat musuh

## Masalah
Semua kartu hanya soal angka, jadi dek terbaik selalu "angka terbesar". Musuh hanya berbeda HP, damage, dan DEF, jadi tiap battle terasa sama.

## Sinergi kartu
**Resonansi Dek** (data.js: GAYA, RES_AT, resOf). Kartu yang dibawa (dek biasa + kartu senjata) dihitung menurut jenis. 3 kartu sejenis = tingkat 1, 5 kartu = tingkat 2. Bonus ditambahkan ke statistik battle (game.js withRes, dibatasi CAP).

| Gaya | Jenis kartu | Tingkat 1 | Tingkat 2 |
|---|---|---|---|
| Pendekar | serang | Kritis +10% | Kritis +18%, Dmg Kritis +30% |
| Penyihir | sihir | Tembus +12% | Tembus +25%, Serangan Sihir +3 |
| Bayangan | gelap | Hisap Darah +6% | Hisap Darah +12%, Tembus +10% |
| Pendeta | terang | Pulih +1/giliran | Pulih +2/giliran, DEF Sihir +10% |
| Penjaga | bertahan | Blok +2 | Blok +4, DEF Fisik +8% |

Ditampilkan di panel "Resonansi Dek" pada menu Kartu (menunjukkan kekurangan kartu menuju tingkat berikutnya).

**Kombo Silang** (data.js KOMBO=.25). Kartu damage yang jenisnya (Fisik atau Sihir) berbeda dari kartu damage sebelumnya dalam giliran yang sama mendapat +25% damage. Kartu non-damage tidak memutus rantai. Dimaksudkan sebagai imbalan dek campuran yang menyusun urutan, sementara dek satu gaya mendapat Resonansi. Pop-up "Kombo Silang +25%" muncul saat aktif.

## Sifat musuh (data.js: TRAIT, FOES[x].tr)
| Musuh | Sifat | Efek |
|---|---|---|
| Goblin Penjarah | Mengamuk | HP di bawah 50%: damage serangan +40% |
| Jamur Beracun | Regenerasi 5 | Pulih 5 HP tiap giliran |
| Penjaga Gua Sunyi | Zirah 10 | Tiap awal giliran pemain sudah punya 10 blok |
| Lendir Danau | Wujud Ganda | DEF Fisik dan DEF Sihir bertukar tiap 2 giliran |
| Laba-laba Gua | Menguat 2 | Damage serangan naik 2 tiap giliran |
| Kerangka Makam | Duri 2 | Tiap pukulan kartu Fisik melukai pemain 2 HP (tidak sampai membunuh) |
| Goblin Pemburu | Mengamuk + Zirah 6 | Gabungan |
Golem (stage 10) dan prolog tidak diberi sifat supaya skrip ceritanya tidak berubah. Sifat ikut berlaku di Dungeon karena memakai musuh yang sama.

Tampilan: lencana sifat di bawah DEF musuh saat battle (ketuk untuk penjelasan), dan baris "Sifat:" di info stage pada peta.

## Belum diseimbangkan
Angka bonus Resonansi, Kombo, dan sifat adalah tebakan awal dan belum dijalankan lewat simulator (tools/sim). Ubah di data.js (GAYA, KOMBO, TRAIT, FOES.tr).

## Versi
VER v1.9, sw.js lh-v1.9, entri v1.9 di LOG (extra.js).
