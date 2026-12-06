# 01: Klip tes Jalan A — zoom-out generate

**What to build:** Satu klip video hasil image-to-video dari foto zoom-in desa yang sudah dibersihkan simbolnya, dengan gerakan kamera mundur (zoom-out) dan seluruh desa hidup selama gerakan. Diakhiri vonis tertulis: seberapa jauh frame akhir melenceng dari foto zoom-out asli user dan apakah ada morphing/meleleh di tengah jalan. Vonis ini memutuskan rute tiket 04 (A = video murni, B = zoom kode + video desa hidup).

**Blocked by:** None (can start immediately)

**Status:** done — vonis: Jalan A GAGAL, rute B menang

- [x] Klip tergenerate dari foto zoom-in bersih (bukan foto ber-simbol)
- [x] Frame awal, tengah, dan akhir klip diekstrak dan dilihat langsung
- [x] Vonis tertulis: drift frame akhir vs foto zoom-out asli + ada/tidak morphing

**Vonis (2026-12-06, dari frame awal/tengah/akhir yang dilihat langsung):** Jalan A gagal total, lebih buruk dari perkiraan. (1) Frame awal klip BUKAN foto zoom-in user — generator mengarang scene pasar lain dari nol. (2) Klip BERWARNA penuh, bukan manga hitam-putih. (3) Generator justru MENAMBAH wajah Hokage di tebing + simbol daun di bendera — persis yang user cabut. (4) Frame akhir adalah desa lain, nol kemiripan dengan foto zoom-out user. Kesimpulan: generator tidak bisa dipercaya untuk gerakan kamera besar dari foto user. Tiket 04 berjalan dengan **rute B**: zoom-out dari kode di antara dua foto persis user + foto lebar dianimasikan video dengan kamera diam & hidup halus (abu-abu dipaksa via filter saat encode, seperti paket video sebelumnya).
