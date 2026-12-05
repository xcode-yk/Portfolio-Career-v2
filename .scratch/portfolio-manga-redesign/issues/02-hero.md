# 02: Hero

**What to build:** Hero sesuai mockup dark theme: scene kota malam berlapis (langit screentone, Merapi, atap kota, tiang & kabel depan) yang bergerak parallax mengikuti scroll, judul raksasa "RYAN FAHRI ATANTO" + subjudul profesional + tagline yang sudah dikunci, karakter sketsa Ryan sebagai lapisan depan, tombol Contact, slot video loop (poster diam sampai video Flow tersedia), dan efek hover di desktop (diganti pemicu sentuh/scroll di mobile).

**Blocked by:** 01 — Fondasi tema gelap + navigasi

**Status:** done — commit 31b0505, terverifikasi live di staging 2026-12-05

- [x] Lapisan scene bergerak parallax dengan kecepatan berbeda saat scroll (GSAP ScrollTrigger + Lenis)
- [x] Judul, tagline draft C, dan tombol tampil tajam sebagai teks HTML asli
- [x] Karakter tampil sebagai lapisan depan dan menyatu dengan scene
- [x] Efek hover aktif di desktop; di mobile diganti pemicu sentuh/scroll
- [x] Slot video siap: menampilkan poster diam, otomatis memakai video bila file video tersedia

**Audit notes (2026-12-05):**
- Scene 5 lapis tinta di atas hitam: langit screentone (basis) → Merapi → atap kota + ODP menyala → bingkai tiang & kabel depan; lapisan tinta memakai `mix-blend-mode: screen` agar hitamnya transparan. Parallax scrub ScrollTrigger (trigger hero, scrub 0.6): yPercent video 4 / langit 5 / gunung 9 / kota 14 / depan 18 / karakter 20, konten memudar naik; di mobile faktor 0.45; `prefers-reduced-motion` mematikan parallax, hover, sentuh, dan glow.
- Karakter: sketsa pensil user ditampilkan `filter: invert(1)` + `mix-blend-mode: screen` (kertas putih → hitam → transparan; garis pensil jadi tinta putih), masker gradien bawah menyembunyikan potongan kertas.
- Hover desktop (bawaan dipilih karena user belum memilih): tilt scene mengikuti mouse + drift per lapis (quickTo) + glow halftone di dekat kursor (CSS var --mx/--my). Di mobile diganti drag sentuh dengan bahasa gerak yang sama (blok pointer kasar terpisah) + parallax scroll.
- Video: `<video>` poster = scene hero penuh; JS memeriksa `assets/video/hero-loop.webm` via fetch HEAD — file belum ada (user akan generate di Google Flow), poster tampil dan tidak ada error JS; bila file ada, `has-video` memudarkan lapisan tinta dan video diputar. Catatan: selama file belum ada, probe ini menghasilkan satu entri 404 di network tab per kunjungan — diterima sebagai ongkos deteksi otomatis (alternatif `<source>` buta menghasilkan error resource di console, lebih buruk).
- Strip panel manga (kolase wajah + teks Jepang yang sudah disetujui arahnya) di dasar hero sebagai petunjuk scroll ke #about — sesuai brief tugas, di luar bunyi tiket mentah.
- Baris lokasi lama "Kab. Klaten, Jawa Tengah" tidak lagi di hero: isinya sudah tercakup tagline ("from Klaten") dan lokasi lengkap tetap ada di footer Contact. Mudah dikembalikan bila user mau.
- Perbaikan minor audit Tiket 01 ikut selesai di commit yang sama: M-1 warna element-picker main.js #993A14/#C44D2B → netral (#F5F5F0/#FFFFFF/#A3A3AB, glyph picker jadi #111111 agar kontras); M-2 `assets/particles.json` dihapus dari repo; M-4 blok shine ::after .btn-primary/.nav-btn disatukan (.btn-secondary dipertahankan terpisah karena gradiennya beda).
- Review dua sumbu (skill code-review, fixed point 3bb5089): temuan valid diperbaiki — tween chevron ber-repeat dikeluarkan dari timeline scrub (mendistorsi pemetaan parallax), palet di overlay/cue diselaraskan (from-bg-primary/70, text-text-primary), duplikasi quickTo direfaktor jadi satu pembangun kontrol pointer, blok @media 768px digabung, initHeroEntrance diganti nama revealHeroItems. Sisa temuan dinilai dapat diterima dengan alasan tertulis di atas (probe video, variasi masker per elemen).
- Verifikasi: `npm run build` lolos; `node --check src/main.js` lolos; server lokal — semua aset hero HTTP 200 (hero-loop.webm 404 sesuai harapan, ditangani JS); staging live HTTP 200 dengan markup hero baru (tagline C, hero-front.webp, ryan-sketch.webp, hero-video) dan aset live 200.
