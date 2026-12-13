# Aplikasi Cetak Label Undangan & Label Buku Tulis

Aplikasi web (tanpa server) untuk mencetak label Tom & Jerry 103 (64 x 32 mm, 12 label per lembar).

## Cara pakai
- **Lokal:** buka `index.html` dengan Chrome/Edge (klik dua kali). Semua file harus tetap dalam satu folder.
- **GitHub Pages:** unggah seluruh isi folder ini ke repository, lalu Settings > Pages > Deploy from a branch (main, folder `/root`).

## Struktur
- `index.html` - kerangka halaman
- `css/style.css` - tampilan; `css/fonts.css` - daftar font lokal
- `js/app.js` - seluruh logika aplikasi
- `js/data-karakter-laki.js`, `js/data-karakter-perempuan.js` - gambar desain karakter (data URI)
- `js/vendor/` - SheetJS (baca/tulis Excel, Apache-2.0) dan jsPDF (PDF, MIT)
- `fonts/` - font lokal (SIL Open Font License)

Data impor, pengaturan, kalibrasi, dan desain sendiri disimpan di localStorage browser masing-masing.
