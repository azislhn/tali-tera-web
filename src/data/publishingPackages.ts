import type { PublishingFeatureRow, PublishingPackage } from '../types';

export const publishingSteps = [
  {
    step: '01',
    title: 'Pengajuan Draf & Sinopsis',
    description:
      'Penulis mengirimkan sinopsis, daftar isi, dan contoh bab buku fisik melalui formulir pengajuan atau WhatsApp redaksi. Kami tidak menerima naskah khusus e-book.',
  },
  {
    step: '02',
    title: 'Telaah Redaksi & Penawaran Paket',
    description:
      'Tim redaksi menilai kelengkapan naskah, kesesuaian genre, serta mengusulkan paket cetak (Mandiri, Standar, atau Premium) beserta estimasi jadwal.',
  },
  {
    step: '03',
    title: 'Penyuntingan, Tata Letak & Desain Sampul',
    description:
      'Naskah melalui tahap penyuntingan bahasa (EYD V), tata letak isi standar buku cetak, dan perancangan sampul depan-punggung-belakang.',
  },
  {
    step: '04',
    title: 'Persetujuan Pracetak & Pengurusan ISBN',
    description:
      'Setelah penulis menyetujui draf pracetak (dummy proof), penerbit mengurus nomor ISBN resmi cetak beserta barcode dan data katalog terbitan.',
  },
  {
    step: '05',
    title: 'Proses Cetak & Pengiriman Buku Fisik',
    description:
      'Buku dicetak sesuai jumlah paket, melalui kontrol kualitas fisik, lalu siap diambil di kantor CV Tali Tera atau dikirim via ekspedisi.',
  },
];

export const publishingPackages: PublishingPackage[] = [
  {
    id: 'mandiri',
    name: 'Mandiri',
    tagline: 'Untuk naskah matang yang siap cetak hemat',
    priceLabel: 'Mulai Rp 1.450.000',
    estimatedDays: '18 – 25 hari kerja',
    copiesIncluded: '5 eksemplar cetak',
    description:
      'Cocok bagi penulis, mahasiswa, atau dosen yang sudah menyiapkan naskah rapi dan ingin fokus pada legalitas ISBN cetak serta hasil produksi bersih.',
    features: [
      { label: 'Format terbitan', value: 'Buku cetak fisik (belum melayani e-book)' },
      { label: 'Pengurusan ISBN & Barcode cetak', value: true },
      { label: 'Penyuntingan bahasa (proofreading)', value: 'Ringan (salah ketik)' },
      { label: 'Tata letak isi standar (maks. 200 hlm)', value: true },
      { label: 'Desain sampul', value: '1 konsep dasar' },
      { label: 'Bukti cetak fisik', value: '5 eksemplar' },
      { label: 'Pajang di katalog toko kantor', value: 'Opsional' },
    ],
  },
  {
    id: 'standar',
    name: 'Standar',
    tagline: 'Pilihan favorit dosen, peneliti & praktisi',
    priceLabel: 'Mulai Rp 2.650.000',
    estimatedDays: '21 – 30 hari kerja',
    copiesIncluded: '15 eksemplar cetak',
    isRecommended: true,
    description:
      'Pendampingan editorial seimbang mencakup penyuntingan EYD V menyeluruh, tata letak akademik rapi, desain sampul profesional, dan penayangan di katalog.',
    features: [
      { label: 'Format terbitan', value: 'Buku cetak fisik (belum melayani e-book)' },
      { label: 'Pengurusan ISBN & Barcode cetak', value: true },
      { label: 'Penyuntingan bahasa (proofreading)', value: 'Lengkap (EYD V & diksi)' },
      { label: 'Tata letak isi standar (maks. 280 hlm)', value: true },
      { label: 'Desain sampul', value: '2 pilihan konsep + revisi' },
      { label: 'Bukti cetak fisik', value: '15 eksemplar' },
      { label: 'Pajang di katalog toko kantor', value: true },
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Untuk buku ajar unggulan, instansi & monograf',
    priceLabel: 'Mulai Rp 4.450.000',
    estimatedDays: '25 – 35 hari kerja',
    copiesIncluded: '30 eksemplar cetak',
    description:
      'Layanan penerbitan fisik menyeluruh dengan editing substantif, layout visual kustom, opsi kertas premium/hardcover, serta dukungan distribusi katalog.',
    features: [
      { label: 'Format terbitan', value: 'Buku cetak fisik (belum melayani e-book)' },
      { label: 'Pengurusan ISBN & Barcode cetak', value: true },
      { label: 'Penyuntingan bahasa (proofreading)', value: 'Substantif & gaya bahasa' },
      { label: 'Tata letak isi kustom (maks. 350 hlm)', value: true },
      { label: 'Desain sampul', value: '3 konsep + finishing emboss' },
      { label: 'Bukti cetak fisik', value: '30 eksemplar' },
      { label: 'Pajang di katalog toko kantor', value: 'Prioritas + sorotan beranda' },
    ],
  },
];

export const publishingComparisonRows: PublishingFeatureRow[] = [
  {
    key: 'format',
    label: 'Format Penerbitan',
    values: {
      mandiri: 'Cetak Fisik Saja',
      standar: 'Cetak Fisik Saja',
      premium: 'Cetak Fisik (Opsi Hardcover)',
    },
  },
  {
    key: 'isbn',
    label: 'Pengurusan ISBN Cetak & Barcode',
    values: {
      mandiri: true,
      standar: true,
      premium: true,
    },
  },
  {
    key: 'editing',
    label: 'Tingkat Penyuntingan Naskah',
    values: {
      mandiri: 'Koreksi Salah Ketik',
      standar: 'EYD V & Kerapian Kalimat',
      premium: 'Substantif & Bahasa Mendalam',
    },
  },
  {
    key: 'layout',
    label: 'Batas Halaman & Tata Letak',
    values: {
      mandiri: 'Maks. 200 hlm (Standar)',
      standar: 'Maks. 280 hlm (Akademik)',
      premium: 'Maks. 350 hlm (Visual Kustom)',
    },
  },
  {
    key: 'cover',
    label: 'Konsep Desain Sampul',
    values: {
      mandiri: '1 Konsep',
      standar: '2 Konsep + 2x Revisi',
      premium: '3 Konsep + Revisi & Emboss',
    },
  },
  {
    key: 'paper',
    label: 'Jenis Kertas Isi',
    values: {
      mandiri: 'Bookpaper 72 gsm',
      standar: 'Bookpaper 72 / HVS 70 gsm',
      premium: 'Bookpaper 72 / HVS 80 gsm',
    },
  },
  {
    key: 'copies',
    label: 'Jumlah Eksemplar Cetak',
    values: {
      mandiri: '5 Eksemplar',
      standar: '15 Eksemplar',
      premium: '30 Eksemplar',
    },
  },
  {
    key: 'catalog',
    label: 'Masuk Katalog Toko Buku Kantor',
    values: {
      mandiri: false,
      standar: true,
      premium: 'Ya (Prioritas Sorotan)',
    },
  },
  {
    key: 'support',
    label: 'Sertifikat & Surat Keterangan Terbit',
    values: {
      mandiri: true,
      standar: true,
      premium: true,
    },
  },
];
