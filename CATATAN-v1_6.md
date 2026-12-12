# Catatan v1.6: atribut, damage Fisik dan Sihir, keseimbangan perlengkapan

## Temuan riset keseimbangan (model v1.5, disimulasikan)
Simulator di tools/sim meniru aturan battle (tangan 5 kartu, energi 3, sisa energi jadi blok, giliran musuh). Dipakai untuk membandingkan "set penuh satu tier" dengan kurva musuh. Hasil model lama:
- Bonus serang datar per pukulan terlalu dominan. Satu set Common dengan penguatan +5 (ATK 32) sudah menang sampai kira-kira stage 94, padahal Power yang disarankan stage itu jauh di atas set Common.
- Rare ke atas kebal terhadap kurva stage. Set Rare tanpa penguatan sudah menembus stage 78, set Legend sudah di ujung kurva.
- Pembulatan membuat tier Basic dan Rare sama persis untuk Serang dan Blok (10 dan 6). Naik tier tidak memberi apa-apa di sana.
- Statistik tambahan v1.5 terlalu kecil. Set Immortal penuh hanya memberi Kritis 8,6%, Elak 2,6%, Bonus Defense 2%. Tidak ada pengaruh nyata.
- Serang datar berlaku sama untuk semua kartu, jadi kartu murah dan kartu banyak pukulan jadi terlalu kuat.
- Kartu tier Mythic ke atas (Hantaman Meteor, Pemusnah Dunia) menentukan hasil lebih banyak daripada perlengkapan. Ini bukan bagian perubahan v1.6, tapi perlu diingat saat chapter 2 sampai 10 dibuat.

## Sistem baru
### Atribut (Poin Stat dan perlengkapan, maks Lv 10 dari Poin Stat)
| Atribut | Efek tiap poin |
|---|---|
| STR Kekuatan | Serangan Fisik +1, Bonus Blok +0,4 |
| INT Kecerdasan | Serangan Sihir +1, DEF Sihir +0,8% |
| VIT Vitalitas | HP maks +6, DEF Fisik +0,8% |
| AGI Kelincahan | Elak +0,5%, Pulih HP +0,1 per giliran |
| DEX Ketangkasan | Peluang Kritis +0,6%, Damage Kritis +1,5% |

HP dasar tetap 40 + 4 per level. Biaya Poin Stat tetap (1,1,1,2,2,2,3,3,3,4).

### Damage Fisik dan Sihir (pemain dan musuh)
- Kartu bertipe serang = Fisik. Kartu sihir, gelap, terang = Sihir. Teks kartu menampilkan "Fisik 7" atau "Sihir 11" sesuai Serangan milikmu.
- Fisik memakai Serangan Fisik dan dikurangi DEF Fisik target. Sihir memakai Serangan Sihir dan DEF Sihir.
- Musuh punya `pd` (DEF Fisik %) dan `md` (DEF Sihir %) di FOES. Angka negatif = lemah. Aksi musuh dengan `m:1` adalah serangan Sihir.
- Rencana musuh menampilkan damage akhir setelah DEF kamu, plus label Fisik atau Sihir. Chip DEF musuh tampil di bawah bar HP musuh (ketuk untuk penjelasan).
- Urutan hitung pukulan pemain: (kartu + Serangan + Kuat) x Lemah x Rapuh, lalu kritis, lalu DEF musuh dikurangi Tembus, minimal 1.
- Batas: DEF 60%, Elak 40%, Kritis 75%, Tembus 60%, Hisap Darah 25%.

| Musuh | DEF Fisik | DEF Sihir | Serangan |
|---|---|---|---|
| Kelelawar | -10 | 10 | Fisik |
| Tikus | 0 | 0 | Fisik |
| Goblin | 10 | -10 | Fisik |
| Jamur | -15 | 25 | Sihir |
| Penjaga (bos) | 20 | 0 | Fisik |
| Lendir | 25 | -20 | Sihir (2 dari 3) |
| Laba-laba | 10 | 10 | Fisik + racun |
| Kerangka | 25 | -25 | Fisik, satu serangan Sihir |
| Goblin Pemburu | 10 | -5 | Fisik |
| Golem (bos) | 35 | -15 | Fisik |

### Statistik baru
Tembus (% DEF musuh yang diabaikan) dan Hisap Darah (% damage yang menembus blok jadi HP). Dihapus: Bonus Damage dan Bonus Defense (digantikan Serangan dan DEF Fisik/Sihir).

