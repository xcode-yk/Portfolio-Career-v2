# 04: Desa dinamis di hero final

**What to build:** Gambar lebar di hero final benar-benar hidup mengikuti rute pemenang tiket 01: bila A menang, klip zoom-out generate menjadi transisi sekaligus hero; bila B menang, foto zoom-out dianimasikan jadi video loop hidup (awan bergeser, asap naik, sungai berkilau, penduduk kecil bergerak) dan hero menyambung ke loop itu. Pemutaran video dimulai dari gestur pemicu (klik/Enter/sentuh) supaya diizinkan browser perangkat user.

**Blocked by:** 01: Klip tes Jalan A — zoom-out generate; 02: Kerangka urutan zoom-out

**Status:** closed — digantikan putusan user (kembali ke v1 + perbaikan)

- [ ] Rute mengikuti vonis tiket 01, bukan tebakan
- [ ] Hero final bergerak hidup (bukan gambar diam)
- [ ] Video mulai dari gestur pemicu, bukan autoplay membabi buta
- [ ] Ukuran file video terkompres wajar untuk web (WebM)

**Hasil akhir (putusan user 2026-12-06 21:55–21:56 WITA):** v2 (zoom-out + video desa hidup) DITOLAK user setelah dicoba live ("malah jelek, framenya aneh, video hero sectionnya juga jelek — bagusan versi crack sebelumnya"). Staging dikembalikan ke **v1 + dua perbaikan**: teks hero di tengah frame dan mesin gerak smooth (blur tidak lagi dianimasikan; layer blur terpisah yang memudar via opacity). Video loop v2 dihapus dari repo.
