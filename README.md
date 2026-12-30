# Website CV Tali Tera (`talitera.com`)

Website profil, etalase jurnal ilmiah, layanan penerbitan buku cetak fisik, katalog toko buku kantor, serta pelatihan & verifikasi sertifikat untuk **CV Tali Tera** (frontend-only).

## Teknologi
- Vite + React 18 + TypeScript (Strict Mode)
- Tailwind CSS v3
- React Router v6
- Lucide React

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Untuk membangun bundel produksi:

```bash
npm run build
npm run preview
```

## Kustomisasi Data & Konfigurasi
Seluruh konfigurasi utama dan data dummy terpusat pada folder berikut:
- `src/config/site.ts` — nama perusahaan, nomor WhatsApp, alamat kantor, jam operasional, email, legalitas placeholder, dan URL portal OJS (`https://jsp.talitera.com`).
- `src/data/journals.ts` — daftar etalase jurnal aktif.
- `src/data/books.ts` — katalog buku cetak fisik beserta spesifikasi (ISBN, ukuran, halaman, jenis sampul, kertas, berat gram, stok kantor).
- `src/data/trainings.ts` — jadwal pelatihan daring/luring, silabus, narasumber, dan biaya.
- `src/data/certificates.ts` — data dummy pengecekan nomor sertifikat (contoh: `TT-2026-001`).
- `src/data/publishingPackages.ts` — alur terbit 5 langkah, 3 paket penerbitan, dan tabel perbandingan.

## Catatan Bisnis
1. **Penerbitan Jurnal**: Tidak ada formulir submit artikel di situs ini. Seluruh proses submission berjalan terpisah di `https://jsp.talitera.com`.
2. **Penerbitan Buku**: Hanya melayani buku cetak fisik (belum menerima e-book).
3. **Toko Buku**: Hanya menjual edisi cetak fisik (belum tersedia e-book). Pemesanan menggunakan pesan otomatis WhatsApp dengan pilihan **Ambil di Kantor** atau **Kirim via Ekspedisi**.
4. **Pelatihan**: Dilengkapi fitur **Cek Nomor Sertifikat** berbasis data dummy di sisi klien.
