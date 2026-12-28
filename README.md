# Sate Ayam Gempol: Template Website dan Manajemen Warung Sate Ayam (React)

Template website warung sate ayam untuk pelanggan (landing page) ditambah panel admin untuk pemilik dan staf (halaman masuk + dasbor) berbasis **React 19**, **Vite**, **React Router**, **Tailwind CSS v4**, dan **Three.js**.
Seluruhnya statis (Single Page Application): tidak butuh server backend maupun database. Data di dalam template adalah **data contoh (dummy)** yang bisa Anda ganti dengan data dari API Anda sendiri.

Fitur utama:

- Landing page usaha untuk pelanggan: hero dengan visual 3D bungkus sate, menu bertab dengan baki pesanan, foto, spanduk berkibar untuk pesanan acara, ulasan, lokasi dan jam buka, tanya jawab; visual 3D ringan (dimuat setelah halaman siap, otomatis berhenti saat tidak terlihat).
- Halaman masuk, daftar, dan lupa kata sandi (tampilan saja).
- Panel admin dengan papan antrean pesanan, grafik, halaman Produksi Tusukan, Penjualan Harian, Stok Bumbu Kacang, Pesanan Acara, dan Laporan Mingguan; sidebar yang bisa diciutkan (desktop) dan menu laci (ponsel), grafik, tabel dengan pencarian/urutan/halaman, form di modal, notifikasi.
- Mode **terang / gelap / ikuti sistem**, tersimpan di browser tanpa kedipan saat halaman dibuka.
- Dua bahasa: **Indonesia** (bawaan) dan **Inggris**.
- Format Rupiah dan tanggal Indonesia.
- Font dan ikon tersimpan lokal (tanpa CDN), Content Security Policy ketat.

## Kebutuhan

- Node.js **20.19 atau lebih baru** (disarankan versi LTS terbaru) dan npm.

## Memulai

```bash
npm ci            # pasang dependency persis sesuai package-lock.json
npm run dev       # jalankan server pengembangan, alamatnya tampil di terminal (port 5173)
```

Perintah lain:

| Perintah | Kegunaan |
| --- | --- |
| `npm run build` | Membuat situs statis siap unggah di folder `build/` |
| `npm run preview` | Mencoba hasil build secara lokal |

## Struktur singkat

```
index.html                  kerangka HTML + Content Security Policy
src/app.css                 warna, font, radius (token desain)
src/main.jsx                titik masuk React
src/App.jsx                 daftar rute (React Router)
src/lib/i18n/id.json        teks Bahasa Indonesia
src/lib/i18n/en.json        teks Bahasa Inggris
src/lib/components/         Button, Card, Badge, Input, Select, Modal, Drawer, DataTable, dll.
src/lib/charts/kit.jsx      grafik SVG: sparkline, batang, cincin, area, heatmap, donat
src/lib/layout/             sidebar, navbar, breadcrumb, tombol tema & bahasa
src/lib/three/scenes/       adegan 3D pada landing page
src/lib/data/sate.js        data contoh warung (menu, antrean, stok, pesanan acara)
src/lib/data/dummy.js       generator data acak berbenih
src/lib/config/nav.js       menu sidebar
src/routes/                 halaman (Landing, auth/, dashboard/)
static/                     file statis (favicon, skrip tema)
```

## Kustomisasi

### Warna

Palet: primer oranye bara `oklch(0.72 0.18 55)`, aksen hijau limau `oklch(0.85 0.17 120)`, latar putih murni. Semua warna ada di `src/app.css`:

- `--color-primary-50` sampai `950` dan `--color-accent-50` sampai `950` di blok `@theme`: skala warna utama dan aksen (format `oklch`).
- Blok `:root` (mode terang) dan `.dark` (mode gelap): warna latar, permukaan, garis, teks, dan warna utama yang dipakai komponen.

Komponen memakai kelas seperti `bg-surface`, `text-fg`, `text-muted`, `bg-primary`, sehingga mengganti token cukup untuk mengubah seluruh tampilan, termasuk mode gelap.

