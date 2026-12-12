# Catatan v0.9s
- Lengan MC cowok (sprite `mc_m2`) tidak lagi digambar di PNG, melainkan oleh `rig.js` (`idleArms`/`itick`) sebagai lengan dua ruas dengan siku, bergerak halus mengikuti napas. Saat memegang senjata, sisi yang memegang disembunyikan dan lengan senjata mengambil alih.
- Gerak dimatikan bila pengguna memilih `prefers-reduced-motion`; lengan tetap tergambar.
- Arah tekukan siku diperbaiki: ke luar untuk lengan menggantung, ke bawah untuk lengan menjangkau.
- Sprite cewek (`mc_f2`) belum memakai lengan idle bergerak, karena lengan bajunya lebar dan masih menyatu dengan PNG.
