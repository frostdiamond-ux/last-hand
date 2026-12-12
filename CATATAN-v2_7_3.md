# Last Hand v2.7.3

## Perbaikan dan fitur
- **Efek serang kartu baru**: 9 kartu senjata tanpa entri CFX (jatuh ke 'slash' = melee) kini punya efek sendiri: lanternfire, feather, leafslash, mirrorshot, runeslash (+ pakai efek yang ada). Kategori (melee/bow/magic) sudah sesuai.
- **Filter Ransel dan Kartu**: tombol urut (Rarity turun/naik, Skor, Level / Nama, Biaya), chip rarity, tipe kartu, Efek/Set/Bebas (Ransel), Upgrade dan Duplikat (Kartu). Urutan di Ransel tidak lagi mengutamakan item terpasang.
- **Dungeon Skill dan duplikat** (tools/sim/econ.mjs): bobot rarity level 1-3 dan DUPN disetel. Duplikat total ke Lv5: Common/Rare 7, Epic/Legend 5, Mythic/Immortal 4. Level 3, 3 run skill per hari, median hari untuk SATU kartu target: sebelumnya tidak mulus (Epic cepat, Immortal sangat lama); sekarang Common 26, Rare 29, Epic 26, Legend 30, Mythic 39, Immortal 68 (sebelumnya Common 51, Rare 38, Epic 19, Legend 30, Mythic 50, Immortal 195) (hasil tools/sim/econ.mjs, jalankan ulang untuk angka tepat).
- **Rune Peleburan**: 2 rune per Combine = rata-rata 3 hari dengan 1 run Batu&Rune Lv3 per hari. Bukan tembok; hambatan Combine adalah mengangkat dua kartu ke Lv5.
- **Perkuat**: biaya Lv0 ke 5 = 375 x (1+tier) emas dan 9 Batu Asah per item. Pemain santai dapat sekitar 3000+ emas/hari dari AFK di Wilayah 3-4, jadi emas dan Batu Asah tidak cepat habis (set 10 slot +5 sekitar 4 hari). Rumus tidak diubah.
- **Rekan**: Eira (Kritis +7, Tembus +5, Naluri Pemburu +15%, kartu Hujan Panah), Kael (DEF Fisik +6, Blok +4, Duri Baja 6, kartu Jerat Pemburu), Mira (Serangan Sihir +7, DEF Sihir +6, Napas Pertama +1, kartu Catatan Arkana). Kartu rekan ikut otomatis dan TIDAK memakai slot dek.
- **Ransel**: dibagi dua seksi, Terpasang dan Tas (seperti menu Dek); filter dan urutan berlaku untuk keduanya.
- **Efek baru**: eirarain, snare, runebook + ikon eira_hujan, kael_jerat, mira_catatan (tools/gen_v273.py).
- **Splash art**: cut-in karakter (pose merapal, menarik busur, melempar jerat, tools/gen_pose.py). Kartu Immortal (Takdir Patah, Cahaya Surgawi, Pemusnah Dunia) memakai pose dramatis tokoh utama sesuai pakaiannya: pedang bersilang, sayap dan halo, bola gelap (tools/gen_pose_mc.py). Gambar dipreload saat battle mulai. untuk kartu rekan dan cut-in ikon besar untuk kartu Immortal (cutIn di fx.js).
