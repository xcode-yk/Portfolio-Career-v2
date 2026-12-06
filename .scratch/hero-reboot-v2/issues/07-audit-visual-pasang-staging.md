# 07: Audit visual + pasang ke staging

**What to build:** Seluruh revisi terpasang di halaman proto-hero staging dan dibuktikan: render per tahap (welcome, tengah zoom, hero final), pembacaan state mesin urutan, dan kasus interaksi (sentuh, putar ulang). Situs utama tidak berubah.

**Blocked by:** 03: Garis fade gantikan burst; 04: Desa dinamis di hero final; 05: Teks hero di tengah frame; 06: Halftone gradasi dari bawah

**Status:** ready-for-agent

- [ ] Render welcome, tengah zoom, dan hero final dilihat langsung
- [ ] State urutan terverifikasi per tahap (kelas, opacity, teks terketik penuh)
- [ ] Halaman + semua aset live di staging (HTTP 200)
- [ ] Tombol putar ulang bekerja setelah urutan selesai
