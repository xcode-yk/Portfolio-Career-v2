# 07: Audit visual + pasang ke staging

**What to build:** Seluruh revisi terpasang di halaman proto-hero staging dan dibuktikan: render per tahap (welcome, tengah zoom, hero final), pembacaan state mesin urutan, dan kasus interaksi (sentuh, putar ulang). Situs utama tidak berubah.

**Blocked by:** 03: Garis fade gantikan burst; 04: Desa dinamis di hero final; 05: Teks hero di tengah frame; 06: Halftone gradasi dari bawah

**Status:** closed — digantikan putusan user (kembali ke v1 + perbaikan)

- [ ] Render welcome, tengah zoom, dan hero final dilihat langsung
- [ ] State urutan terverifikasi per tahap (kelas, opacity, teks terketik penuh)
- [ ] Halaman + semua aset live di staging (HTTP 200)
- [ ] Tombol putar ulang bekerja setelah urutan selesai

**Hasil akhir (putusan user 2026-12-06 21:55–21:56 WITA):** v2 (zoom-out + video desa hidup) DITOLAK user setelah dicoba live ("malah jelek, framenya aneh, video hero sectionnya juga jelek — bagusan versi crack sebelumnya"). Staging dikembalikan ke **v1 + dua perbaikan**: teks hero di tengah frame dan mesin gerak smooth (blur tidak lagi dianimasikan; layer blur terpisah yang memudar via opacity). Video loop v2 dihapus dari repo.
