# Catatan v2.7.4

## Splash kartu Immortal
- Lambang kartu raksasa di belakang tokoh dihapus (`cutIn` di fx.js). Tersisa pose tokoh utama, sinar, dan pita nama kartu.

## Rambut MC cewek (setelah diasingkan: mc_f2, mc_f2_h)
- `tools/gen_hair_f2.py` (idempoten, sumber asli disimpan di tools/orig/*_prehair.png): pita coklat lama dan blok persegi di sisi wajah dihapus, rambut diberi gradasi dan kilau, bayangan lembut dekat wajah.
- Rambut belakang kiri kini setebal dan sepanjang kanan (massa kanan dicerminkan, blok krem sisa jubah diganti). Celah kecil ditutup.
- Pose splash Immortal dibuat ulang: `python3 tools/gen_pose_mc.py mc_f2` (argumen nama membatasi hanya satu pakaian).
- Versi bangsawan (mc_f, mc_f_h) tidak diubah.

## Kesulitan (data.js, blok akhir)
- Pengali HP musuh per wilayah 1.06 / 1.08 / 1.10 / 1.12, damage 1.05 / 1.06 / 1.08 / 1.10 (blok musuh ikut naik 80% dari persentase damage). Stage 1-4 sedikit lebih tinggi (1.12-1.15), stage lonjakan (9, 18, 19) dan bos diatur lewat tabel `OVR`. Power disarankan (rec) +10%.
- Hasil tools/sim/tune274.mjs (pemain progres alami): stage biasa menang 80-100% dengan sisa HP 12-35% (sebelumnya sisa 35-70%), bos Wilayah 2-4 menang 38-43% (sebelumnya 68-78%). Pemain sungguhan lebih kuat dari simulator (Resonansi, rekan, penguatan), jadi bos di sim sengaja dibuat di bawah 50%.
- Syarat bintang: batas damage diterima x0.92, syarat sisa HP +3 poin (maks 85).

## Ekonomi
- Emas stage x0.8 (bos x0.88), EXP x0.9, diamond stage x0.85, emas chest bintang x0.85, diamond chest x0.9.
- Hadiah AFK: emas x0.6, EXP x0.85, Batu Asah x0.8, peluang kartu per jam 12% -> 8%.
- Dungeon: emas 110/220/400, EXP 32/70/125, Batu Asah 2/4/6, diamond 8/14/24 (sebelumnya 150/300/550, 40/90/160, 3/5/8, 10/18/30).
- Toko dan Tempa x1.25, upgrade kartu skill 90/170/290/460 emas (sebelumnya 60/120/200/320), jual item 10 -> 8 per satuan.
- Tidak disentuh: hadiah iklan, tiket, Gacha, kartu rekan.

## Power di profil
- `powerParts()` di game.js memecah Power jadi daya tahan (HP dan DEF), serangan, dan blok; `powerOf()` memakai hasil yang sama (angka tidak berubah).
- Kartu Power di profil Karakter (di bawah bar EXP): angka berwarna (Siap / Hampir / Kurang terhadap Power yang disarankan stage berikutnya), bar tiga warna, garis putih = Power yang disarankan. Ketuk kartu untuk rincian komposisi dan 5 stage berikutnya. Gaya: `.pwr` dan `.pd*` di style.css. Dites headless Chromium (900x412).
