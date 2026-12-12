# Catatan v0.9u

## Sistem status (battle)
- Pemain dan musuh punya `.s` (objek status). Enam status: Racun, Bakar, Lemah, Rapuh, Kuat, Regen. Definisi dan teks tooltip ada di `STX` (`data.js`).
- Waktu jalan:
  - Racun dan Bakar milik musuh: setelah kartu pemain selesai, sebelum musuh bergerak (`tickFoe`). Menembus blok. Racun = damage sebesar stack lalu turun 1. Bakar = 3 damage tetap, angkanya sisa giliran.
  - Racun, Bakar, dan Regen milik pemain: setelah musuh bergerak, sebelum giliran baru (`tickMe`).
  - Lemah dan Rapuh turun 1 di akhir giliran pemiliknya. Pemain: setelah kartu dimainkan. Musuh: setelah musuh bergerak. Jadi "2 giliran" benar-benar 2 giliran.
- Damage kartu pemain = (damage + Kuat) x 0,75 bila pemain Lemah x 1,5 bila musuh Rapuh (`pdmg`). Serangan musuh dihitung serupa (`eDmg`). Rencana musuh menampilkan angka akhir.
- Ultimate Raja Iblis tidak terpengaruh Lemah, Kuat, atau Rapuh. Racun dan Bakar menembus blok.
- Ikon status (SVG kecil) di bawah bar HP. Ketuk untuk penjelasan. Musuh yang memberi status menampilkan ikon di pil "Rencana musuh".
- Musuh: Laba-laba (aksi ke-2 memberi Racun 3), Lendir (aksi ke-1 memberi Lemah 2), Jamur (aksi ke-2 memberi Racun 2), Golem (aksi Bertahan memberi Kuat +2). Status selalu diberikan, tidak bergantung blok.

## Kartu baru (11)
- Racun/Bakar/debuff: Panah Beracun, Kabut Racun, Wabah (Epic, gandakan Racun musuh), Percikan Api, Lemahkan, Tembus Zirah.
- Kuasa (`t:'kuasa'`, Sekali Pakai): Amarah (Kuat +2), Kulit Baja (kartu bertahan +3 blok), Duri Besi (balas 3 damage tiap musuh menyerang), Napas Tenang (Regen 3), Persiapan (0 energi, energi +1 giliran depan).
- Kartu kuasa keluar dari dek sampai battle selesai, masuk hitungan "Habis". Bingkai ganda oranye dan lencana SEKALI.
- Medan baru kartu: `st` (status ke musuh), `ms` (status ke diri), `dbl`, `pw`/`pv`, `nrg`. Upgrade level: Racun +1, Kuat/Regen +1, `pv` +1 per level.
- Semua masuk `REWARDS` (hadiah stage) dan gacha lewat `r`. Belum ada gambar baru: kartu meminjam ikon lama lewat `ic`.

## Teknis
- Versi v0.9u, cache `lh-v0.9u`.
- Diuji di Chromium headless: battle Laba-laba dan Golem (Racun, Bakar, Rapuh, Lemah musuh, Kuat musuh, Kulit Baja, Duri, Habis) dan battle prolog. Tanpa error JS.
- Belum diuji langsung: Lemah ke pemain (Lendir), Regen, Persiapan, Jamur.
