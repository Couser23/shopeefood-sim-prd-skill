# UX Specification — ShopeeFood Smart Checkout

## 1. Akar Masalah dari Riset (Worksheet 1–8)
Berdasarkan kuesioner terhadap 12 responden pengguna aktif ShopeeFood (Persona: **Dimas Pratama**, 21 tahun, mahasiswa), 5 dari 12 responden membatalkan pesanan (*cancel order*) di halaman *checkout* karena:
1. Potongan bersih sering lebih kecil dari klaim promo akibat *capping* tersembunyi.
2. Harus bongkar-pasang kombinasi *voucher* makanan, gratis ongkir, dan Koin Shopee secara manual.
3. Antarmuka daftar *voucher* terlalu menumpuk (*visual clutter*) dan mencampur *voucher* yang tidak bisa dipakai.

## 2. Alur Pengguna (*User Flow*) yang Diperbaiki
1. **Eksplorasi Transparan:** Pengguna memilih restoran dan menu sambil melihat label diskon beserta batas maksimal potongan secara eksplisit sejak awal.
2. **Checkout Ringkas:** Pengguna masuk ke halaman *checkout* yang hanya menyorot 3 informasi inti: Ringkasan Pesanan, Panel Promo Pintar, dan Rincian Harga *Before–After*.
3. **Optimasi Satu Klik:** Pengguna menekan **"Gunakan Kombinasi Termurah"** (atau memilih manual dengan panduan syarat di depan kartu) tanpa takut *voucher* saling me-*reset* diam-diam.
4. **Konfirmasi Yakin:** Pengguna melihat perbandingan Harga Awal (dicoret) vs Harga Final + `Total Hemat` sebelum menekan **"Buat Pesanan"**.

## 3. Pemetaan Kebutuhan UX ke Solusi UI
| Masalah Riset | Solusi UX pada `repo2` |
| :--- | :--- |
| Beban kognitif hitung manual | Tombol *Auto-Apply* "Gunakan Kombinasi Termurah" via `voucherEngine.js`. |
| Ekspektasi harga meleset | Tampilan *Before–After Price* & *real savings* rupiah di tiap kartu *voucher*. |
| *Visual clutter* daftar *voucher* | Pemisahan *voucher* valid vs tidak memenuhi syarat (*accordion*) + *whitespace* lega. |
| Lupa memakai Koin Shopee | Penyatuan *toggle* Koin Shopee di dalam satu panel ringkas bersama *voucher*. |
