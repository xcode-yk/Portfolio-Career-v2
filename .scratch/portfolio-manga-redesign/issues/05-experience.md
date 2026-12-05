# 05: Experience

**What to build:** Chapter 3 — Experience: timeline pekerjaan yang sudah ada (Boombas 2021–2024, Griya Persada 2024–2025, Biznet 2025–sekarang) dibungkus panel manga mengikuti alur perjalanan board Experience versi gelap (ladang → jembatan → kota malam), judul chapter profesional "Experience".

**Blocked by:** 01 — Fondasi tema gelap + navigasi

**Status:** done — dikerjakan di branch `tiket-05-experience` (worktree wt-tiket05, berbasis bc92461), menunggu integrasi parent

- [x] Ketiga pekerjaan tampil dengan peran, perusahaan, dan periode yang persis sama seperti website saat ini
- [x] Timeline terbaca sebagai perjalanan antar panel saat scroll
- [x] Suasana scene berbeda dari chapter lain
- [x] Teks terbaca jelas di mobile

**Catatan implementasi & audit (2026-12-05):**
- Timeline lama (border kiri + `.exp-card` + `.anim-on-scroll`) diganti panel manga zig-zag di desktop / bertumpuk di mobile, dihubungkan garis rute putus-putus (marka jalan) yang terisi mengikuti scroll (scrub) + simpul berlian di tiap pemberhentian. Judul chapter "Experience" font Anton (menggantikan "Work Experience", sesuai mandat tiket); eyebrow "Career" dipertahankan.
- Tiap panel punya strip scene sendiri yang di-generate khusus (bukan crop board): Biznet = kota malam beratap & tiang kabel, Griya Persada = jembatan sungai malam, Boombas = ladang rumput & jalan berkelok di bawah bulan sabit — memetakan alur board ladang → jembatan → kota secara kronologis karier (tampilan tetap terbaru dulu).
- Animasi GSAP ScrollTrigger: panel masuk bergantian dari sisi jalannya (desktop) / naik (mobile), bullet berjenjang, garis rute scrub. `prefers-reduced-motion` → semua tampil statis. Mekanisme lama pada section ini dibersihkan total (0 sisa `.exp-card`/`.anim-on-scroll`/`.section-head` di section ini).
- Audit: `npm run build` lolos, `node --check src/main.js` lolos, diff teks section sebelum/sesudah = identik kecuali kata "Work" pada judul (perubahan mandat tiket). Diff vs base bc92461 terverifikasi satu hunk per file: section #experience saja, CSS/JS hanya tambahan di akhir berpenanda `/* === TIKET 05: EXPERIENCE === */`. dist/output.css TIDAK ikut commit (di-revert; parent rebuild saat integrasi).
- Review dua sumbu (code-review skill) dijalankan; temuan ditindaklanjuti: CSS dibungkus `@layer utilities`, duplikasi `data-side` dihapus (JS membaca class stop), builder timeline disatukan, scene diganti gambar tersendiri per panel.
- Observasi di luar cakupan tiket (untuk parent): urutan DOM section saat ini masih #experience sebelum #skills (sama seperti base; mengubahnya menyentuh section lain, di luar izin tiket ini). Selama pengerjaan, staging/main maju oleh integrasi Tiket 04 & 06 (e04753f) — branch ini berbasis bc92461, parent yang menggabungkan.
