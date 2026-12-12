# v09g

## Pengaturan
- Tombol "Tutup" di bawah dihapus. Tutup lewat tombol X atau ketuk di luar panel.
- Baris "Layar / Mode penuh" dihapus.

## Pesan "Untuk keluar dari layar penuh..."
- Itu pesan bawaan Chrome yang selalu muncul saat sebuah halaman masuk mode layar penuh. Game tidak bisa menyembunyikannya.
- Penyebabnya: game memanggil mode penuh otomatis saat ketukan pertama dan saat tombol Mulai/Lanjutkan ditekan. Pemanggilan itu sekarang dimatikan, jadi pesan tidak muncul lagi.
- Untuk layar penuh tanpa pesan: buka menu Chrome, pilih "Tambahkan ke layar utama", lalu buka game dari ikon itu. `manifest.webmanifest` sudah memakai `display: fullscreen`.

## Peti bintang (peta)
- Ikon bintang di label jumlah bintang (6, 12, 18, ...) ikut terkena gaya bingkai peti sehingga tampak berada dalam lingkaran. Sekarang polos, sejajar dengan angka, dan warnanya normal.
- Gaya bingkai hanya untuk gambar peti.

Versi di layar awal: v0.9g.
