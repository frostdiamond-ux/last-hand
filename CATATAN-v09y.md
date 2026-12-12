# v0.9y — Stage 10: Golem bisa mati, Raja Iblis muncul lewat cut scene

## Yang berubah
- Golem Penjaga Gerbang dilawan normal. Tidak ada lagi batas HP MC sisa 10 dan Golem tidak lagi kebal. Golem bisa mati, MC bisa kalah.
- Kalah di Golem: layar "Kau mundur ke gua", tidak ada cut scene, mekanik Raja Iblis belum terbuka. Ulangi sampai menang.
- Menang (hanya saat pertama kali, selama Raja Iblis belum terbuka): HP Golem tinggal 1 lalu cut scene diputar.
  1. MC melancarkan serangan terakhir, ditangkis Golem.
  2. Golem membalas tiga hantaman sampai HP MC tinggal 1 (damage cut scene tidak dihitung ke syarat bintang "Terima damage").
  3. MC ambruk tak sadarkan diri, Golem mengangkat tinjunya.
  4. Pelindung ungu Raja Iblis muncul dan memental-kan Golem.
  5. Raja Iblis bangkit dan menyerang (animasi ultimate), Golem musnah.
- Setelah itu dialog AWAKEN (teks diubah: MC siuman, Raja Iblis menjelaskan ia menahan pukulan lalu menghabisi Golem), lalu layar hadiah.
- Peningkatan damage Golem per giliran (khusus mode lama) dihapus.

## Teknis
- game.js: `awakenGo` diganti `awakenCut`; `finish('win')` memutar `awakenCut` dulu bila `o.awaken` (stage 10 pertama). Flag `B.cut` menahan kelas `dead` pada Golem selama cut scene. Parameter `floor` dihapus.
- Prolog (Divine Judgement) tidak berubah.
- style.css: `.awcap` (teks keterangan), `.awaura` (pelindung).
- Versi v0.9y, cache `lh-v0.9y`. Log Update ditambah.
- Diuji di Chromium headless: cut scene jalan sampai dialog AWAKEN, jalur kalah tanpa cut scene, tanpa error JS.

## Tambahan v0.9y
- Perbaikan: lengan MC tertinggal melayang saat Raja Iblis muncul (lengan memakai visibility sendiri, jadi sprite MC kini disembunyikan dengan opacity di king.js).
- 17 gambar kartu baru (sebelumnya memakai ikon kartu lain): Tebasan Makam, Kulit Baja, Percikan Api, Colong Cepat, Hantaman Gerbang, Duri Besi, Wabah, Lemahkan, Tembus Zirah, Amarah, Napas Tenang, Persiapan, Fokus Penuh, Panah Beracun, Kabut Racun, Badai Penuh, Pinjam Tenaga. Generator: tools/gen_cards3.py. Field `ic` kartu-kartu itu dihapus di data.js.
- Efek baru di fx.js: serang/status (sparks, drill, poisonarrow, fog, plague, weaken, stormfull) dan kuasa (steelskin, thorns, rage, breath, prep, borrow, fullfocus), terhubung lewat CFX.
