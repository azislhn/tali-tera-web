export type BookStockStatus = 'Tersedia di Kantor' | 'Stok Menipis' | 'Pre-Order';

export type BookCategory =
  | 'Metodologi Penelitian'
  | 'Pendidikan'
  | 'Ekonomi & Bisnis'
  | 'Kebijakan Publik'
  | 'Hukum & Tata Kelola'
  | 'Humaniora & Literasi';

export type CoverVariant =
  | 'methodology'
  | 'economics'
  | 'education'
  | 'policy'
  | 'culture';

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  editor?: string;
  category: BookCategory;
  price: number;
  stockStatus: BookStockStatus;
  officeStock: number;
  isbn: string;
  year: number;
  edition: string;
  size: string;
  pages: number;
  coverType: 'Softcover (Doff + Emboss)' | 'Softcover (Art Carton 260 gsm)' | 'Hardcover (Linen + Jaket)';
  paperType: 'Bookpaper 72 gsm' | 'HVS 80 gsm';
  weightGrams: number;
  synopsis: string;
  highlights: string[];
  coverVariant: CoverVariant;
  isFeatured?: boolean;
}

export interface Journal {
  id: string;
  name: string;
  shortCode: string;
  pIssn: string;
  eIssn: string;
  focus: string;
  scopeDescription: string;
  frequency: string;
  indexing: string[];
  latestIssue: string;
  ojsUrl: string;
  coverVariant: CoverVariant;
  accentLabel: string;
  isFeatured?: boolean;
}

export type TrainingMode = 'Daring' | 'Luring' | 'Hybrid';

export interface TrainingProgram {
  id: string;
  title: string;
  category: string;
  mode: TrainingMode;
  dateLabel: string;
  timeLabel: string;
  duration: string;
  location: string;
  fee: number;
  quotaLabel: string;
  speaker: {
    name: string;
    role: string;
    institution: string;
    bio: string;
  };
  summary: string;
  syllabus: string[];
  facilities: string[];
  certificateHours: string;
  isFeatured?: boolean;
}

export interface CertificateRecord {
  certificateNumber: string;
  recipientName: string;
  programTitle: string;
  issuedDate: string;
  mode: TrainingMode;
  durationHours: string;
  predicate: 'Sangat Baik' | 'Baik' | 'Lulus' | 'Peserta Aktif';
  status: 'Valid' | 'Dalam Verifikasi';
}

export interface PublishingPackage {
  id: 'mandiri' | 'standar' | 'premium';
  name: string;
  tagline: string;
  priceLabel: string;
  estimatedDays: string;
  copiesIncluded: string;
  isRecommended?: boolean;
  description: string;
  features: {
    label: string;
    value: string | boolean;
  }[];
}

export interface PublishingFeatureRow {
  key: string;
  label: string;
  values: {
    mandiri: string | boolean;
    standar: string | boolean;
    premium: string | boolean;
  };
}

export type ShippingMethod = 'Ambil di Kantor' | 'Kirim via Ekspedisi';
