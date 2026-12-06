# 02: Kerangka urutan zoom-out

**What to build:** Urutan pembuka baru di halaman prototipe proto-hero: layar welcome di level jalan desa (latar foto zoom-in yang di-blur) → klik/tekan Enter/sentuh → kamera mundur (zoom-out) ke gambar lebar seluruh desa → berhenti sebagai hero. Mesin gerak dibangun ulang hanya dengan transform + opacity; blur tidak dianimasikan (layer blur terpisah yang memudar) agar gerakan mulus di tablet.

**Blocked by:** None (can start immediately)

**Status:** closed — digantikan putusan user (kembali ke v1 + perbaikan)

- [ ] Welcome tampil di atas foto zoom-in blur dengan teks sambutan + "press Enter"
- [ ] Pemicu klik, Enter, dan sentuh semuanya menjalankan urutan
- [ ] Zoom-out berhenti tepat di gambar lebar sebagai hero
- [ ] Tidak ada animasi filter blur; hanya transform + opacity yang bergerak
- [ ] prefers-reduced-motion melompat langsung ke hero

**Hasil akhir (putusan user 2026-12-06 21:55–21:56 WITA):** v2 (zoom-out + video desa hidup) DITOLAK user setelah dicoba live ("malah jelek, framenya aneh, video hero sectionnya juga jelek — bagusan versi crack sebelumnya"). Staging dikembalikan ke **v1 + dua perbaikan**: teks hero di tengah frame dan mesin gerak smooth (blur tidak lagi dianimasikan; layer blur terpisah yang memudar via opacity). Video loop v2 dihapus dari repo.
