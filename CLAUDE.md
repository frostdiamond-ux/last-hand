# CLAUDE.md — Last Hand of the Demon King

## Tujuan dokumen
Dokumen ini adalah instruksi kerja untuk AI coding assistant. Baca dokumen ini dan `PROJECT-GUIDE.md` sebelum mengubah kode. Periksa source code aktual sebelum mengambil keputusan teknis; dokumentasi dapat tertinggal dari implementasi.

## Aturan wajib
1. Pertahankan struktur, gaya, arsitektur, dan pola kode yang sudah ada. Jangan melakukan refactor besar atau mengganti teknologi tanpa diminta.
2. Jangan menghapus, mengganti nama, atau memindahkan file/fungsi/fitur yang sudah ada tanpa alasan kuat dan persetujuan pengguna.
3. Jangan mengubah konten cerita, dialog, nama karakter, lore, balancing, ekonomi, atau mekanik di luar ruang lingkup permintaan.
4. Jangan menambahkan karakter atau entitas cerita baru tanpa permintaan. Dalam lore, Solenne tetap satu-satunya dewa/antagonis ilahi; jangan menciptakan sosok lain di balik Solenne.
5. Demon King dan MC adalah dua orang berbeda. MC adalah karakter pemain dengan pilihan laki-laki/perempuan. Ayah MC adalah raja yang sama sepanjang cerita. Lucien adalah kakak perempuan; jangan mengembalikannya menjadi adik perempuan.
6. Gunakan bahasa Indonesia yang natural dan tidak kaku untuk teks UI/narasi/dialog jika diminta mengedit teks.
7. Pertahankan kompatibilitas save lama. Jika mengubah struktur data/save, telusuri fungsi normalisasi/migrasi dan buat migrasi yang aman.
8. Jangan menambahkan dependency, framework, layanan berbayar, atau aset berlisensi/hak cipta tanpa persetujuan. Prioritaskan aset orisinal project.
9. Jangan pernah menaruh API key, token, password, credential, atau file rahasia ke repository. Periksa `.gitignore` sebelum commit.
10. Jangan mengklaim fitur sudah selesai/teruji jika belum menjalankan pengujian yang relevan.

## Alur kerja setiap tugas
1. Baca `PROJECT-GUIDE.md`, `CHANGELOG.md`, dan catatan versi terkait di `history/`.
2. Periksa branch, status Git, dan file aktual yang akan diubah. Jangan menimpa perubahan pengguna yang belum di-commit.
3. Telusuri pemanggil dan dependensi fungsi sebelum mengubahnya.
4. Buat perubahan sekecil mungkin dan konsisten dengan pola kode yang ada.
5. Jalankan pemeriksaan yang relevan. Project sebelumnya mencatat pengujian headless Chromium untuk beberapa rilis; jangan menganggap lingkungan atau skrip pengujian masih tersedia sebelum memeriksanya.
6. Laporkan file yang diubah, alasan, perilaku yang berubah, pengujian yang benar-benar dijalankan, hasilnya, dan risiko/pekerjaan tersisa.
7. Jangan membuat versi rilis baru atau memperbarui nomor versi/log kecuali pengguna meminta rilis atau perubahan memang dinyatakan siap dirilis.

## Prosedur rilis yang tercatat dalam BACA-INI.txt
Jika pengguna meminta rilis:
- Tambahkan entri versi baru di paling atas konstanta `LOG` pada `public/extra.js`.
- Naikkan konstanta `VER` di `public/game.js` dan `public/sw.js` (contoh format yang tercatat: `lh-v1.3`; periksa format aktual sebelum mengubah).
- Buat `CATATAN-vX_Y_Z.md` mengikuti pola catatan versi.
- Tambahkan satu baris versi di bagian "Isi rilis ini" pada `BACA-INI.txt`.
- Verifikasi bahwa semua file dan versi konsisten.

## Cara menjalankan (berdasarkan BACA-INI.txt)
- Hosting Firebase: folder `public` adalah direktori publik sesuai `firebase.json`.
- Lokal: `cd public && python3 -m http.server 8000`, lalu buka `http://localhost:8000`.
- Periksa konfigurasi dan cara menjalankan aktual sebelum mengasumsikan perintah masih berlaku.

## Format jawaban setelah coding
Gunakan ringkasan singkat:
- **Perubahan:** ...
- **File:** ...
- **Pengujian:** ...
- **Catatan:** ... (jika ada)

Jika belum bisa menguji, tulis secara eksplisit bahwa pengujian belum dijalankan.
