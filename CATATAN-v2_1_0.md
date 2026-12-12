# v2.1.0: Chapter 2, Desa yang Terlupakan

**Isi**
- Wilayah 2: Desa Perbatasan, stage 11-16 (Jalan Perbatasan, Ladang Terbengkalai, Kebun Jerami, Pagar Desa, Lumbung Desa, Gerbang Desa/bos). Terbuka setelah Golem (stage 10) kalah.
- Peta multi-wilayah: `REGIONS` di data.js, tombol ‹ › di header peta, `RV` di game.js. Chest bintang dihitung per wilayah (`CHESTS2`, id `r2:N` di `S.claimed`).
- Cerita bab 6 naskah: adegan 1-3 jadi cerita sebelum stage Pagar Desa (pilihan A/B/C), adegan 4-5 setelah bos. Langkah baru `{when:[id,teks],yes,no}` (bersyarat dari Catatan Takdir) dan `{join:1}` (Eira bergabung).
- Eira: sprite, `S.eira` (hubungan, efek pilihan `eira:`), `S.eiraOn` (rekan aktif: +4% Kritis, +3 Tembus di `stats()`).
- 6 musuh, 6 item drop (items.js), 2 kartu senjata (tebas_rampas, bidik_celah), 4 latar, 3 misi utama (m10-m12). Misi bintang lama kini hanya menghitung Wilayah 1.
- Aset dibuat oleh `tools/gen_ch2.py` dan `tools/gen_ch2_items.py`.

**Keseimbangan** (`tools/sim/natural2.mjs`, pemain tanpa penguatan): stage 11-14 menang 99-100%, stage 15 84%, bos 71%.

**Diuji** (Chromium headless, `tools/` tidak berisi skripnya): save di stage 10, ke-6 stage dimainkan dengan Auto-battle; cerita, pilihan C, cabang karung dikembalikan, bos, Eira bergabung, 5 chest r2 diklaim, pindah wilayah, layar 568x360, tanpa error konsol dan tanpa 404.
**Belum diuji:** cabang karung direbut, pilihan A dan B secara terpisah, perangkat nyata.
