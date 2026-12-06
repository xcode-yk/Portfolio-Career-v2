# 02: Kerangka urutan zoom-out

**What to build:** Urutan pembuka baru di halaman prototipe proto-hero: layar welcome di level jalan desa (latar foto zoom-in yang di-blur) → klik/tekan Enter/sentuh → kamera mundur (zoom-out) ke gambar lebar seluruh desa → berhenti sebagai hero. Mesin gerak dibangun ulang hanya dengan transform + opacity; blur tidak dianimasikan (layer blur terpisah yang memudar) agar gerakan mulus di tablet.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Welcome tampil di atas foto zoom-in blur dengan teks sambutan + "press Enter"
- [ ] Pemicu klik, Enter, dan sentuh semuanya menjalankan urutan
- [ ] Zoom-out berhenti tepat di gambar lebar sebagai hero
- [ ] Tidak ada animasi filter blur; hanya transform + opacity yang bergerak
- [ ] prefers-reduced-motion melompat langsung ke hero
