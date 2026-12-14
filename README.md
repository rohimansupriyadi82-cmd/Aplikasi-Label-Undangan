# Aplikasi Cetak Label Undangan, Label Buku Tulis & Label Umum

Aplikasi web (tanpa server) untuk mencetak label Tom & Jerry 103 (64 x 32 mm, 12 label per lembar) dan ukuran label lain lewat profil kertas.

## Fitur
- **Label Undangan** dan **Label Buku Tulis** (desain karakter atau tema, logo/desain sendiri, paket mapel).
- **Label Umum**: inventaris/barang, buku perpustakaan/paket, nama (loker, rak, tas, botol), amplop/surat. Ada QR code atau barcode (Code 128), nomor kode otomatis, jumlah salinan, dan impor dari data siswa.
- **Daftar Hadir / Daftar Tamu** dan **Kartu Nama** (85 x 54 mm dengan QR) dari data yang sama.
- **Impor Excel langsung dari Dapodik** (baris judul kolom dicari otomatis; kolom Nama, JK, Alamat, Rombel Saat Ini terbaca).
- Pilih data **per kelas**, rapikan nama, dan peringatan nama bermasalah (spasi ganda, angka, huruf kapital janggal, nama mirip).
- **Tandai posisi label terpakai** pada lembar bekas, preview bernomor.
- **Profil kertas** siap pakai dan buatan sendiri, kalibrasi printer, ekspor PDF.
- **Cadangan dan pemulihan** seluruh pengaturan dan data (file .json).

## Cara pakai
- **Lokal:** buka `index.html` dengan Chrome/Edge (klik dua kali). Semua file harus tetap dalam satu folder.
- **GitHub Pages:** unggah seluruh isi folder ini ke akar repository (semua file sejajar dengan `index.html`), lalu Settings > Pages > Deploy from a branch (main, folder `/root`).

## Berkas
- `index.html` - kerangka halaman; `style.css` - tampilan; `fonts.css` - daftar font lokal
- `app.js` - logika utama; `extra.js` - Label Umum, Daftar Hadir, Kartu Nama, posisi label
- `data-karakter-laki.js`, `data-karakter-perempuan.js` - gambar desain karakter (data URI)
- `xlsx.full.min.js` (SheetJS, Apache-2.0), `jspdf.umd.min.js` (jsPDF, MIT), `qrcode.js` (qrcode-generator, MIT), `JsBarcode.all.min.js` (JsBarcode, MIT)
- `*.woff2` - font lokal (SIL Open Font License)

Data impor, pengaturan, kalibrasi, dan desain sendiri disimpan di localStorage browser masing-masing. Unduh cadangan dari Pengaturan sebelum membersihkan cache.
