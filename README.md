# ShopeeFood Checkout & Smart Voucher Simulator (PRD + UX Skill)

🌐 **Live Website (PRD + UX Skill):** [https://couser23.github.io/shopeefood-sim-prd-skill/](https://couser23.github.io/shopeefood-sim-prd-skill/)  
🔗 **Pembanding (PRD Only):** [https://couser23.github.io/shopeefood-sim-prd/](https://couser23.github.io/shopeefood-sim-prd/)

> Proyek ini merupakan prototipe web simulasi ShopeeFood yang dibangun menggunakan pendekatan **Vibe Coding (PRD + UX Skill)** dengan kelengkapan dokumen spesifikasi UX untuk memenuhi tugas akhir mata kuliah **Rekayasa Interaksi B**.

---

## 📁 Dokumen Spesifikasi Proyek

Seluruh dokumen pendukung pengembangan dan audit UX pada repository ini:

- [CHANGELOG.md](./CHANGELOG.md) — Riwayat versi dan perubahan kode
- [ACCEPTANCE-CRITERIA.md](./ACCEPTANCE-CRITERIA.md) — Kriteria kelulusan fitur (`AC-01` s.d. `AC-05`)
- [AGENTS.md](./AGENTS.md) — Panduan dan batasan kerja AI Coding Agent
- [DESIGN-SYSTEM.md](./DESIGN-SYSTEM.md) — Token warna, tipografi, dan aturan _spacing_
- [INTERACTION-SPEC.md](./INTERACTION-SPEC.md) — Spesifikasi _micro-interactions_, _toast_, dan _conflict state_
- [UX-SPEC.md](./UX-SPEC.md) — Alur pengguna (_user flow_) dan pemetaan solusi dari riset
- [SKILL.md](./SKILL.md) — Panduan UX Skill untuk reduksi _cognitive load_

---

## Product Requirements Document (PRD)

### 1. Informasi Proyek

- **Nama Produk:** ShopeeFood Checkout & Smart Voucher Simulator (Web Prototype — PRD + UX Skill)
- **Penyusun:** Pradipta Adiya Ananta (NIM: 202310370311362)
- **Mata Kuliah:** Rekayasa Interaksi B
- **Tujuan:** Membangun aplikasi web simulasi interaktif untuk menyelesaikan masalah beban kognitif (_cognitive load_) dan ekspektasi harga yang tidak sesuai (_broken expectation_) pada halaman checkout dan pemilihan voucher ShopeeFood.

### 2. Latar Belakang Masalah (Dari Riset UX Worksheet 1–8)

Berdasarkan riset terhadap 12 responden pengguna aktif ShopeeFood (mayoritas mahasiswa usia 19–25 tahun), ditemukan masalah utama pada tahap _checkout_:

1. **Ketidakjelasan Potongan Diskon:** Klaim promo (misal "Diskon 50%") sering tidak sesuai dengan potongan bersih karena batas maksimal (_capping_) tersembunyi.
2. **Konflik Penggabungan Voucher:** Pengguna harus mencoba-coba kombinasi voucher makanan, gratis ongkir, dan Koin Shopee secara manual; mengganti satu voucher sering me-reset voucher lainnya.
3. **Visual Clutter:** Daftar voucher terlalu menumpuk dan tetap menampilkan voucher yang tidak memenuhi syarat.
4. **Dampak:** Sebanyak 5 dari 12 responden memilih membatalkan pesanan (_cancel order_) saat melihat harga akhir meleset dari ekspektasi.

### 3. Target Pengguna (User Persona)

- **Nama Persona:** Dimas Pratama (21 tahun, Mahasiswa Anak Kos)
- **Tujuan:** Memesan makanan terdekat dengan cepat tanpa keluar kos dan mendapatkan total harga akhir termurah secara transparan.
- **Pain Points:** Bingung menghitung kombinasi voucher, kesal jika diskon tidak sesuai klaim, dan risih melihat antarmuka checkout yang padat.

### 4. Kebutuhan Fungsional & UX (Core Requirements)

Aplikasi simulasi ini berjalan di sisi _client_ (React + Vite + Tailwind CSS) menggunakan data _dummy_ restoran, menu, dan voucher.

#### A. Prioritas Tinggi (Wajib Ada)

1. **Halaman Eksplorasi & Keranjang (Simulasi Singkat):**
   - Daftar 3–5 restoran _dummy_ lengkap dengan menu, harga, ongkir, dan label diskon yang transparan (contoh: `Diskon 50% • Maks. Rp10.000`).
   - Fitur filter rentang harga (_custom budget filter_) dan tombol tambah ke keranjang.
2. **Smart Auto-Apply Best Voucher (Halaman Checkout):**
   - Tombol satu klik **"Gunakan Kombinasi Termurah"** yang otomatis menghitung dan memasangkan kombinasi voucher diskon makanan + gratis ongkir + Koin Shopee terbaik.
   - Indikator jelas mana voucher yang bisa digabung (_stackable_) dan mana yang tidak, tanpa me-reset pilihan pengguna secara diam-diam.
3. **Transparansi Syarat di Awal (_Upfront Conditions_):**
   - Setiap kartu voucher wajib menampilkan nominal potongan rupiah bersih (_real savings_, misal: `Hemat Rp10.000`), syarat minimal belanja, dan batas maksimal potongan secara tegas di bagian depan kartu.
   - Memisahkan voucher yang "Bisa Dipakai" dan "Belum Memenuhi Syarat" (bisa di-_collapse_/disembunyikan).
4. **Rincian Harga Before–After (_Transparent Price Summary_):**
   - Panel ringkasan pembayaran di dekat tombol "Buat Pesanan" yang menampilkan: Harga Awal (dicoret), Rincian Potongan Bersih (Voucher Makanan + Ongkir + Koin), Total Hemat (disorot), dan Harga Final yang jelas.

#### B. Prioritas Menengah

5. **Simulasi Konfirmasi Pesanan:**
   - Modal/halaman sukses setelah klik "Buat Pesanan" yang menampilkan ringkasan transaksi dan tombol "Reset / Pesan Lagi".

### 5. Batasan Teknis (_Tech Stack_)

- **Frontend:** React, Vite, JavaScript (ES6+ / JSX), Tailwind CSS.
- **Data & Logika:** `src/data/mockData.js` & `src/utils/voucherEngine.js` (dengan `validateVoucherSelection()` untuk validasi konflik _voucher_).
- **Deployment:** GitHub Actions & GitHub Pages.
- **Viewport:** _Mobile-first frame_ (`max-w-[420px]`) dengan _sticky bottom bar_ di area _thumb zone_.

---

## 📊 Perbandingan PRD Only vs PRD + UX Skill

| Aspek Penilaian                | Repo 1 (PRD Only)                                                                                            | Repo 2 (PRD + UX Skill)                                                                                                                                                                                                                           |
| :----------------------------- | :----------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Live Demo**                  | [shopeefood-sim-prd](https://couser23.github.io/shopeefood-sim-prd/)                                         | [shopeefood-sim-prd-skill](https://couser23.github.io/shopeefood-sim-prd-skill/)                                                                                                                                                                  |
| **Dokumen Acuan**              | Hanya `PRD.md`                                                                                               | `PRD.md` + `SKILL.md` + 5 file spesifikasi (`ACCEPTANCE-CRITERIA`, `AGENTS`, `DESIGN-SYSTEM`, `INTERACTION-SPEC`, `UX-SPEC`)                                                                                                                      |
| **Design System & Visual**     | Styling umum hasil generate AI tanpa token warna dan skala tipografi yang terkunci.                          | Menggunakan token warna terstandar (`#EE4D2D`, `#FFF5F2`, `#059669`, `#D97706`, `#F7F8FA`), font `Inter`, radius `rounded-xl`, dan _whitespace_ lega untuk mencegah _visual clutter_.                                                             |
| **Hierarki Kartu Voucher**     | Informasi judul, potongan, dan syarat tampil cenderung seragam sehingga pengguna tetap perlu membaca detail. | Menerapkan 3 level tipografi ketat: **Nominal Hemat (`16px` Bold `#059669`)** → **Judul (`14px` SemiBold)** → **Syarat (`12px` Muted)**; voucher tidak memenuhi syarat dipisahkan dalam _accordion_ dengan info kekurangan belanja (_shortfall_). |
| **Penanganan Konflik Voucher** | Pergantian voucher berisiko terjadi langsung tanpa umpan balik status konflik yang eksplisit.                | Menggunakan `validateVoucherSelection()` yang mencegah _silent reset_, menampilkan _inline warning_ untuk voucher _non-stackable_, serta _toast notification_ (2.6 detik).                                                                        |
| **Aksesibilitas & Thumb Zone** | Tombol aksi dan ringkasan harga mengikuti alur tampilan standar.                                             | _Sticky bottom checkout bar_ dengan tinggi tombol CTA minimal `48px`, perbandingan harga _before–after_ (harga coret vs harga final), dan _badge_ `Total Hemat RpXX.XXX` tepat di sebelah tombol bayar.                                           |
| **Verifikasi Kualitas**        | Pengecekan manual di browser.                                                                                | Seluruh kriteria `AC-01` s.d. `AC-05` terverifikasi otomatis pada `voucherEngine.js` (_capping_, _optimizer_, _non-stackable_, dan _shortfall_).                                                                                                  |

### Perbandingan Tampilan (_Screenshot_)

|                   Repo 1 (PRD Only)                   |                Repo 2 (PRD + UX Skill)                |
| :---------------------------------------------------: | :---------------------------------------------------: |
| _(<img width="791" height="863" alt="image" src="https://github.com/user-attachments/assets/fc3db3f7-91ea-43c7-8f5c-7c56c83b9cf9" />
)_ | _(<img width="422" height="1001" alt="image" src="https://github.com/user-attachments/assets/c462d012-4637-44a6-9612-16a1a13457e0" />
)_ |

---

## Cara Menjalankan Secara Lokal

```bash
npm install
npm run dev
```
