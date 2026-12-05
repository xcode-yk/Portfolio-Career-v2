# 06: Education & Certifications

**What to build:** Chapter 4 — Education & Certifications: dua kartu yang sudah ada (SMK Muhammadiyah 1 Klaten Utara — TKJ 2016–2019; Certification of Competencies – OJT Griya Persada Kaliurang) dibungkus panel manga dengan suasana perpustakaan tenang dari board Education, tanpa tambahan isi baru. Board versi gelapnya difinalkan di tiket ini.

**Blocked by:** 01 — Fondasi tema gelap + navigasi

**Status:** done — branch `tiket-06-education` (worktree), menunggu gabung ke main oleh agen induk

- [x] Dua kartu tampil dengan isi persis seperti website saat ini, tidak ada tambahan
- [x] Visual board Education versi dark theme dibuat dan dipakai sebagai acuan scene
- [x] Suasana tenang berbeda dari chapter lain
- [x] Kartu menumpuk rapi di mobile

**Catatan audit (2026-12-05):**
- Board gelap `bw-dark-board-education.webp` dibuat agen aset (lihat `MANIFEST-dark-assets.md`); tiket ini memakainya sebagai acuan dan memasang scene turunannya: `assets/education/scene-education.webp` (landscape 2736×912) + `scene-education-portrait.webp` (1120×2240, otomatis dipakai ≤767px via `<picture>`).
- Section #education dibangun ulang: latar scene perpustakaan malam (drift parallax ScrollTrigger scrub 0.6, ±3% pada picture yang di-oversize 112%), judul "Education & Certifications" font Anton, dua kartu jadi `.edu-panel` di atas plat `.manga-panel`; isi kartu diverifikasi string-per-string identik dengan versi lama (nama sekolah, jurusan, periode, status Completed/Verified).
- Kelas lama dibersihkan agar tidak dobel: `.edu-reveal` & `.edu-card` dihapus dari HTML, CSS, dan selector observer generik di main.js; reveal sekarang khusus GSAP (`initEducation()`, penanda `/* === TIKET 06: EDUCATION === */` di main.js & input.css), headline + panel naik berurutan (stagger 0.15), `prefers-reduced-motion` mematikan semua animasi section ini.
- Audit: `npm run build` lolos; `node --check src/main.js` lolos; server lokal — `/`, `/dist/output.css`, `/src/main.js`, dan kedua aset scene balas HTTP 200 (pengujian pertama sempat 404 karena tabrakan port dengan server agen paralel; terbukti 200 di port bersih).
- `dist/output.css` tidak ikut commit (dikembalikan sebelum commit, sesuai pola tiket sebelumnya).
