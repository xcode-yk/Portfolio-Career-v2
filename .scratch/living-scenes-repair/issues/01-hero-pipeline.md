# 01: Hero — pipeline perbaikan lengkap (percontohan)

**What to build:** Hero berhenti mengunduh dobel dan tampil tajam: pelat tinta tidak diunduh sama sekali saat video tersedia (jatuh kembali ke pelat hanya bila video gagal), video tersedia dua tingkat (tajam untuk desktop, ringan untuk HP) dan dipilih otomatis, poster tampil seketika dengan placeholder screentone di belakangnya. Semua pola perbaikan paket ini terbukti di Hero dulu sebelum ditiru chapter lain.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Saat video hero tersedia, tidak ada unduhan untuk keempat pelat tinta (terverifikasi dari daftar file yang dimuat)
- [ ] Saat video hero gagal/tidak ada, pelat tinta tetap tampil seperti sebelumnya
- [ ] Desktop memuat video tingkat tajam; HP (atau mode hemat data) memuat tingkat ringan
- [ ] Poster hero tampil tanpa lubang hitam kosong selama video dimuat
- [ ] Judul, tagline, tombol, dan scroll cue hero tidak berubah
