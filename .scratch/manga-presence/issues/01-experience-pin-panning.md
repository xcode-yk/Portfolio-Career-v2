# 01: Experience pin panning (percontohan)

**What to build:** Di desktop (≥1024px) section Experience terkunci di layar saat dimasuki; scroll pengunjung menyapu perjalanan secara horizontal Biznet → Griya → Boombas (±100vh scroll per pemberhentian), pemberhentian tak aktif redup 55% dan menyusut 0,96×, garis rute horizontal terisi mengikuti sapuan dan simpul menyala saat pemberhentiannya aktif, video latar bergerak pelan berlawanan arah sapuan (±4%). Di HP Experience tetap tumpukan vertikal seperti sekarang.

**Blocked by:** None (can start immediately)

**Status:** done

- [x] Desktop: Experience ter-pin dan menyapu horizontal ketiga pemberhentian secara berurutan
- [x] Pemberhentian aktif terang penuh; dua lainnya redup 55% dan berskala 0,96
- [x] Rute horizontal terisi mengikuti kemajuan sapuan; simpul pemberhentian aktif menyala
- [x] Video latar bergeser ±4% berlawanan arah sapuan selama pin
- [x] HP (<1024px): tidak ada pin; tampilan dan animasi vertikal seperti sekarang
- [x] prefers-reduced-motion: tidak ada pin; semua pemberhentian tampil statis terbaca

**Audit note:** Pin panning live (6757eef) + review fixes (246b1ac): drift responsif ±4% + overscan horizontal.
