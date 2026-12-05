# 07: Contact

**What to build:** Final Chapter — Contact: panel penutup ala board Contact versi gelap (kota malam + gelombang sinyal), tombol WhatsApp dan Email, dan formulir kontak yang benar-benar berfungsi — termasuk menyelesaikan kendala FormSubmit (aktivasi dan/atau aturan Gmail-only) berdasarkan gejala yang dikonfirmasi user. Board versi gelapnya difinalkan di tiket ini.

**Blocked by:** 01 — Fondasi tema gelap + navigasi

**Status:** implemented di branch `tiket-07-contact` — SATU kriteria tertahan aktivasi FormSubmit oleh user (lihat catatan)

- [x] Visual board Contact versi dark theme dibuat dan dipakai sebagai acuan scene
- [x] Tombol WhatsApp membuka wa.me yang benar; tombol Email membuka mailto yang benar
- [ ] Form terkirim dan diterima di ryan.fahri03@gmail.com (dibuktikan dengan kiriman uji) — **BELUM: endpoint FormSubmit menolak semua kiriman karena form belum diaktivasi (bukti uji curl di catatan). Menunggu user mengklik tautan "Activate Form" di email dari FormSubmit.**
- [x] Pesan sukses/gagal pada form jelas bagi pengirim

**Catatan implementasi & audit (2026-12-05):**
- Footer menjadi Final Chapter: eyebrow "Final Chapter", judul "Contact" font Anton, latar scene `assets/contact/contact-scene.webp` (dari `bw-dark-scene-contact.webp` di manifest) + `contact-scene-portrait.webp` untuk mobile (dari `bw-dark-scene-contact-portrait.webp`), kartu + form dibungkus `.manga-panel` penutup. Lokasi & copyright tidak berubah. Fragmen dekoratif 夜の町へ diambil dari board yang disetujui user (di dalam layer aria-hidden).
- Diagnosis form (skill diagnosing-bugs): uji curl POST ke `https://formsubmit.co/ajax/ryan.fahri03@gmail.com`. Tanpa Referer: `{"success":"false","message":"Make sure you open this page through a web server..."}` (cek anti-spam). Dengan Referer situs live: `{"success":"false","message":"This form needs Activation. We've sent you an email containing an 'Activate Form' link..."}` → **akar masalah terkonfirmasi: form belum diaktivasi**, bukan bug kode. Uji ini memicu FormSubmit mengirim ulang email aktivasi ke ryan.fahri03@gmail.com.
- Bug sisi kode yang ditemukan & diperbaiki: kode lama hanya percaya `res.ok`, padahal FormSubmit menjawab HTTP 200 dengan `success:"false"` — pengunjung akan melihat "Message sent successfully" untuk pesan yang tidak pernah terkirim (sukses palsu). Sekarang body JSON diperiksa (`success === "true"`), pesan gagal jelas + tindakan lanjutan, kirim ganda dicegah (flag `sending` + tombol nonaktif), status memakai `role="status"` + `aria-live="polite"`, dan pesan server dicatat ke console untuk pemilik situs.
- Aturan Gmail-only dan alamat tujuan TIDAK diubah (keputusan user). Rekomendasi: pertimbangkan membuka form untuk semua alamat email agar calon klien non-Gmail tidak tertolak; pesan penolakannya kini mengarahkan ke WhatsApp.
- Langkah aktivasi untuk user: buka inbox ryan.fahri03@gmail.com → email dari FormSubmit ("Activate Form") → klik tautannya → kirim pesan uji dari website. Setelah itu kriteria form bisa dicentang dengan bukti kiriman uji.
- Audit: `npm run build` lolos, `node --check src/main.js` lolos, parser HTML bersih, server lokal: halaman + kedua aset scene HTTP 200, tautan wa.me/mailto terverifikasi di HTML tersaji. Review dua sumbu (code-review skill): Standards — tanpa pelanggaran keras; Spec — sesuai, dengan pengecualian dekorasi Jepang yang disengaja mengikuti board persetujuan user.
