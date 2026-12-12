# Catatan v0.9v

## Hadiah kartu: pilih 1 dari 3
- Menang stage pertama kali selalu memberi pilihan kartu. Ulang stage: 25% peluang, seperti sebelumnya. Kartu tidak lagi diberikan acak.
- Tiga pilihan diambil dari `REWARDS`, mengutamakan kartu yang belum dimiliki. Kartu yang sudah dimiliki ditandai "Sudah punya, +N emas".
- Pilihan disimpan di `S.pendCard`. Bila game ditutup sebelum memilih, layar pilihan muncul lagi saat kembali ke menu. Tombol Lanjut terkunci sampai kartu dipilih.
- Acak ulang pilihan lewat iklan, maksimal 1 kali per hadiah.

## Gandakan hadiah
- Layar hasil battle punya tombol "Gandakan emas dan EXP" (iklan), jatah 5 per hari. Diamond, Batu Asah, dan kartu tidak ikut digandakan.

## adGate
- `adGate(slot, cap, onReward)` di `game.js`: satu pintu untuk iklan hadiah. Jatah harian per slot disimpan di `S.adSl = {d, c:{slot:n}}`. `cap = null` berarti tanpa batas harian.
- `watchAd(done, fail)`: `fail` dipanggil bila iklan gagal dimuat. Hadiah hanya diberikan lewat `onReward`, jadi iklan gagal berarti tanpa hadiah ("Iklan belum tersedia").
- Iklan yang sudah ada (Paket Pemula, Diamond x10, AFK x2) belum dipindah ke `adGate`.
- Isi `watchAd` masih iklan percobaan 5 detik. Ganti dengan SDK asli nanti.

## Teknis
- Versi v0.9v, cache `lh-v0.9v`.
- Diuji di Chromium headless: menang stage, pilihan kartu muncul, acak ulang, pilih kartu, gandakan (emas bertambah, jatah tercatat), kembali ke peta. Tanpa error JS.
