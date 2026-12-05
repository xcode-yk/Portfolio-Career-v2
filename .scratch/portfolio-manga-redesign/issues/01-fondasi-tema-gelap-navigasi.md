# 01: Fondasi tema gelap + navigasi

**What to build:** Basis website baru bertema gelap manga hitam-putih di clone staging: latar hitam pekat, teks/tinta putih, font display manga untuk judul chapter, navbar hitam lengket dengan menu profesional (About, Skills, Experience, Education, Contact) yang berubah jadi hamburger di mobile, dan smooth scroll Lenis + GSAP tersambung tanpa konflik dengan kode lama. Semua section lama tetap tampil dengan konten yang sama di atas basis baru ini.

**Blocked by:** None (can start immediately)

**Status:** done — commit 3bb5089, terverifikasi live di staging 2026-12-05

- [x] Halaman dimuat dengan tema gelap B/W (latar hitam, teks putih) di semua section
- [x] Navbar berfungsi di desktop; di mobile jadi hamburger dan menu bisa dibuka/ditutup
- [x] Lenis smooth scroll aktif dan anchor nav memakai lenis.scrollTo (konflik scrollIntoView lama diselesaikan)
- [x] GSAP + ScrollTrigger terdaftar, tanpa error console
- [x] Konten lama (teks & fakta) tidak ada yang hilang

**Audit notes (2026-12-05):** palet lama (krem/aksen oranye #993A14) diganti total di tailwind.config + input.css; particles.js lama dibuang (CDN, div, JS, CSS); urutan nav disesuaikan bab terkunci (About, Skills, Experience, Education, Contact); logo jadi teks "RYAN" font Anton; footer diperbaiki ke hitam pekat; build Tailwind lolos; node --check main.js lolos; semua aset HTTP 200 lokal; staging live HTTP 200 dengan markup baru terverifikasi (Anton ada, particles 0). Screenshot lokal belum bisa (Chrome headless HyperFrames hilang karena VM berganti) — verifikasi visual lewat staging live.
