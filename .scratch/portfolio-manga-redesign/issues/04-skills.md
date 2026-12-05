# 04: Skills

**What to build:** Chapter 2 — Skills: tiga kartu kategori profesional (Core Network Skills, Field Tools & Equipment, Professional Skills) dalam bingkai panel manga ala board Skills versi gelap, tanpa level/bar kemahiran palsu, ikon fungsi Lucide dan ikon merek Simple Icons inline SVG.

**Blocked by:** 01 — Fondasi tema gelap + navigasi

**Status:** done — branch tiket-04-skills (worktree), menunggu integrasi ke main oleh agen induk

- [x] 3 kategori tampil sebagai kartu panel dengan isi sama seperti website saat ini
- [x] Tidak ada bar/level kemahiran
- [x] Ikon tampil tajam (SVG inline), bukan emoji
- [x] Grid menumpuk rapi di mobile

**Catatan audit (2026-12-05):** Grid chip datar diganti 3 kartu panel manga (bingkai + bayangan keras dari `.manga-panel` Tiket 01, sudut screentone per panel). Isi terverifikasi persis 13 item sesuai pengelompokan terkunci (Core 7, Field Tools 2, Professional 4; ONT/OTDR tampil sebagai mini-panel di dalam kartunya). Judul chapter "Skills" font Anton. Kelas animasi lama (anim-on-scroll/section-head/reveal-item/skill-chip/glass-card) bersih dari section ini; animasi masuk memakai GSAP ScrollTrigger ringan (blok `/* === TIKET 04: SKILLS === */` di akhir src/input.css & src/main.js), `prefers-reduced-motion` dihormati di JS dan CSS. Build Tailwind lolos, `node --check src/main.js` lolos. Review dua sumbu (skill code-review) selesai: temuan Standards (duplikasi `.manga-panel`, kelas mati `.skills-head`, putih hardcode) sudah diperbaiki; temuan Spec dicatat sebagai judgement call — (1) ikon merek Simple Icons tidak ditambahkan karena brief tugas membatasi ikon pada SVG gaya Lucide untuk fungsi dan MikroTik adalah satu-satunya item bermerek (perlu penyelarasan tiket vs brief bila user ingin ikon merek), (2) layout asimetris disengaja: Core memuat 7 dari 13 item sehingga lebih lebar dari dua kartu lain (hierarki konten, bukan tiga kartu identik), (3) hover mikro pada baris daftar mengikuti bahasa interaksi section lain (exp-card/skill-chip).
