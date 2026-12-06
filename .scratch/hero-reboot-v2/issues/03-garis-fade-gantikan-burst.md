# 03: Garis fade sepenuh frame gantikan burst

**What to build:** Efek ledakan lama (garis radial terbaca retak, SFX, guncangan layar) dibuang total dari urutan pembuka. Selama zoom-out berlangsung, garis-garis gerak tipis memenuhi seluruh frame dan memudar habis tepat saat kamera tiba di gambar lebar.

**Blocked by:** 02: Kerangka urutan zoom-out

**Status:** closed — digantikan putusan user (kembali ke v1 + perbaikan)

- [ ] Burst, SFX, dan shake hilang dari kode (tidak ada sisa)
- [ ] Garis gerak tampil sepenuh frame selama zoom-out
- [ ] Garis memudar sampai nol saat tiba di hero

**Hasil akhir (putusan user 2026-12-06 21:55–21:56 WITA):** v2 (zoom-out + video desa hidup) DITOLAK user setelah dicoba live ("malah jelek, framenya aneh, video hero sectionnya juga jelek — bagusan versi crack sebelumnya"). Staging dikembalikan ke **v1 + dua perbaikan**: teks hero di tengah frame dan mesin gerak smooth (blur tidak lagi dianimasikan; layer blur terpisah yang memudar via opacity). Video loop v2 dihapus dari repo.
