# v09b: lengan pemegang senjata

- **MC cowok dan Lucien**: lengan penahan senjata sekarang keluar dari bawah jubah. Panel jubah putih dipisah menjadi lapisan sendiri (`assets/chars/mc_m_cape.png`, `lucien_cape.png`, dibuat `python3 tools/gen_cape.py`) dan dipasang di atas lengan, ikut digeser jaring rig yang sama. Telapak tetap di atas jubah. Titik bahu lengan diturunkan (`ay` di `CFG`) supaya pangkal lengan tertutup jubah.
- **MC cewek**: selama memegang pedang, busur, atau tongkat, sprite diganti `assets/chars/mc_f_h.png` (selongsong lengan dan telapak bawaan dihapus, latar jubah dan rambut direkonstruksi; dibuat `python3 tools/gen_bare.py`). Setelah senjata dilepas, sprite kembali ke `mc_f.png`.
- Tanpa WebGL atau dengan "kurangi gerakan": jubah dipasang sebagai gambar biasa, hasilnya sama.
- Di `rig.js`: `CFG` punya `cape`, `bare`, `ay`; fungsi baru `swapBody`, `capeLayer`, `release`, `pass`. Karakter lain tidak berubah (Aurelian dan lainnya masih punya lengan bawaan menjuntai).
