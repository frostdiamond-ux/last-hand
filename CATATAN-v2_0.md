# Catatan v2.0: variasi perlengkapan dan perk atribut

## Masalah
Item hanya soal tier dan angka, jadi "pakai tier tertinggi" selalu benar. Atribut hanya linear, jadi tidak ada pilihan yang memaksa.

## Perlengkapan (items.js)
Tiap item di-roll sekali saat dibuat (add() di game.js) dan disimpan di item: `ax` stat acak, `set`, `ef`, `ro` penanda. Save lama di-roll sekali di norm().
- **Stat acak** (AXN=[0,1,1,2,2,3,3] menurut tier, kualitas 70-130%, skala AXS=.6 dari stat dasar). Ikut diperkuat.
- **Set** (SETS, tier Rare ke atas): Penjaga Gerbang, Pemburu Bayangan, Penenun Sihir, Darah Naga, Penari Angin. Bonus di 2/4/6 potong.
- **Efek khusus** (EFX, tier Epic ke atas, satu per item, nilai menurut tier, dibatasi slot): Perisai Tetap, Duri Baja, Amarah Baja, Gema Arkana, Serangan Pembuka, Naluri Pemburu, Taring Ular, Napas Pertama, Tekad Terakhir, Mata Pisau (damage naik, DEF turun).
- **Tempa**: pilih set (emas +50%, tier 2 ke atas). **Gabung**: hasil mewarisi set terbanyak. **Detail item**: Gulung stat (emas+batu), Ganti efek (emas+rune).
- Item berefek dan calon potongan set tidak dihitung "sampah" dan tidak diganti otomatis oleh item tier sama atau lebih rendah.

## Atribut (rpg.js PERKS, PERK_AT=[6,12,18], BAL)
Dihitung dari atribut total (Poin Stat + perlengkapan). Perk 6 dan 12 otomatis. Perk 18 (bintang) hanya aktif bila atribut itu paling tinggi sendirian. "Seimbang": semua atribut min 8 dan selisih maks 4.
STR: Fisik +10% / Pembuka +20% / Fisik +15%, Tembus +10%. INT: Sihir +10% / Napas Pertama +1 / Sihir +15%, Serangan Sihir +3. VIT: blok +3 tiap giliran / Duri Baja 4 / Tekad 25%, HP +15. AGI: Elak +4% / tarik +1 kartu / Elak +6%, Pulih +1. DEX: Kritis +5% / Naluri Pemburu 20% / Kritis +8%, Dmg Kritis +25%.

## Battle (game.js)
stats() menggabungkan set, efek item, dan perk ke `s.ef`; withRes membawanya ke battle sebagai bn.ef. Hook: startTurn (tiap, napas, racun, tarik), pdmg/emul (pf, pm, buru), playCard (buka), serangan musuh (balas), saveMe (tekad).

## Pengujian
Diuji headless: roll, set, perk, tab Stat, detail item, Tempa pilih set, Gabung mewarisi set, battle (energi, tarik, racun, Pembuka, Duri Baja). Tekad Terakhir belum terlihat memicu langsung di battle.
## Belum diseimbangkan
Semua angka (AXB, AXS, EFX, SETS, PERKS) tebakan awal dan belum lewat tools/sim. Ubah di items.js dan rpg.js.
