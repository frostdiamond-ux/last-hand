# Last Hand v0.2 - perubahan

Belum diuji oleh saya (sesuai permintaan). Kalau ada yang aneh, kabari bagian mana.
Berkas baru: `public/story2.js` (data cerita, quest, AFK, dan logika murni). Perubahan lain di `game.js` dan `style.css`. Save lama tetap terbaca (key lhdk02).

## Babak 2 (Gua Sunyi)
- Saat pertama menekan "Lanjutkan cerita" setelah prolog dan masa kecil, diputar adegan awal Gua Sunyi dengan pilihan besar pertama (persediaan pengungsi). Save lama juga akan memutarnya sekali.
- Cerita setelah stage (hanya saat pertama menang): Sarang Tikus (Kiriman Tanpa Nama pertama), Penjaga Gua Sunyi (lambang Aldervane, petunjuk ayah, pilihan simpan/buang), Golem Penjaga Gerbang (Lucien datang, 3 pilihan, benang Rahmat). Data di `POST` (story2.js).
- Pilihan memengaruhi Bayangan, hubungan Ayah/Ibu/Kakak, dan sedikit emas. Perubahan angka muncul sebagai toast.

## Bayangan dan hubungan keluarga
- Karakter > tab Catatan: tingkat Bayangan (Jinak, Berbisik, Menghasut, Mendominasi), komentar Bayangan, bar hubungan Ayah/Ibu/Kakak, dan Catatan Takdir (daftar pilihan besar).
- Bayangan kadang berbisik di layar hadiah stage dan di laporan AFK. Nada mengikuti tingkatnya.

## Hadiah AFK (maks 8 jam)
- Tombol "Hadiah AFK" di menu utama. Hadiah: emas, EXP, Batu Asah, kadang kartu. Naik tiap stage dibuka (`afkRate`).
- Klaim biasa atau Klaim x2 lewat iklan (iklan masih simulasi, fungsi `watchAd`). Minimal 1 menit.
- Tiap klaim ada teks kejadian di gua dan komentar Bayangan (data `EV` dan `BAY`).
- Kiriman Tanpa Nama: peluang 30% per klaim (butuh minimal 1 jam dan stage 2 sudah dibuka). Pengirim (Ibu, Ayah, atau Kakak) tersembunyi dan tersimpan di `S.kir` untuk dibuka di Babak 3.
- Waktu memakai jam HP dengan penjaga mundur. Versi server (bagian 11 dokumen desain) belum ada, jadi masih bisa dicurangi lewat ubah jam maju. Perlu Cloudflare Worker.
- Ransel penuh tidak jadi masalah karena hadiah AFK v0.2 tidak memberi item. Surat (mailbox) menyusul saat AFK memberi item.

## Quest
- Menu Quest aktif. Harian (reset ganti hari): menang 3 kali, klaim AFK, buka 1 peti, perkuat 1 item, plus bonus semua selesai. Utama: 9 quest berantai (stage, level, bintang, penguatan).
- Badge angka di ikon Quest = hadiah yang siap diklaim.
- Daftar quest ada di `DAILY` dan `MAINQ` (story2.js), mudah ditambah.

## Belum ada (sengaja)
- Labirin, daily sign in, team, pet, mount (roadmap 0.3 dan 0.4).
