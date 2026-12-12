# v1.2 — Ekonomi Dungeon dan latar duel Malzereth

## Dungeon
- 3 masuk gratis per hari, dipakai bersama semua tab (Emas, EXP, Batu Asah, Diamond). Reset tiap hari (today()).
- Urutan pembayaran: gratis harian, lalu tiket, lalu iklan "Masuk tambahan" (maks 3 per hari, slot `dgx`).
- Tiket tidak lagi dari AFK dan kemenangan stage. Masih dari peti bintang, gacha, dan toko (diamond). Tiket lama pemain tetap bisa dipakai.
- Batu Asah per lantai: 3/5/8 (sebelumnya 3/6/10). Emas, EXP, Diamond tidak berubah. Diamond tetap 3x per minggu.
- Maksimum per hari tanpa tiket: 3 gratis + 3 iklan = 6 masuk. Batu Asah maks 24 gratis, 48 dengan iklan.
- UI: pil "Gratis n/3", lencana angka di tile Dungeon, tombol iklan memakai adGate dan adLbl (hadiah + sisa jatah). Skip bintang-3 memakai jatah yang sama, tidak tersedia lewat iklan.
- Kalah tetap memakai jatah (perilaku lama).

## Latar duel prolog
- Latar baru `bg_puncak.png` (tools/gen_bg_prolog.py puncak). Prolog pindah dari aula takhta ke puncak gunung; teks narasi ikut disesuaikan.
- bg_hall.png tidak dipakai lagi (file masih ada).

## Teknis
- game.js: dg() (+dgf), dgFree, dgSrc, dgBadge, dgEnter, dungeon(), dgFight(). Versi v1.2, cache lh-v1.2.
