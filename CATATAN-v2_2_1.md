# v2.2.1

- Peta Wilayah 2: `bg_map2.png` baru (1600x500, dipasang background-size 100% 100% lewat `.map.rg1` supaya landmark sejajar node), `bg_padang.png` sebagai latar layar peta (data.js `bd:'padang'`). Generator: `tools/gen_map2v3.py`.
- Layar pilihan: properti langkah `who`, `side`, `obj`, `ico` (story2.js); renderer `chObj` di cine.js; gaya `.chobjs`, `.cbi` di style.css.
- Bug: balon emote/mantra (`body>.bub,.mtr`) dibersihkan di `show()`; `fire.js` crash saat ramp `undefined` (efek bakar) sudah dikunci ke 'fire'.
- Dites (Chromium headless, 844x390): stage 11-20 dimainkan auto-battle tanpa error konsol; layar pilihan lambang, Lucien, karung, Eira dicek lewat screenshot.
- Belum dites: perangkat HP asli, ukuran layar lain, save dari versi lebih lama dari v2.1.
