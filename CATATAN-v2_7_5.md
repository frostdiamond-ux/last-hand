# Catatan v2.7.5

## Power
- Kartu Power (angka, bar komposisi, penanda saran stage) dipindah dari layar Karakter ke profil menu utama, menyatu di dalam kartu profil (satu kotak, baris Power di bawah baris profil dengan garis pemisah). Ketuk = rincian Power. Fungsi: `pwData`, `pwBlock`, `pwOpen` di game.js.

## Urutan dek dan equipment
- Dek Skill Biasa memakai urutan pasang (`S.deck`), tidak ikut sortir/filter Rarity. Koleksi tetap mengikuti sortir.
- Ransel: bagian Terpasang selalu urut slot, tidak ikut sortir/filter. Hanya Tas yang disortir.

## Takdir Patah
- tools/gen_pose_mc.py: pedang digambar besar (bilah lebar, pelindung emas) bersilang di atas kepala, kanvas diberi ruang ekstra lalu diperkecil ke 800x1120 supaya tidak terpotong. Dibuat ulang untuk 4 pakaian: `python3 tools/gen_pose_mc.py --pose=takdir`.

## Splash Immortal MC cowok
- fx.js `maleImm`: latar berwarna, sinar berputar, tokoh masuk lalu bernapas bercahaya. Takdir: kilat, dua sayatan, serpihan emas. Surga: halo, kilau tangan, bulu jatuh. Akhir: pusaran, orb menyerap energi, cincin kejut. Durasi 1900 ms (900 ms di grafis Rendah). MC cewek masih memakai animasi lama.

## Jerat Pemburu Kael
- Efek `snare`: panah (sama dengan panah MC) dengan dua lingkaran tali di batangnya, lalu cincin menjerat musuh seperti sebelumnya.

## Tes (headless Chromium)
- Sortir dek/ransel 3x dan filter rarity: urutan terpasang tidak berubah. Menu menampilkan Power. Frame takdir, surga, akhir, dan snare dicek tanpa error konsol.
