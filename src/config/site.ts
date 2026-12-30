export const siteConfig = {
  brandName: 'CV Tali Tera',
  shortName: 'Tali Tera',
  domain: 'talitera.com',
  tagline: 'Penerbitan Akademik, Buku Cetak, dan Pengembangan Kompetensi',
  description:
    'CV Tali Tera adalah rumah penerbitan ilmiah dan lembaga pendidikan non formal yang mengelola jurnal bereputasi, menerbitkan buku cetak fisik ber-ISBN, menyediakan katalog buku di kantor, serta menyelenggarakan pelatihan terapan.',
  establishedYear: 2022,
  journalPortalUrl: 'https://jsp.talitera.com',
  contact: {
    // Ganti dengan nomor WhatsApp resmi (format internasional tanpa + atau spasi)
    whatsappNumber: '6281234567890',
    whatsappDisplay: '+62 812-3456-7890',
    email: 'redaksi@talitera.com',
    adminEmail: 'layanan@talitera.com',
    phoneDisplay: '(0274) 555-0198',
  },
  office: {
    label: 'Kantor & Gerai Buku Fisik CV Tali Tera',
    street: 'Jl. Kaliurang Km 8,5 No. 42, Sinduharjo, Ngaglik',
    city: 'Kabupaten Sleman, Daerah Istimewa Yogyakarta 55581',
    note: 'Tersedia area baca singkat dan layanan pengambilan langsung buku cetak setelah konfirmasi WhatsApp.',
    mapsPlaceholderText: 'Peta Lokasi Kantor CV Tali Tera — Sleman, D.I. Yogyakarta',
    mapsExternalUrl: 'https://maps.google.com/?q=Sleman+Yogyakarta',
  },
  operatingHours: [
    { day: 'Senin – Jumat', hours: '08.30 – 16.30 WIB' },
    { day: 'Sabtu', hours: '09.00 – 13.00 WIB (Konfirmasi Dahulu)' },
    { day: 'Minggu & Hari Libur Nasional', hours: 'Tutup' },
  ],
  pickupNote:
    'Pengambilan buku di kantor dilayani selama jam operasional. Pembayaran dapat dilakukan tunai maupun transfer bank setelah konfirmasi stok dari admin.',
  legality: [
    { label: 'Bentuk Badan Usaha', value: 'Commanditaire Vennootschap (CV)' },
    { label: 'Nama Resmi', value: 'CV Tali Tera' },
    { label: 'NIB (Placeholder)', value: '1234-5678-9012-3 (Dalam pembaruan data resmi)' },
    { label: 'NPWP (Placeholder)', value: '00.000.000.0-542.000 (Placeholder)' },
    { label: 'Akta Pendirian (Placeholder)', value: 'No. 14 / Notaris Mitra Akademik (Placeholder)' },
    { label: 'Domisili Usaha', value: 'Sleman, D.I. Yogyakarta, Indonesia' },
  ],
  socials: {
    instagram: 'https://instagram.com',
    linkedin: 'https://linkedin.com',
    youtube: 'https://youtube.com',
  },
  policies: {
    printOnlyShort: 'Hanya Edisi Cetak Fisik — Belum Tersedia E-Book',
    publishingPrintOnlyBadge: 'Khusus Edisi Cetak — Belum Menerima E-Book',
    storePrintOnlyBanner: 'Hanya Edisi Cetak — Tersedia di Kantor (Belum Tersedia E-Book)',
    journalSeparationNotice:
      'Seluruh proses pengiriman artikel (submission), penelaahan sejawat (peer-review), hingga arsip terbitan jurnal berjalan terpisah di portal OJS kami.',
  },
} as const;

export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}

export const coverImageMap: Record<
  'methodology' | 'economics' | 'education' | 'policy' | 'culture',
  string
> = {
  methodology: assetUrl('images/cover-methodology.jpg'),
  economics: assetUrl('images/cover-economics.jpg'),
  education: assetUrl('images/cover-education.jpg'),
  policy: assetUrl('images/cover-policy.jpg'),
  culture: assetUrl('images/cover-culture.jpg'),
};
