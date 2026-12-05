# 07: Paket card manga serentak

**What to build:** Semua panel di semua section naik kelas manga sekaligus: border tinta 3px, bayangan halftone (pola titik) menggantikan bayangan flat, screentone pojok lebih berani, garis fokus menyembur saat hover/sentuh, kemiringan ±0,5° bergantian yang ditaruh di lapisan dalam panel (animasi reveal GSAP tidak terganggu), dan nomor koma berkelanjutan lintas chapter (About 1–3, Skills 4–6, Experience 7–9, Education 10–11, Contact 12) sebagai ornamen pojok.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Border panel 3px dan bayangan halftone tampil di semua section
- [x] Kemiringan bergantian tampil tanpa merusak animasi reveal (tidak ada lompatan transform)
- [x] Nomor koma berkelanjutan benar urutannya dari About sampai Contact
- [x] Hover/sentuh card yang lama (bayangan membesar) tetap bekerja di atas gaya baru

**Audit note:** Paket card live (75a3dd0) + review fixes (246b1ac, f4048b2): hover lama kembali, garis fokus via frame (termasuk Skills), tilt deterministik bergantian.
