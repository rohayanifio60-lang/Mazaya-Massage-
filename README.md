# Mazaya Massage

Website resmi layanan pijat panggilan 24 jam di Jakarta dengan tampilan elegan, navigasi intuitif, mode gelap/terang, dukungan dwibahasa (**Indonesia / English**), optimasi SEO, serta integrasi pemesanan langsung ke WhatsApp resmi (`081401610376`).

> **Catatan:** Daftar harga tidak ditampilkan secara publik di halaman web. Seluruh informasi tarif dikonfirmasi secara transparan melalui admin resmi WhatsApp beserta katalog foto terapis yang tersedia.

## Fitur Utama

- **Logo Monogram Kreatif (`MZY`)**: Ikon vektor khusus di header, footer, dan favicon (`public/favicon.svg`).
- **5 Layanan Unggulan**:
  - Body Massage
  - Body Massage & Totok Wajah
  - Body Massage & Scrub
  - Massage Vitalitas
  - Massage Body to Body
- **Cakupan 4 Wilayah Jakarta (Gratis Transportasi)**:
  - Jakarta Pusat
  - Jakarta Selatan
  - Jakarta Utara
  - Jakarta Timur
- **Bebas Pilih Foto Terapis**: Alur permintaan katalog foto langsung via WhatsApp sebelum terapis diberangkatkan.
- **10 Artikel Kesehatan & Relaksasi**: Dilengkapi filter kategori dan modal pembaca artikel lengkap dalam bahasa Indonesia & Inggris.
- **FAQ Interaktif**: Dilengkapi kolom pencarian langsung, filter kategori dengan jumlah pertanyaan, dan animasi akordeon.
- **Formulir Pemesanan WhatsApp**: Validasi input otomatis, pratinjau pesan siap kirim, tombol salin pesan, dan tautan langsung ke `https://wa.me/6281401610376`.
- **Dwibahasa (ID / EN) & Mode Gelap / Terang**: Preferensi disimpan otomatis di `localStorage`.
- **Kontrol Mengambang Pojok Kanan Bawah**: Tombol WhatsApp resmi dan tombol kembali ke atas halaman (*back to top*).
- **SEO Optimal**: Metadata `<title>`, `<meta name="description">`, OpenGraph, Twitter Card, `favicon.svg`, serta data terstruktur Schema.org (`HealthAndBeautyBusiness` & `FAQPage`).

## Teknologi

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4 (`@custom-variant dark`)
- Lucide React Icons
- Node built-in test runner (`node:test`) melalui `tsx`

## Menjalankan Secara Lokal

Pastikan Node.js versi **22+** sudah terpasang.

```bash
# 1. Pasang dependensi
npm install

# 2. Jalankan server pengembangan (port 3000)
npm run dev

# 3. Pemeriksaan TypeScript
npm run lint

# 4. Jalankan unit test logika inti
npx tsx --test src/utils/appLogic.test.ts

# 5. Build produksi ke folder dist/
npm run build

# 6. Pratinjau hasil build produksi
npm run preview
```

## Struktur Proyek

```text
├── .github/workflows/
│   ├── ci.yml                 # GitHub Actions (lint, test, & build otomatis)
│   └── deploy.yml             # Deploy otomatis hasil build dist/ ke GitHub Pages
├── public/
│   ├── .nojekyll              # Nonaktifkan Jekyll di GitHub Pages
│   └── favicon.svg            # Favicon monogram MZY
├── src/
│   ├── assets/images/         # Aset fotografi lokal
│   ├── components/            # Header, Hero, Services, Areas, Articles, FAQ, Booking, Footer, Logo, FloatingControls
│   ├── data/content.ts        # Seluruh konten dwibahasa ID/EN
│   ├── types/mazaya.ts        # Definisi tipe TypeScript
│   ├── utils/
│   │   ├── booking.ts         # Validasi & pembuat pesan/URL WhatsApp
│   │   ├── filters.ts         # Filter artikel & pencarian FAQ
│   │   └── appLogic.test.ts   # Unit test logika aplikasi
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html                 # SEO meta tags, font, dan Schema.org JSON-LD
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Upload & Deploy di GitHub Pages

1. Inisialisasi repositori dan unggah ke GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Mazaya Massage website"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO_NAME.git
   git push -u origin main
   ```
2. **Aktifkan GitHub Pages melalui GitHub Actions (penting agar tidak layar putih):**
   - Buka repositori Anda di GitHub → **Settings** → **Pages**.
   - Pada bagian **Build and deployment → Source**, pilih **GitHub Actions** (jangan pilih *Deploy from a branch*, karena browser tidak bisa menjalankan file mentah `/src/main.tsx`).
   - Buka tab **Actions** → pilih **Deploy to GitHub Pages** → tunggu hingga centang hijau (bila belum berjalan otomatis, klik **Run workflow**).
3. Workflow `.github/workflows/ci.yml` akan otomatis memverifikasi TypeScript, unit test, dan build produksi baik dengan `package-lock.json` (`npm ci`) maupun tanpa lockfile (`npm install`).
4. Proyek sudah dikonfigurasi dengan `base: './'` sehingga file JS, CSS, favicon, dan gambar tetap tampil normal baik di subfolder GitHub Pages (`https://USERNAME.github.io/REPO_NAME/`) maupun di **Vercel** / **Netlify** (perintah build: `npm run build`, direktori output: `dist`).

## Kontak Resmi

- **WhatsApp (24 Jam)**: `081401610376`
- **Area Layanan**: Jakarta Pusat · Jakarta Selatan · Jakarta Utara · Jakarta Timur