### Font

Font (Unbounded untuk judul, Outfit untuk isi) dipasang dari paket `@fontsource-variable/*` dan dideklarasikan lewat `@font-face` di `src/app.css` (hanya file woff2 subset latin). Untuk mengganti, pasang font lain
(`npm i -E @fontsource-variable/nama-font`), ubah blok `@font-face`, lalu ubah `--font-sans` / `--font-display`.

### Bahasa & teks

Semua teks antarmuka ada di `src/lib/i18n/id.json` dan `en.json` (struktur kuncinya harus sama). Di komponen, teks dipanggil dengan
`t('kunci.bertitik')` dari `src/lib/i18n/index.js`. Bahasa bawaan diatur oleh `DEFAULT_LOCALE` di file yang sama.

### Menu & halaman

- Tambah halaman dasbor: buat komponen baru di `src/routes/dashboard/NamaHalaman.jsx`, lalu daftarkan di `src/App.jsx`
  dengan `<Route path="/dashboard/nama-halaman" element={<NamaHalaman />} />` (tulis path lengkap).
- Tambahkan ke menu di `src/lib/config/nav.js`, lalu tambahkan teks menunya di kedua file bahasa.
- Untuk link internal gunakan `link('/dashboard/nama-halaman')` dari `src/lib/utils/paths.js` bersama komponen `AppLink` atau `Button href`,
  agar tetap benar bila situs dipasang di sub-folder.

### Foto

Foto contoh ada di `static/photos/` (lisensi Pixabay, kredit di `static/photos/CREDITS.txt`). Ganti dengan foto warung Anda sendiri dengan nama file yang sama (ukuran 1280 px dan versi `-800`).

### Data

Data contoh dibuat oleh `src/lib/data/sate.js` (dibantu `src/lib/data/dummy.js`). Ganti dengan data dari API Anda (mis. `fetch` di dalam `useEffect`, atau pustaka pengambil data pilihan Anda).
Jika memanggil API di domain lain, tambahkan domain tersebut ke `connect-src` pada meta Content Security Policy di `index.html`.

### Visual 3D

Adegan 3D ada di `src/lib/three/scenes/bungkus.js` (hero) dan `kain.js` (spanduk) dan dipasang lewat komponen `ThreeCanvas`. Komponen ini memuat Three.js hanya setelah halaman siap,
membatasi resolusi, berhenti saat tidak terlihat, menghormati pengaturan "kurangi animasi", dan menampilkan gambar pengganti bila perangkat tidak mendukung WebGL.

## Build & deploy

```bash
npm run build
```

Isi folder `build/` bisa diunggah ke hosting statis apa pun (Nginx, Apache, Netlify, Vercel, Cloudflare Pages, GitHub Pages, dll.).

- Situs dipasang di **sub-folder** (mis. `domain-anda.com/aplikasi/`)? Build dengan `BASE_PATH=/aplikasi npm run build`.
- Setiap rute di `src/App.jsx` ikut dibuatkan `nama-halaman/index.html`. Untuk alamat lain, arahkan server ke `200.html` (salinan `index.html`) supaya React Router yang menanganinya.

Contoh Nginx:

```nginx
location / {
    try_files $uri $uri/ /200.html;
}
```

## Catatan keamanan

Template ini menyertakan Content Security Policy lewat meta tag di `index.html` (tanpa skrip inline). Jika Anda menambahkan skrip, font, gambar, atau API dari domain lain,
tambahkan domain tersebut ke direktif yang sesuai. Jangan menyimpan kunci API rahasia di kode frontend.
Saat `npm run dev`, meta CSP dilepas otomatis karena fitur muat ulang cepat React membutuhkan skrip inline; hasil build tetap memakai CSP.

## Lisensi

Lihat `LICENSE.txt`. Singkatnya: boleh dipakai untuk proyek pribadi maupun proyek klien, **tidak boleh** dijual ulang atau dibagikan ulang sebagai template.

© SumberDev
