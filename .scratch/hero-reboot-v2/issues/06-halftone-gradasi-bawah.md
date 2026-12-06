# 06: Halftone gradasi dari bawah

**What to build:** Layer halftone yang digambar dari kode menempel di atas hero: titik rapat menyatu solid di tepi bawah, menipis ke atas, dan opacity habis di sekitar tengah frame. Layer diam (tidak dianimasikan) agar tidak mengganggu kehalusan gerak, dan tetap bekerja di atas gambar maupun video.

**Blocked by:** 02: Kerangka urutan zoom-out

**Status:** closed — digantikan putusan user (kembali ke v1 + perbaikan)

- [ ] Halftone solid di bawah, menipis ke atas, habis di ±50% tinggi frame
- [ ] Pola digambar dari kode (SVG/CSS), bukan file gambar
- [ ] Layer tidak dianimasikan; tidak ada penurunan kehalusan gerak

**Hasil akhir (putusan user 2026-12-06 21:55–21:56 WITA):** v2 (zoom-out + video desa hidup) DITOLAK user setelah dicoba live ("malah jelek, framenya aneh, video hero sectionnya juga jelek — bagusan versi crack sebelumnya"). Staging dikembalikan ke **v1 + dua perbaikan**: teks hero di tengah frame dan mesin gerak smooth (blur tidak lagi dianimasikan; layer blur terpisah yang memudar via opacity). Video loop v2 dihapus dari repo.
