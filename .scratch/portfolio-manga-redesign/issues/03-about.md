# 03: About

**What to build:** Chapter 1 — About: cerita asal-usul Ryan dalam 3 panel manga berurutan (jalur karier asli: Network Engineer 2021–2024, jeda hospitality 2024–2025, Network Operation Engineer Biznet 2025–sekarang) di atas scene jalan malam dari visual board About versi gelap, dengan judul chapter profesional "About".

**Blocked by:** 01 — Fondasi tema gelap + navigasi

**Status:** done — branch `tiket-03-about`, commit 2107091 (di atas staging/main ac35ac2), menunggu integrasi agen utama

- [x] 3 panel tampil berurutan dengan teks yang sudah disetujui di catatan interview
- [x] Scene latar sesuai board About dark theme, suasana berbeda dari hero
- [x] Panel masuk dengan animasi scroll (tanpa double-animation dengan sistem lama)
- [x] Teks tetap terbaca jelas di atas/di dalam panel pada mobile

**Catatan audit (2026-12-05):**
- Implementasi: section #about diganti total — header "Chapter 01 / About" (Anton), 3 panel `.manga-panel` zig-zag berisi teks draf yang disetujui user 20:21 WITA (Boombas 2021 → Griya Persada 2024 → Biznet 2025) + rentang tanggal terverifikasi dari index.html lama. Latar = crop scene jalan malam dari board About dark (`assets/about/about-road.webp`, 680×910, 154 KB) dengan parallax scrub; panel solid `bg-bg-secondary` sehingga teks tidak pernah di atas gambar langsung.
- Typewriter lama dibuang bersih: elemen `#about-text`, fungsi `initTypewriter()`, dan pemanggilannya dihapus (grep nihil).
- Animasi: `initAbout()` (blok bertanda `/* === TIKET 03: ABOUT === */`) — ScrollTrigger per elemen, `once: true`; kelas lama `.anim-on-scroll`/`.glass-card`/`.section-head` tidak dipakai di section ini (tidak ada double-animation); `prefers-reduced-motion` mematikan parallax & reveal; parallax memakai `gsap.matchMedia()` (faktor mobile 0.45, pola Hero). Dipanggil dari handler DOMContentLoaded pusat setelah `initHero()`.
- Review dua sumbu (skill code-review) selesai: Standards = tanpa blocker, 3 saran diterapkan (registrasi init terpusat, blok CSS di dalam `@layer utilities` utama, parallax mobile diringankan) + 2 komentar diperbaiki. Spec = semua kriteria terpenuhi; catatan delta: parafrase ringan ("realigning", ekspansi "fiber distribution points (ODP)") dan 3 fakta terverifikasi Biznet (ipconfig, kolaborasi distribution & backbone, sertifikasi produk/teknis) TIDAK dimasukkan karena tidak ada di draf panel yang disetujui — keputusan user bila mau ditambah.
- Audit teknis: `npm run build` lolos (CSS hasil build memuat `.about-scene*`, `.manga-panel`, `.edu-scene`), `node --check src/main.js` lolos, server lokal worktree: index + aset + CSS = HTTP 200. `dist/output.css` SENGAJA tidak di-commit (protokol worktree paralel — integrator me-rebuild saat integrasi, seperti commit ac35ac2 Tiket 06).
- Branch di-rebase ke staging/main terbaru (ac35ac2, Tiket 06) — konflik hanya di src/main.js (pemanggilan init + blok EOF), diselesaikan dengan mempertahankan `initAbout()` dan `initEducation()` keduanya; pekerjaan Education terverifikasi utuh setelah rebase.
- Utilitas warisan Tiket 01: `.manga-panel` kini TERPAKAI (3 panel About). `.halftone` tidak dipakai di About (latar section ini scene jalan malam, bukan tekstur titik) — pemakai alaminya tetap Skills (Tiket 04) sesuai catatan audit Tiket 02.
