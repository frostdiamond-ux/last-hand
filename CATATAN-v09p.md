# v0.9p

Proyek: Last Hand of the Demon King (game RPG kartu, HTML/JS murni, PWA, bahasa Indonesia). Pemilik: Rofiq. Kode di folder `public/`. Hosting Firebase (`firebase.json`, site `gameku-60ff9-90272`).

## Yang berubah
- Layar pembuka Fiq Studio disamakan dengan Casino Card. Berkas SVG logo (`public/assets/brand/fiq-studio.svg`) sudah identik dengan Casino Card, yang berbeda hanya tampilannya.
- `boot()` di `public/game.js`: markup baru `.splash > .sp-logo > img + b.sp-name + i.sp-line`. Tampil 2,4 detik atau ketuk untuk lewat, lalu memudar (kelas `leave`, 420 ms) ke `loading()`.
- `public/style.css` (setelah aturan `.logo`): kelas `.splash`, `.sp-logo`, `.sp-name`, `.sp-line` dan animasi `spIn`, `spGlow`, `spName`, `spLine`, `spOut`. Latar `radial-gradient(circle at 50% 45%, #2a0a20, #080206 70%)`. Nama studio memakai font Gloock (bawaan proyek), emas `#ffd76a`.
- Versi naik ke v0.9p: `VER` di `public/game.js` dan `public/sw.js`, plus catatan di `LOG` (`public/extra.js`).
- Sudah dicoba di Chromium: splash tampil, lalu pindah ke layar Memuat, tanpa galat.

## Cara pasang
`firebase deploy --only hosting` dari folder proyek (cache lama dibuang karena `VER` di `sw.js` naik).

## Cara melanjutkan di akun Claude lain
Unggah ZIP proyek terbaru, lalu kirim: "Ini proyek Last Hand. Baca CATATAN-v09p.md dulu (dan catatan CATATAN-v09*.md sebelumnya bila perlu). Setelah itu kerjakan: (permintaanmu)". File .md saja tidak cukup, kodenya ada di ZIP.
