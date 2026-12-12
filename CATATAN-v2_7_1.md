# Catatan v2.7.1

## Karakter
- Tab Stat: chip efek (Serangan Pembuka, Perisai Tetap, dll) dan chip set dihapus. Rinciannya tetap ada di tab Efek.
- Kelengkapan set (sebelumnya teks `4/6`) kini bar 6 kotak (`setBar` di game.js, gaya `.sbar` di style.css). Kotak ke 2, 4, 6 lebih tinggi sebagai penanda bonus. Dipakai di detail item dan tab Efek. Baris bonus memakai lencana angka (2, 4, 6) hijau bila aktif, tanpa kata "potong".

## Bos Penjaga Hutan (stage 30, Altar Kabut)
- `rimba.png` kini 800x1120 tanpa lengan dan tanpa tombak. Lengan digambar rig.js (cfg `rimba`, idle + ia/iaR), seperti Penjaga Gua Sunyi.
- Tombak cabang jadi prop `props/rspear.png` (140x970), digenggam tangan kiri layar (sisi yang menghadap pemain). Saat menyerang, `act.js` memasang `rspear` dengan lengan IK dua ruas (holdProp), jadi tombak dan lengan bergerak bersama saat menusuk. Tombak diam di tangan saat idle, juga di layar cerita.
- `rimba` masuk daftar HUM (sprite.js), EPROP dan `wp:'rspear'` (game.js), GRIP `rspear` (rig.js), `.wp.rspear` (style.css), aset `rspear` di preload.
- Generator: `python3 tools/gen_ch3.py rimba` (rimba_bare dan rimba_spear).

## Dites (Chromium headless, 844x390)
- Layar Karakter: tab Stat, Efek (bar set), detail item.
- Battle stage 30: idle, serangan Tusukan Cabang (maju, tusuk, mundur), tanpa error konsol.
- Peta Wilayah 3 (kartu stage 10) dan dialog layar cerita stage 30.
