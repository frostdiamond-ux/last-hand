Simulator keseimbangan (v1.6). Butuh Node 20+. Jalankan dari folder ini, misalnya: node natural.mjs
- sim.mjs      mesin pertarungan sederhana (tangan 5 kartu, energi 3, sisa energi jadi blok, DEF Fisik/Sihir, kritis, elak, Hisap Darah).
- build.mjs    membangun petarung dari set perlengkapan tier tertentu + Poin Stat.
- run_new.mjs  tangga tier: stage terjauh yang dimenangkan (win >= 80%) untuk set penuh tiap tier, penguatan +0 dan +5.
- run_old.mjs  sama, untuk model lama v1.5 (items_v15.mjs).
- natural.mjs  progres alami stage 1 sampai 10 dengan item drop asli, lama dibanding baru.
- tune5.mjs    contoh pemindaian kurva tier (CFG di public/items.js: TA, TF, TP).
Target tangga tier: penguatan +0 -> stage 6, 16, 28, 42, 58, 76, 95. Penguatan +5 -> 14, 28, 42, 58, 76, 95, 120 (tier Common sampai Immortal).
Setelah mengubah angka di items.js atau rpg.js, jalankan run_new.mjs dan natural.mjs lagi.
