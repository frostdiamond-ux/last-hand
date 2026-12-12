# Catatan v0.9w

Perubahan sistem energi. Semua angka ada di `data.js` (`ENERGI`, `SISA_BLOK`, kartu) dan `items.js` (`en`, `lim`).

## 1. Energi datar 3
- Tiap giliran selalu `ENERGI` (3). Tidak naik per giliran dan tidak dari Poin Stat.
- Tambahan hanya dari cincin langka (nomor 6) dan kartu energi (nomor 3).

## 2. Sisa energi jadi blok
- Energi yang tidak terpakai tidak hangus. Tiap 1 energi sisa jadi `SISA_BLOK` (3) blok, diberikan sebelum musuh bergerak.
- Orb energi menampilkan hitungan "Sisa: +N blok" selama giliran perencanaan. Tutorial prolog ikut menjelaskan aturan ini.
- Blok dari energi sisa tidak kena bonus Ketahanan atau Kulit Baja.

## 3. Tiga kartu pemakai energi (Rare, masuk `REWARDS` dan gacha)
- **Badai Penuh** (biaya X, `xc`): memakai semua energi sisa, 8 damage per energi (`dx`). Naik 20% per level. Mainkan terakhir.
- **Pinjam Tenaga** (biaya 0, Sekali Pakai, `eg:2`, `nrg:-1`): +2 energi sekarang, -1 energi giliran depan. Di Lv5 utangnya hilang.
- **Fokus Penuh** (biaya 1, `nx`): kartu berikutnya di antrean gratis. Kartu X tidak ikut digratiskan.
- Antrean kini dihitung berurutan oleh `sim()` di `battle()`. Membatalkan kartu pemberi energi atau pemberi gratis otomatis mengeluarkan kartu di belakangnya yang tidak terbayar.

## 4. Upgrade Lv5 menurunkan biaya
- Kartu berbiaya 2 atau 3 turun 1 energi di Lv5 (`cdat`). Tidak berlaku untuk kartu X, kartu senjata, dan kartu bertanda `nc`.
- Detail kartu menampilkan "Lv 5: biaya turun 1 energi" dan pratinjau "biaya 2 → 1".
- Pratinjau level yang tidak mengubah apa pun kini tertulis "tanpa perubahan".

## 5. Pencilan Takdir Patah
- Biaya 1 jadi 2 (75 damage per energi jadi 37,5). Diberi `nc:1` supaya biayanya tidak turun di Lv5 dan pencilan tidak kembali.

## 6. Cincin +1 energi dengan harga
- Cincin Legend, Mythic, Immortal memberi +1 energi, tapi membatasi kartu per giliran: Legend 3, Mythic 4, Immortal 5.
- Didapat dari gacha, toko (tier 4), atau tempa. Skor item +30 supaya tidak dianggap sampah.
- Teks di baris item, detail ransel, dan daftar tempa.
- Simulasi 10 kartu acak, 30.000 dek: +1 energi menaikkan nilai kartu per giliran sekitar 19% bila pemain memilih kartu bernilai per energi tertinggi. Batas 3 hanya menurunkan sekitar 0,6% dari itu, batas 2 menurunkan sekitar 8%. Jadi batas 3 untuk Legend adalah harga yang terasa tapi tidak membunuh item. Batas lebih longgar untuk tier lebih tinggi.

## Tampilan
- Lencana biaya kartu: hijau bila biaya lebih rendah dari dasar (upgrade Lv5 atau digratiskan Fokus Penuh), merah bila lebih tinggi. Kartu X menampilkan "X".
- Orb energi: hijau bila maksimum di atas 3 (cincin) atau energi melebihi maksimum (Pinjam Tenaga), merah bila di bawah 3 (utang).

## Teknis
- Versi v0.9w, cache `lh-v0.9w`.
- Diuji di Chromium headless: urutan Fokus Penuh, batal dan pasang ulang, batas 3 kartu cincin, Pinjam Tenaga lalu Badai Penuh (6 energi, 53 damage), utang giliran depan (orb merah tanpa cincin), blok dari energi sisa, tampilan kartu, ransel, tempa, dan prolog. Tanpa error JS.
