# Skill: Mobile Food-Delivery UI/UX & Cognitive-Load Reduction

## Peran & Standar Desain

Saat membangun antarmuka dari `PRD.md`, terapkan prinsip _Human-Centered Design_ dan _Mobile UX Best Practices_ berikut secara ketat:

1. **Mobile-First Frame & Visual Hierarchy:**
   - Bungkus aplikasi dalam _mobile container_ (`max-w-[420px] mx-auto min-h-screen shadow-xl`) dengan _sticky bottom checkout bar_ agar tombol aksi utama selalu terjangkau ibu jari (_thumb zone_).
   - Gunakan palet warna khas layanan pesan-antar makanan modern: aksen utama Oranye Hangat (`#EE4D2D`), latar belakang abu-abu sangat muda (`#F7F8FA`), kartu putih bersih (`#FFFFFF`), dan warna hijau emerald (`#059669`) khusus untuk menyorot nominal penghematan (_Total Hemat_).

2. **Decluttering & Whitespace:**
   - Hindari _visual clutter_. Berikan jarak antar kartu minimal `12px–16px` (`gap-3` / `gap-4`) dan padding dalam kartu `16px` (`p-4`).
   - Gunakan maksimal 3 level ukuran tipografi per kartu (Judul Tebal, Nominal Hemat Menyolok, Syarat Ringkas abu-abu).

3. **Micro-Interactions & System Feedback (Visibility of System Status):**
   - Saat tombol **"Gunakan Kombinasi Termurah"** ditekan, berikan umpan balik visual instan (animasi transisi angka harga, badge `"Kombinasi Terbaik Aktif"`, dan _toast notification_ singkat).
   - Jika pengguna mengganti voucher secara manual yang menyebabkan konflik (_non-stackable_), tampilkan peringatan inline yang ramah (bukan langsung menghapus tanpa kabar).
   - Kartu voucher yang tidak memenuhi syarat minimal belanja harus otomatis dipindahkan ke bagian bawah yang dapat dibuka/tutup (_accordion_), dengan keterangan spesifik kekurangan belanja (misal: _"Tambah Rp5.000 lagi untuk pakai voucher ini"_).

4. **Transparent Before-After Pricing:**
   - Selalu tampilkan perbandingan harga sebelum diskon (teks dicoret) berdampingan dengan harga akhir (teks tebal besar) dan pil badge `"Hemat RpXX.XXX"` tepat di sebelah tombol **"Buat Pesanan"**.
