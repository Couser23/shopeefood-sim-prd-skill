# Acceptance Criteria — ShopeeFood Checkout & Smart Voucher Simulator

Dokumen ini mendefinisikan kriteria kelulusan fungsional dan UX untuk seluruh fitur pada aplikasi `repo2` berdasarkan kebutuhan pengguna dari Worksheet 8 dan `PRD.md`.

## AC-01: Eksplorasi Menu & Transparansi Diskon Awal

- [ ] Daftar restoran dari `src/data/mockData.js` tampil lengkap dengan harga menu, estimasi ongkir, dan label diskon transparan yang mencantumkan batas maksimal potongan (contoh: `Diskon 50% • Maks. Rp10.000`).
- [ ] Pengguna dapat memfilter restoran/menu berdasarkan rentang harga (_budget filter_).
- [ ] Pengguna dapat menambah dan mengubah jumlah item ke keranjang belanja secara _real-time_.

## AC-02: Smart Auto-Apply Best Voucher (`voucherEngine.js`)

- [ ] Tersedia tombol satu klik **"Gunakan Kombinasi Termurah"** di halaman _checkout_.
- [ ] Saat tombol diklik, `voucherEngine.js` secara otomatis menghitung dan memasangkan kombinasi _voucher_ diskon makanan + gratis ongkir + Koin Shopee dengan potongan rupiah bersih terbesar.
- [ ] Total harga akhir langsung diperbarui tanpa memerlukan _reload_ halaman dan menampilkan indikator visual bahwa kombinasi terbaik sedang aktif.

## AC-03: Penanganan Konflik Voucher (_Non-Stackable_)

- [ ] Sistem tidak me-_reset_ pilihan _voucher_ pengguna secara diam-diam saat mengganti _voucher_ ongkir atau diskon makanan.
- [ ] Jika pengguna memilih kombinasi _voucher_ yang tidak dapat digabung, sistem menampilkan peringatan _inline_ yang jelas mengenai alasan konflik.

## AC-04: Transparansi Syarat di Awal (_Upfront Conditions_)

- [ ] Setiap kartu _voucher_ menampilkan nominal potongan rupiah bersih (_real savings_, misal `Hemat Rp10.000`), minimal belanja, dan batas maksimal potongan di bagian depan kartu.
- [ ] _Voucher_ yang belum memenuhi syarat dipisahkan ke bagian bawah (_collapsible/accordion_) beserta pesan kekurangan nominal belanja (misal: _"Tambah Rp5.000 lagi untuk pakai voucher ini"_).

## AC-05: Rincian Harga Before–After & Konfirmasi Pesanan

- [ ] Area _sticky bottom checkout bar_ menampilkan harga awal (dicoret), harga final (tebal), dan _badge_ `Total Hemat` tepat di dekat tombol **"Buat Pesanan"**.
- [ ] Mengklik **"Buat Pesanan"** membuka modal konfirmasi pesanan berhasil lengkap dengan ringkasan transaksi dan tombol **"Reset / Pesan Lagi"**.
