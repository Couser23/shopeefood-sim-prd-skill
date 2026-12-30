# Changelog — ShopeeFood Checkout & Smart Voucher Simulator

Semua perubahan signifikan pada proyek `repo2` dicatat dalam dokumen ini dan diverifikasi terhadap `ACCEPTANCE-CRITERIA.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, `SKILL.md`, dan `PRD.md`.

## [v1.1.0] - 2026-12-30 (UX Iteration — Usability Testing Worksheet 13)

### Added

- **Pemilih Metode Pembayaran (`CheckoutView.jsx`, `mockData.js`, `OrderConfirmationModal.jsx`):** Pengguna kini dapat memilih metode pembayaran interaktif (**ShopeePay**, **Tunai / COD**, atau **Transfer Bank**) di halaman *checkout* dan pilihan tersebut ditampilkan secara jelas pada modal konfirmasi pesanan.
- **Thumbnail Foto Makanan (`FoodThumbnail.jsx`, `mockData.js`, `ExploreView.jsx`, `RestaurantMenuView.jsx`, `CheckoutView.jsx`):** Menambahkan URL foto makanan ringan (Unsplash) pada seluruh restoran dan item menu lengkap dengan *fallback* ilustrasi SVG agar tetap tampil rapi saat *offline*.
- **Toggle Dark Mode (`App.jsx`, `index.css`, dan seluruh header halaman):** Menambahkan tombol *Dark Mode* (ikon Bulan/Matahari) di header aplikasi dengan penyimpanan preferensi `localStorage` dan dukungan kelas `.dark` Tailwind CSS v4 agar nyaman digunakan di layar Laptop/PC maupun malam hari tanpa mengubah token warna `DESIGN-SYSTEM.md`.

### Changed

- **Perbaikan Gesekan Konflik Voucher Non-Stackable (`VoucherCard.jsx`, `CheckoutView.jsx`):** Menambahkan tombol aksi cepat **"Ganti ke Voucher Ini"** langsung pada peringatan *inline* (baik di dalam kartu voucher yang diklik maupun di banner peringatan atas) sehingga pengguna dapat langsung beralih dalam 1 klik dengan perbandingan nominal hemat yang transparan.

### Verified

- Logika kalkulasi *capping*, minimal belanja, *optimizer*, dan validasi *stacking* di `src/utils/voucherEngine.js` tetap utuh dan seluruh pengujian `AC-01`–`AC-05` lulus.
- `npm run build` selesai bersih tanpa error.

## [v1.0.0] - 2026-12-19

### Added

- Workflow deployment otomatis GitHub Pages pada `.github/workflows/deploy.yml` (build Vite ke `./dist` saat push ke `main` atau trigger manual).
- Fungsi `validateVoucherSelection()` di `src/utils/voucherEngine.js` sebagai validasi terpusat untuk mencegah *silent reset* saat terjadi konflik *non-stackable*.
- Implementasi lengkap aplikasi web React + Vite + Tailwind CSS dalam *mobile container* (`max-w-[420px] mx-auto min-h-screen`) meliputi:
  - **Eksplorasi & Budget Filter (`ExploreView.jsx`):** 5 restoran dummy, pencarian, preset budget, filter rentang harga min–max, serta label diskon transparan (`Diskon XX% • Maks. RpXX.XXX`).
  - **Menu & Keranjang (`RestaurantMenuView.jsx`):** Kontrol kuantitas *real-time* dan konfirmasi ramah saat berganti restoran.
  - **Smart Checkout (`CheckoutView.jsx`, `VoucherCard.jsx`):** Tombol **"Gunakan Kombinasi Termurah"**, badge `"Kombinasi Terbaik Aktif"`, peringatan konflik *inline* (`#D97706`), *accordion* voucher "Belum Memenuhi Syarat" dengan kekurangan nominal belanja spesifik, *toggle* Koin Shopee terintegrasi, dan ringkasan harga *Before–After*.
  - **Konfirmasi Pesanan (`OrderConfirmationModal.jsx`):** Ringkasan transaksi lengkap dan tombol **"Reset / Pesan Lagi"**.

### Changed

- Menyelaraskan seluruh *color tokens* di `src/index.css` dan komponen UI dengan `DESIGN-SYSTEM.md`: Primary (`#EE4D2D`), Primary Soft (`#FFF5F2`), Savings (`#059669`), Warning (`#D97706`), Surface (`#FFFFFF`), Background (`#F7F8FA`), Text Primary (`#111827`), dan Text Muted (`#6B7280`).
- Menyesuaikan *font family* ke `Inter, -apple-system, sans-serif`, radius kartu `rounded-xl` (`12px`), jarak antar kartu minimal `gap-3` (`12px`), padding `p-4` (`16px`), serta tombol *thumb zone* minimal `48px` (`min-h-[48px]`).
- Menyesuaikan hierarki 3 level tipografi pada `VoucherCard.jsx` (Nominal Hemat 16px Bold → Judul Voucher 14px SemiBold → Syarat Ringkas 12px Regular abu-abu).
- Menyesuaikan durasi *toast notification* menjadi `2.6 detik` (sesuai standar 2–3 detik di `INTERACTION-SPEC.md`), badge sticky bar menjadi `Total Hemat RpXX.XXX`, dan tombol reset modal menjadi **"Reset / Pesan Lagi"** (`AC-05`).

### Verified

- **AC-01:** Daftar restoran dummy, label diskon transparan dengan batas maksimal, filter rentang harga, dan keranjang *real-time* terpenuhi.
- **AC-02:** Tombol **"Gunakan Kombinasi Termurah"** memanggil `voucherEngine.js`, memperbarui total secara instan, dan menampilkan badge `"Kombinasi Terbaik Aktif"`.
- **AC-03:** Pergantian voucher tidak melakukan *silent reset*; konflik *non-stackable* menampilkan peringatan *inline* dengan perbandingan nominal hemat.
- **AC-04:** Kartu voucher menampilkan *real savings*, syarat minimal belanja, dan batas maksimal di depan; voucher yang belum memenuhi syarat terpisah dalam *accordion* beserta pesan kekurangan belanja.
- **AC-05:** *Sticky bottom checkout bar* menampilkan harga awal dicoret, harga final tebal, dan badge `Total Hemat` dekat **"Buat Pesanan"**, serta modal sukses dengan tombol **"Reset / Pesan Lagi"**.

## [v0.3.0] - 2026-11-22

### Added

- Halaman ringkasan pembayaran dengan perbandingan harga sebelum dan sesudah diskon.
- Modal konfirmasi pesanan berhasil dan tombol reset simulasi.

## [v0.2.0] - 2026-11-22

### Added

- Data dummy restoran, menu makanan, dan daftar voucher (makanan, gratis ongkir, koin).
- Logika kalkulasi voucher dan tombol kombinasi promo termurah di halaman checkout.

## [v0.1.0] - 2026-11-22

### Added

- Inisialisasi proyek web simulasi ShopeeFood.
- Penambahan dokumen `PRD.md` berdasarkan hasil Worksheet 1–8.
