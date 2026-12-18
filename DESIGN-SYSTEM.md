# Design System — ShopeeFood Smart Checkout

Panduan visual ini digunakan pada `src/index.css` dan komponen React (`src/App.jsx`) untuk menjaga konsistensi tampilan dan menghindari *visual clutter*.

## 1. Palet Warna (Color Tokens)
| Peran | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| **Primary Brand** | `#EE4D2D` | Tombol CTA utama (*Buat Pesanan*, *Gunakan Kombinasi Termurah*), aksen aktif. |
| **Primary Soft** | `#FFF5F2` | Latar belakang *badge* promo aktif dan *highlight* kartu *voucher* terpilih. |
| **Savings / Success** | `#059669` | Teks dan *badge* nominal penghematan (`Total Hemat RpXX.XXX`) serta status valid. |
| **Warning / Conflict** | `#D97706` | Peringatan *inline* ketika *voucher* tidak bisa digabung (*non-stackable*). |
| **Surface / Card** | `#FFFFFF` | Latar belakang kartu menu, kartu *voucher*, dan *sticky bottom bar*. |
| **Background** | `#F7F8FA` | Latar belakang utama halaman di dalam *mobile frame*. |
| **Text Primary** | `#111827` | Judul restoran, nama menu, harga final. |
| **Text Muted** | `#6B7280` | Harga dicoret, syarat minimal belanja, label sekunder. |

## 2. Tipografi & Hirarki
- **Font Family:** System Sans-Serif (`Inter`, `-apple-system`, `sans-serif`).
- **Aturan 3 Level per Kartu:** Setiap kartu *voucher* maksimal menggunakan 3 ukuran teks:
  1. **Nominal Hemat (Bold, 16px–18px)** — fokus visual utama.
  2. **Judul Voucher (SemiBold, 14px)** — konteks jenis promo.
  3. **Syarat Ringkas (Regular, 12px, abu-abu)** — minimal belanja & batas maksimal potongan.

## 3. Layout & Spacing
- **Viewport Frame:** `max-w-[420px] mx-auto min-h-screen` dengan bayangan halus di layar desktop.
- **Whitespace:** Jarak antar kartu minimal `12px` (`gap-3`), padding dalam kartu `16px` (`p-4`), border radius kartu `12px` (`rounded-xl`).
- **Thumb Zone:** Tombol konfirmasi pembayaran diletakkan pada *sticky bottom bar* setinggi minimal `48px` agar mudah dijangkau ibu jari.
