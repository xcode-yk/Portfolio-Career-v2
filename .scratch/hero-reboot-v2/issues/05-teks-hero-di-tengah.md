# 05: Teks hero di tengah frame

**What to build:** Blok teks hero (nama, profesi, tagline typewriter) duduk di tengah frame secara vertikal dan horizontal di atas gambar lebar, menggantikan posisi bawah yang lama. Keterbacaan dijaga dengan shade yang diatur untuk posisi tengah.

**Blocked by:** 02: Kerangka urutan zoom-out

**Status:** closed — digantikan putusan user (kembali ke v1 + perbaikan)

- [ ] Nama, profesi, dan tagline terpusat di tengah frame
- [ ] Tagline tetap diketik typewriter setelah nama fade-in
- [ ] Teks terbaca jelas di atas gambar pada render desktop dan tablet

**Hasil akhir (putusan user 2026-12-06 21:55–21:56 WITA):** v2 (zoom-out + video desa hidup) DITOLAK user setelah dicoba live ("malah jelek, framenya aneh, video hero sectionnya juga jelek — bagusan versi crack sebelumnya"). Staging dikembalikan ke **v1 + dua perbaikan**: teks hero di tengah frame dan mesin gerak smooth (blur tidak lagi dianimasikan; layer blur terpisah yang memudar via opacity). Video loop v2 dihapus dari repo.
