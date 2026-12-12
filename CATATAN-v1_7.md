# Catatan v1.7: retexture semua perlengkapan

## Masalah
Sebelumnya hanya ada 14 gambar untuk 82 item. Semua tier dalam satu slot memakai gambar yang sama, jadi Helm Usang dan Helm Keabadian terlihat persis sama. Nama item tidak cocok dengan gambarnya.

## Perubahan
- 82 gambar baru di public/assets/items/, satu untuk tiap item.
- Item tier (10 slot x 7 tier) memakai nama file `{slot}_{tier}.png`. Contoh: `helm_0.png` (Helm Usang), `panah_3.png` (Busur Naga), `cincin_6.png` (Cincin Keabadian).
- 12 item cerita memakai nama file sesuai kunci item: pedang_tumpul, belati_goblin, tongkat_jamur, bilah_makam, kapak_golem, topi_kulit, helm_karat, jubah_lusuh, zirah_penjaga, zirah_pemburu, cincin_aldervane, cincin_laba.
- items.js: field `ic` tiap item kini menunjuk ke gambar uniknya sendiri.
- game.js: gambar slot kosong (SIC) ikut dimuat di awal, karena tidak lagi terbawa lewat daftar item.
- Gambar lama (helm.png, zirah.png, celana.png, sepatu.png, sabuk.png, pedang.png, busur.png, tongkat.png, cincin.png, sarung.png) tetap ada untuk slot kosong. belati.png dan jubah.png dihapus karena tidak dipakai lagi. batu.png dan ramuan.png tidak berubah.

## Tema tiap tier
| Tier | Tampilan |
|---|---|
| Usang | Rusak: karat, retak, bolong, bagian patah atau sobek |
| Besi | Abu-abu polos, paku keling, kulit cokelat |
| Perak | Putih perak, hiasan biru, permata cyan |
| Naga | Merah tua dan emas, tanduk, sisik, cakar, kepala naga |
| Cahaya | Emas dan putih, cahaya dan sinar di belakang item |
| Langit | Biru langit, sayap putih, permata hijau muda |
| Keabadian | Ungu muda dan merah muda, cincin halo emas, kristal, kilau bintang |

## Detail item khusus
- Pedang Tumpul Pengasingan: bilah abu-abu pendek dengan ujung tumpul dan gerigi.
- Belati Goblin: bilah hijau kasar, gagang dibalut kain.
- Bilah Makam Tua: bilah biru kehijauan berlumut dengan rune, kepala tengkorak di ujung gagang.
- Bilah Gerbang Batu (kunci kapak_golem): bilah lempeng batu dengan rune emas dan lumut.
- Tongkat Jamur: topi jamur merah berbintik di ujung tongkat.
- Topi Kulit Tikus: topi kulit dengan telinga bulat dan jahitan.
- Helm Besi Karat: helm besi utuh dengan bercak karat.
- Jubah Bangsawan Lusuh: jubah ungu pudar, sobek di ujung, ada tambalan.
- Zirah Penjaga Gua: pelat abu berlumut dengan kristal hijau di dada.
- Zirah Pemburu: rompi kulit hijau dengan kerah bulu dan tali.
- Cincin Keluarga Aldervane: cincin emas dengan segel biru berbintang.
- Cincin Benang Laba-laba: cincin hitam bermotif jaring dengan laba-laba di atasnya.

## Cara membuat ulang
`python3 tools/gen_items.py` membuat semua gambar. `python3 tools/gen_items.py helm_0 panah_3` hanya membuat yang disebut. Butuh Python 3 dan Pillow. Semua digambar lewat kode (tanpa AI gambar), jadi warna dan bentuk mudah diubah di palet PAL dan fungsi draw_* pada file itu.

## Versi
VER di game.js jadi v1.7, VER di sw.js jadi lh-v1.7, entri v1.7 ditambahkan di LOG (extra.js).
