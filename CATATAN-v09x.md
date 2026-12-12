# v0.9x — Rombak cerita: Prolog dan Chapter 1 (sesuai Naskah Revisi 10 Chapter)

- Prolog ditulis ulang: pertarungan terakhir Aurelian, pahlawan pulang, penghormatan di singgasana, satu bulan perayaan, simbol kuno + suara Solenne, kabar kehamilan Seraphine.
- Kelahiran, masa kecil (latihan pedang, sihir, panah), balkon malam, upacara Rahmat, pengasingan. Ditambah bisikan Dorian ke tokoh utama setelah jubah dilepas.
- Penutup Chapter 1: gerbang batu runtuh, asap desa di kejauhan, "Kita ke sana."
- Adik perempuan tidak ditambahkan (permintaan). Hanya kakak (Lucien). Teks "kakak dan adik" di kenangan masa kecil diganti jadi "kakak".
- Animasi: narasi dan montase hanya latar fade in/out (tanpa sprite). Karakter tampil dan beranimasi seperti v0.9w hanya saat percakapan, serta saat latihan (pedang/sihir/panah).
- Latar baru (tools/gen_bg_prolog.py): jalan, singgasana, alun, asterfall, simbol, taman, latihan, balkon, kembang.
- Pembicara tanpa sprite (Rakyat, Bangsawan, Kerabat, Pekerja, Suara Solenne, dst.) hanya tampil sebagai nama di atas latar.
- Efek sinematik growScene/lightScene/cryScene tidak lagi dipakai di Prolog (kodenya masih ada di extra.js).

## Tambahan v0.9x
- Teks Tentang (ABOUT) diganti sesuai cerita baru: Aurelian Vance, keluarga Aldervane/Arvandel, kakak Lucien, upacara Rahmat dan pengasingan. Tanpa adik perempuan.
- Log Update (LOG) ditambah entri v0.9x.
- Layar Karakter: gambar statis diganti sprite hidup (lengan sebelumnya tidak tampil). Panel di bawah karakter dibuat ulang: nama + badge Lv, bar EXP berisi teks, tiga kotak statistik (HP, Serang, Blok). Kotak equipment diberi latar bergradasi dan menyala sesuai warna kelangkaan item.
- Battle: teks polos di samping bulatan energi 3/3 diganti chip berikon. "Sisa jadi blok +N" (biru, berdenyut pelan, hanya muncul bila energi tersisa), lalu "Tarik", "Buang", dan "Habis" (bila ada) dengan ikon dan warna tepi masing-masing. Bulatan energi diberi cincin putus-putus emas. Diuji di 900x412 dan 740x360.
