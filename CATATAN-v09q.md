# Catatan v0.9q

## Cerita
- Setelah Divine Judgement mengenai Malzereth, cerita langsung ke adegan cahaya putih menghantam dadanya. Dialog sesudahnya disesuaikan.
- Adegan di gereja (Aula Doa) memakai latar baru `bg_gereja.png`, tidak lagi sama dengan latar istana.
- Pengasingan ditulis ulang. Raja Dorian tidak menyebut nama tempat. Alasannya ia takut rakyat tahu pewarisnya lemah. Jubah berlambang dilepas pengawal (langkah `{exile:1}`), lalu MC memakai pakaian santai.
- Sprite baru tanpa jubah: `mc_m2`, `mc_f2`, `mc_f2_h` (dibuat dengan `tools/gen_casual.py`). Badan MC cowok digambar ulang dengan proporsi baru: rompi, ikat pinggang, celana, sepatu kulit. Flag save: `S.exiled`. Save lama yang sudah lewat prolog otomatis dianggap sudah diasingkan.

## Stage 10 dan Raja Iblis
- Hotbar Raja Iblis terkunci sampai stage 10 (`S.kingOn`). Save lama yang sudah melewati stage 10 otomatis terbuka.
- Stage 10 (pertama kali): golem tidak bisa mati lebih dulu. HP MC tidak pernah turun di bawah 10 (HP 11 kena serangan besar menjadi 10, termasuk damage dari kartu). Saat HP mencapai 10: banner RAJA IBLIS, hotbar menyala, ultimate otomatis, dan golem musnah berapa pun HP-nya. Setelah itu cerita `AWAKEN` menjelaskan mekanik. Serangan golem naik tiap giliran setelah giliran ke-3 supaya pertarungan tidak buntu.
- Bintang stage 10 diubah menjadi giliran 14 dan damage diterima 160, karena bintang HP tidak mungkin dicapai di sini.

## Keseimbangan dan ekonomi
- HP musuh naik 12% (stage 1) sampai 48% (stage 10). Damage musuh naik 8% sampai 35%.
- Ada Power disarankan per stage (`st.rec`). Peta menampilkan "Power X / disarankan Y" dengan warna hijau, kuning, atau merah. Power = HP + 5 Serang + 4 Blok.
- Hadiah emas stage ×0.7 dan EXP ×0.85. Kebutuhan EXP naik menjadi 36+26 per level. Harga toko ×1.5. Biaya tempa ×1.4. Evolusi 450. Emas pengganti kartu kembar ×0.7. Emas chest ×0.8. Hadiah AFK dikurangi.

Versi: v0.9q (cache `lh-v0.9q`).
