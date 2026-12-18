# Interaction Specification — Micro-Interactions & States

Dokumen ini mengatur perilaku interaktif aplikasi untuk memenuhi prinsip *Visibility of System Status* dan mencegah kesalahan pengguna (*Error Prevention*).

## 1. Interaksi Tombol "Gunakan Kombinasi Termurah"
- **Trigger:** Pengguna menekan tombol optimasi promo di halaman *checkout*.
- **Behavior:** `voucherEngine.js` mengevaluasi seluruh kombinasi valid (voucher makanan + ongkir + koin), memilih potongan bersih tertinggi, dan memperbarui state React secara instan.
- **Feedback:** Muncul *badge* `"Kombinasi Terbaik Aktif"`, perubahan angka harga terlihat langsung pada *sticky bar*, dan muncul *toast notification* singkat (durasi 2–3 detik).

## 2. Interaksi Pemilihan Voucher Manual & Konflik
- **Valid Selection:** Kartu *voucher* berubah border menjadi `#EE4D2D` dengan latar `#FFF5F2` dan ikon centang aktif.
- **Conflict State (*Non-Stackable*):** Jika pengguna memilih *voucher* yang bentrok dengan *voucher* lain yang sudah aktif, sistem tidak menghapus diam-diam, melainkan menampilkan *inline alert* yang menjelaskan *voucher* mana yang tergantikan.
- **Ineligible State:** *Voucher* yang belum memenuhi syarat minimal belanja dinonaktifkan (*disabled*) di dalam bagian *accordion* terpisah dengan keterangan kekurangan nominal belanja.

## 3. Interaksi Toggle Koin Shopee
- **Behavior:** *Toggle* diletakkan di area ringkas yang sejajar dengan ringkasan potongan *voucher* agar tidak terlewat sebelum menekan tombol bayar.
- **Feedback:** Mengaktifkan *toggle* langsung memotong harga final secara *real-time* dan memperbarui nominal `Total Hemat`.

## 4. Modal Konfirmasi & Reset
- **Success State:** Menekan **"Buat Pesanan"** memunculkan modal ringkasan pesanan (item, total hemat, harga final) dengan tombol **"Pesan Lagi"** untuk mengembalikan state keranjang ke kondisi awal.
