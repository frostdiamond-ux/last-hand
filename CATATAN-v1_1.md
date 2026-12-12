# v1.1 — Saran UI (poin 4)

## Yang ditambahkan
- **Tumpukan bisa diketuk.** Chip Tarik, Buang, dan Habis di battle kini tombol. Ketuk untuk membuka daftar isi (dikelompokkan per kartu, x jumlah). Urutan tarik tidak ditampilkan.
- **Tooltip kata kunci.** Tahan ~0,4 detik pada kata kunci di deskripsi kartu (Racun, Bakar, Lemah, Rapuh, Kuat, Regen, Bertahan, Balas, Tarik, Blok, Energi) atau lencana SEKALI (Sekali Pakai). Tahan di bagian lain kartu menampilkan semua kata kunci kartu itu. Ketukan biasa tidak berubah. Berlaku di battle, daftar tumpukan, koleksi, dan combine. Satu toast petunjuk muncul sekali.
- **Preview damage.** Tiap kartu serang di antrean menampilkan damage akhir (hijau = naik karena Kuat/Rapuh, merah = turun karena Lemah). Kartu Kuat atau Rapuh yang antre lebih depan ikut dihitung. Di samping antrean ada total damage (sebelum blok musuh).
- **Auto-battle** (tanpa tombol 2x, sesuai permintaan). Tombol Auto di tengah layar battle. Pengaturan tersimpan di perangkat. Mati sendiri bila kalah. Tidak ada di Prolog.
  - Tiap giliran mencari urutan kartu terbaik dari tangan: menang giliran ini, bertahan hidup, damage, lalu buff dan status. Memakai ultimate Raja Iblis saat penuh. Kartu pilihan moral (Kutukan, Doa Pemulihan, field `sh`) tidak pernah dimainkan otomatis.
  - Selama Auto nyala, ketukan pada kartu dan Akhiri giliran diabaikan (muncul toast). Matikan Auto untuk main sendiri.
- **Layar hasil.** Baris tombol: Gandakan (ikon iklan, bingkai emas `ready` bila jatah ada) dan Lanjut, berdampingan.
- **Label iklan jujur.** Semua tombol iklan menampilkan hadiah dan sisa jatah: Gandakan (+emas, +EXP, sisa/5 hari ini), Diamond gratis (+10 diamond, sisa/3 hari ini), Paket Pemula (progres, tanpa batas harian), Acak ulang kartu (1x per pilihan), Klaim x2 AFK (tanpa batas harian).

## Teknis
- game.js: `adLbl`, `KW`/`kw()` dan pendengar tekan-lama (modul), `pileView`, `qPrev`, `autoEval`/`autoBest`/`autoTurn`/`autoKick` di dalam `battle()`. `cardBtn` memakai `kw()`.
- style.css: blok "v1.1" di akhir. `.rowi.ready` diperluas jadi `.rowi.ready,.adb.ready`.
- cfg (lhset): `auto`, `kwHint`.
- Versi v1.1, cache `lh-v1.1`. Log Update ditambah.
