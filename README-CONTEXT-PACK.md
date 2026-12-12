# Last Hand of the Demon King — AI Context Pack v2.7.6

Paket ini dibuat dari arsip `last-hand-v2_7_6.zip` yang diberikan pemilik project.

## Isi paket
- `CLAUDE.md` — instruksi kerja untuk Claude/AI coding assistant.
- `PROJECT-GUIDE.md` — ringkasan struktur, arsitektur tingkat tinggi, lore, dan batasan.
- `CHANGELOG.md` — indeks perubahan versi.
- `history/` — salinan seluruh file `CATATAN-*.md` dari arsip asli.
- `BACA-INI.txt` — petunjuk asli dari arsip project.
- `PROJECT-FILE-LIST.txt` — daftar file project dalam ZIP sumber.

## Cara menggunakan
1. Simpan/ekstrak paket ini.
2. Letakkan `CLAUDE.md`, `PROJECT-GUIDE.md`, `CHANGELOG.md`, dan folder `history/` di root repository GitHub bersama project.
3. Upload seluruh source project ke GitHub Private Repository. Jangan hanya mengupload Context Pack.
4. Di akun Claude baru, hubungkan repository yang sama atau buka repository melalui Claude Code.
5. Minta Claude membaca `CLAUDE.md`, `PROJECT-GUIDE.md`, `CHANGELOG.md`, lalu catatan versi yang relevan sebelum mengubah kode.
6. Sebelum mengerjakan, minta Claude memeriksa branch dan status Git agar tidak menimpa perubahan.

## Prompt awal untuk Claude
Baca `CLAUDE.md`, `PROJECT-GUIDE.md`, `CHANGELOG.md`, `BACA-INI.txt`, dan catatan versi terbaru yang relevan di `history/`. Setelah itu, periksa struktur dan source code repository aktual. Jangan mengubah file apa pun dulu. Laporkan pemahamanmu tentang arsitektur, fitur yang sudah ada, aturan rilis, potensi konflik dokumentasi, dan status project berdasarkan source code. Jika ada informasi yang bertentangan, tandai dan minta konfirmasi; jangan menebak.

## Keamanan
- Gunakan repository Private jika source belum siap dipublikasikan.
- Jangan commit `.env`, token, API key, password, file kredensial, atau data pribadi.
- Tambahkan `.gitignore` sebelum upload.
- Aktifkan 2FA pada akun GitHub.
- Context Pack ini tidak memuat source code lengkap atau seluruh aset; source lengkap tetap harus ada di repository.
