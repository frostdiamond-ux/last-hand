# Catatan v0.9r
- Teks petunjuk 'Ketuk stage 1...' sekarang tepat di atas panah. Penyebabnya, animasi `glow` menimpa `transform` sehingga posisi teks bergeser. Posisi teks sekarang memakai properti `translate` dan dijaga agar tidak keluar dari peta.
- Lengan karakter saat memegang senjata kini punya lengan atas, lengan bawah, dan sendi siku (IK dua ruas di `rig.js`). Siku selalu menekuk ke bawah dan keluar, dan lengan lurus bila targetnya jauh. Berlaku juga untuk dua tangan pemanah.
