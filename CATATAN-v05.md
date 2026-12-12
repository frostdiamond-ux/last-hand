# Last Hand v0.5

Diuji lewat browser headless (Chrome) untuk tata letak, cerita bercabang, kartu, reward, dan gacha. Belum diuji di HP asli.

## Perbaikan bug tampilan
- Bintang di bawah peti terpotong: bar chest dirapikan (peti + angka di atas, jalur di bawah), tinggi tetap, tidak lagi tertimpa peta.
- Karakter tumpang tindih, target panah melebar, kotak dialog bergeser: penyebabnya aturan `#app>*{position:relative}` mengalahkan `position:absolute` milik `.pt`, `.tgt`, `.story`. Dikunci ulang di `style.css` (blok "v0.5").
- Panel kartu senjata di menu Kartu berantakan: kelas `.spk` bentrok dengan efek percikan dialog. Diganti `.wcs`.

## Latar berganti mengikuti pilihan
- Langkah `{bg:'crest',cap:'...',choice:[...]}`: layar pilihan punya latar dan keterangan sendiri. Tiap cabang boleh diawali `{bg:'...'}`; setelah cabang selesai latar otomatis kembali.
- 10 latar baru (`tools/gen_bg_choice.py`): karung, rebut, desa, crest, simpan, danau, gerbang, duduk, duel, pergi.
- Pilihan: karung pengungsi (rebut / kembalikan), lambang Aldervane (simpan / buang ke danau), Lucien di gerbang (duduk / duel / pergi).

## Kartu 1/1
- Tiap jenis kartu hanya 1 salinan. Tidak ada lagi "6/6".
- Satu match membawa maksimal 10 kartu skill, termasuk kartu senjata yang otomatis ikut. Slot pilihan = 10 dikurangi kartu senjata terpasang.
- Kartu ditarik acak, 5 per giliran. Tombol "Acak dek" mengisi dek secara acak.
- Kartu yang sudah dimiliki (reward stage, AFK, gacha) diganti emas: `20 x (rarity+1)^2`. Reward kartu mengutamakan yang belum dimiliki.
- Dek awal: Pukulan Lemah, Tebas, Panah, Tameng, Tusukan Cepat, Api Kecil.
- Save lama otomatis dimigrasi: kartu ganda jadi 1, kelebihannya diganti emas (muncul pemberitahuan sekali).