### Perlengkapan
- Tiap item membawa satu atribut utama (2 slot per atribut: STR pedang dan sarung tangan, INT tongkat dan helm, VIT zirah dan sabuk, AGI sepatu dan celana, DEX busur dan cincin) ditambah 2 sampai 3 statistik langsung.
- Kurva tier (CFG di items.js) hasil kalibrasi simulator. Atribut x1,3 per tier, stat datar langsung x1,28, stat persen x1,29.
- Penguatan: +10% nilai dasar per level (Lv 5 = +50%). Semua nilai satu desimal, jadi tidak ada lagi dataran akibat pembulatan.
- Item bernama (drop stage) dikonversi ke statistik baru dengan kekuatan setara.

Total perlengkapan satu set penuh, penguatan +0:
| Tier | STR/INT/VIT/AGI/DEX tiap | HP | S.Fisik | S.Sihir | DEF Fis | DEF Sih | Blok | Kritis | D.Kritis | Elak | Tembus | Hisap |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Common | 2 | 4,4 | 1,4 | 0,6 | 2,1 | 1,5 | 0,4 | 1,8 | 3,6 | 0,6 | 1,5 | 0,3 |
| Basic | 2,6 | 5,6 | 1,9 | 0,8 | 2,7 | 2 | 0,6 | 2,4 | 4,6 | 0,8 | 2 | 0,4 |
| Rare | 3,4 | 7,3 | 2,3 | 1 | 3,5 | 2,5 | 0,6 | 3 | 6 | 1 | 2,5 | 0,5 |
| Epic | 4,4 | 9,2 | 3 | 1,3 | 4,5 | 3,2 | 0,8 | 3,8 | 7,7 | 1,3 | 3,2 | 0,6 |
| Legend | 5,8 | 11,8 | 3,7 | 1,6 | 5,8 | 4,2 | 1 | 5 | 9,9 | 1,7 | 4,2 | 0,8 |
| Mythic | 7,4 | 15,1 | 4,9 | 2,1 | 7,5 | 5,3 | 1,4 | 6,4 | 12,9 | 2,1 | 5,3 | 1,1 |
| Immortal | 9,6 | 19,4 | 6,1 | 2,6 | 9,7 | 7 | 1,8 | 8,4 | 16,6 | 2,8 | 7 | 1,4 |

Atribut diubah ke statistik lewat tabel efek di atas (misalnya 9,6 STR = +9,6 Serangan Fisik).

## Hasil kalibrasi
Stage terjauh yang dimenangkan (win >= 80%) oleh set penuh satu tier, dengan level karakter wajar:
- Lama, +0: Common 14, Basic 46, Rare 78, Epic 110, Legend 126. Lama, +5: Common 94.
- Baru, +0: Common 6, Basic 14, Rare 30, Epic 46, Legend 62. Baru, +5: 6, 22, 38, 62, 86.
- Target desain: +0 = 6, 16, 28, 42, 58. Tier Mythic dan Immortal mengikuti kurva yang sama, tapi hasil simulasi di sana didominasi kartu langka (lihat temuan di atas), jadi belum bisa dikalibrasi sampai musuh chapter 2 sampai 10 ada.
- Progres alami stage 1 sampai 10 (item drop asli): lama dan baru hampir sama sampai stage 8. Stage 9 turun dari menang 100% ke 90%, stage 10 (Golem) tetap butuh replay untuk naik level seperti sebelumnya.
- Power disarankan: rumus baru = HP efektif (setelah DEF) + 6 x Serangan terkuat (+ separuh yang lemah, dengan faktor kritis) + 4 x Blok. Nilainya mengikuti rumus lama di stage 1 sampai 10 (selisih paling besar 11 poin).

## Migrasi save
Poin Stat lama (hp, atk, blk) dikembalikan penuh (2 per level) dan bisa dibagi ulang gratis. Muncul pemberitahuan sekali di menu utama. Item di ransel tidak perlu diubah (stat dihitung dari templat).

## File yang berubah
- BARU: public/rpg.js (atribut, efek per poin, batas, DEF), public/assets/ui/{str,int,vit,agi,dex}.png, tools/sim/*.
- items.js ditulis ulang. data.js: pd, md, m pada FOES. game.js: stats, powerOf, battle (Fisik/Sihir, DEF, Tembus, Hisap Darah), layar Karakter, item detail, skor auto-pasang, label stage. style.css, sw.js (VER lh-v1.6 dan rpg.js di cache), extra.js (LOG), BACA-INI.txt.
- Raja Iblis: rumus damage memakai rata-rata Serangan Fisik dan Sihir (x0,75) sebagai pengganti bonus serang lama. Tidak terkena DEF musuh.

## Catatan untuk berikutnya
- Retexture equipment masih ditunda.
- Chapter 2 sampai 10: beri tiap musuh pd, md, dan m. Pasangan yang disarankan: satu sisi kuat (25 sampai 45), sisi lain lemah atau nol, supaya pemain mencampur Fisik dan Sihir.
- Setelah menambah musuh atau kartu baru, jalankan tools/sim (run_new.mjs dan natural.mjs).
