# AGENTS.md — Panduan Kerja AI Coding Agent

## 1. Konteks Proyek

Aplikasi ini adalah prototipe web simulasi **ShopeeFood Checkout & Smart Voucher Simulator** untuk mata kuliah Rekayasa Interaksi (UX), bertujuan mengurangi _cognitive load_ dan _broken expectation_ pada proses _checkout_ berdasarkan riset 12 responden pengguna.

## 2. Tech Stack & Struktur Kode

- **Framework:** React (ES6+ / JSX) + Vite
- **Styling:** Tailwind CSS (`src/index.css`)
- **Data & Logika:** Client-side only menggunakan `src/data/mockData.js` dan `src/utils/voucherEngine.js` (tanpa backend/database eksternal).
- **Komponen Utama:** `src/App.jsx` dan `src/main.jsx`.

## 3. Aturan Wajib untuk AI Agent

1. **Baca Spesifikasi Sebelum Coding:** Setiap perubahan UI atau logika wajib merujuk pada `PRD.md`, `SKILL.md`, `UX-SPEC.md`, `DESIGN-SYSTEM.md`, dan `INTERACTION-SPEC.md`.
2. **Jangan Merusak Logika Kalkulasi:** Perubahan pada tampilan di `App.jsx` tidak boleh mengubah akurasi perhitungan _capping_ diskon, syarat minimal belanja, dan validasi _stacking_ di `src/utils/voucherEngine.js`.
3. **Prioritaskan Mobile-First:** Semua layout harus tetap rapi di dalam container mobile (`max-w-[420px]`) agar menyerupai aplikasi mobile ShopeeFood.
4. **Update Dokumentasi:** Setiap penambahan fitur atau perbaikan bug wajib dicatat di `CHANGELOG.md` dan diverifikasi terhadap `ACCEPTANCE-CRITERIA.md`.
