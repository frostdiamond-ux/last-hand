# Catatan v2.6.0

- **Tiket**: ikon baru `ui/tiket.png` menggantikan emoji di toko, dungeon, dan layar hadiah.
- **Kartu ringkas**: deskripsi kartu = chip ikon+angka (`chips()` di game.js, CSS `.cdc`). Tahan kartu = nama + teks lengkap + arti istilah. Layar detail dan pilih kartu menampilkan teks lengkap di bawah kartu. Badge Lv dipindah agar tidak menutupi chip. Nama kartu otomatis mengecil bila panjang.
- **Rencana Musuh**: kartu 3 baris (angka+tipe, nama serangan, status) dan dipecah jadi pil terpisah (angka+tipe, nama serangan, status) di pojok kanan atas, tidak menimpa sprite maupun tengah layar.
- **Dungeon**: teks penjelas tab Kartu dan Batu & Rune dihapus (termasuk baris "Sisa N masuk gratis"). Daftar peluang rarity tetap ada.
- **Combine**: 6 ikon baru (`tools/gen_v26.py`) dan 6 efek baru di fx.js (poisonrain, emberstorm, armorcurse, perfectfocus, steelsmash, bastion).
- **Rarity kartu**: 6 tingkat (`CRAR`, `CMAP` di data.js). Basic digabung ke Common. Hasil Combine = Legend. Peluang Dungeon Kartu disusun ulang ke 6 tingkat. Rarity perlengkapan tetap 7 tingkat (`RAR` di items.js). Save lama aman: rarity tidak disimpan di save.
