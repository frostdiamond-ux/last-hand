# Catatan v0.9t

## Lengan diam bergerak untuk semua karakter manusia
- Sprite yang lengannya dihapus dari PNG, lalu digambar `rig.js` (dua ruas dengan siku, mengikuti napas): `aurelian`, `dorian`, `seraphine`, `penjaga`. `mc_f` dan `mc_f2` kini memakai badan tanpa lengan (salinan `mc_f_h` dan `mc_f2_h`).
- `pendeta`: jubahnya lebar, jadi hanya kedua telapak bawah yang dihapus dan digambar rig (`hands:1`). Telapak yang memegang tongkat tetap di PNG.
- Tidak diubah: `mc_m` dan `lucien` (lengan tertutup jubah), `pengawal` (perisai dan tombak menyatu dengan lengan), musuh dan raja iblis.
- Konfigurasi per karakter ada di `CFG` (`rig.js`): `ia` = [bahu x, bahu y, tangan x, tangan y] dalam piksel sprite 800x1120, `iaR` untuk sisi kanan bila beda, `hk` skala telapak. Posisi bahu juga dipakai saat memegang senjata (`sh`, `ay`).
- Alat: `python3 tools/gen_idle_arms.py` (sumber asli di `tools/orig/`). Bagian lengan diisi warna latar di belakangnya, jadi tepi bisa terlihat kotak bila lengan rig tidak menutupinya.

## Pengaturan Grafis
- Menu Pengaturan punya baris Grafis: Otomatis, Rendah, Sedang, Tinggi. Disimpan di `cfg.gfx`. Modul baru `gfx.js`.
- Otomatis memilih dari `navigator.deviceMemory` dan `hardwareConcurrency`.
- Rendah: tanpa jaring WebGL (jubah, rambut, kaki), lengan idle diam dan diperbarui 5x per detik, partikel 35%, api maksimal 240 partikel (resolusi 1x), guncangan layar separuh, animasi CSS berulang dimatikan, bayangan sprite dimatikan.
- Sedang: jaring gerak 25 fps, resolusi maksimal 1,5x, partikel 65%, api maksimal 520.
- Tinggi: seperti sebelumnya.
- Pindah ke Rendah berlaku langsung. Pindah dari Rendah ke tingkat lain berlaku pada karakter yang dibuat berikutnya.
- Versi v0.9t (cache `lh-v0.9t`, `gfx.js` masuk daftar cache).

## Gerak jubah saat diam
- Semua karakter manusia sudah memakai jaring gerak jubah (`rig.js`), tapi goyangan diamnya hanya sekitar 2 piksel. Kini ada pengali `cs` per karakter di `CFG` (mc_m, lucien 2.4; malzereth, dorian, aurelian 2.2; rajaiblis, gurusihir, pendeta 2; pengawal 1.6; seraphine 1.5). Pengali ini memperbesar ayun jubah, ombak ujung jubah, dan ayun lengan saat diam.
- Otomatis di Grafis lebih longgar: Rendah hanya bila memori 2 GB atau kurang, atau 2 inti CPU. Rendah tidak memakai jaring gerak, jadi jubah diam.
