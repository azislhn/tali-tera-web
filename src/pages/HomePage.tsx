import { useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Library,
  MessageCircle,
  Newspaper,
  Quote,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Badge } from '../components/Badge';
import { BookCard } from '../components/BookCard';
import { BookDetailModal } from '../components/BookDetailModal';
import { JournalCard } from '../components/JournalCard';
import { SectionHeader } from '../components/SectionHeader';
import { TrainingCard } from '../components/TrainingCard';
import { TrainingDetailModal } from '../components/TrainingDetailModal';
import { assetUrl, siteConfig } from '../config/site';
import { books } from '../data/books';
import { journals } from '../data/journals';
import { trainings } from '../data/trainings';
import type { Book, TrainingProgram } from '../types';
import { buildWhatsAppUrl } from '../utils/format';

type HighlightTab = 'jurnal' | 'buku' | 'pelatihan';

const highlightTabs: { id: HighlightTab; label: string }[] = [
  { id: 'jurnal', label: 'Jurnal Ilmiah' },
  { id: 'buku', label: 'Buku Cetak Terbaru' },
  { id: 'pelatihan', label: 'Pelatihan Mendatang' },
];

const businessUnits = [
  {
    to: '/jurnal',
    title: 'Penerbitan Jurnal',
    description:
      'Pengelolaan jurnal ilmiah berbasis OJS yang berjalan terpisah dan terintegrasi pada portal jsp.talitera.com.',
    badge: 'Portal OJS Terpisah',
    icon: Newspaper,
    linkLabel: 'Lihat Daftar Jurnal',
  },
  {
    to: '/penerbitan',
    title: 'Penerbitan Buku',
    description:
      'Layanan penyuntingan, tata letak, desain sampul, ISBN, dan cetak fisik. Belum menerima naskah e-book.',
    badge: 'Khusus Edisi Cetak',
    icon: BookOpen,
    linkLabel: 'Lihat Paket Terbit',
  },
  {
    to: '/toko',
    title: 'Toko Buku Fisik',
    description:
      'Katalog buku cetak siap ambil di kantor atau dikirim via ekspedisi dengan pemesanan langsung melalui WhatsApp.',
    badge: 'Stok Kantor & PO',
    icon: Library,
    linkLabel: 'Jelajahi Katalog',
  },
  {
    to: '/pelatihan',
    title: 'Pelatihan Non Formal',
    description:
      'Workshop daring dan luring untuk penulis, dosen, dan pendidik lengkap dengan fitur cek nomor sertifikat.',
    badge: 'Daring & Luring',
    icon: GraduationCap,
    linkLabel: 'Cek Jadwal Kelas',
  },
] as const;

const advantages = [
  {
    title: 'Fokus Mutu Cetak & Editorial',
    description:
      'Setiap naskah melalui kurasi, penyuntingan EYD V, dan pemeriksaan pracetak sebelum naik mesin cetak.',
    icon: ShieldCheck,
  },
  {
    title: 'Sistem Jurnal Terpisah & Rapi',
    description:
      'Pengiriman artikel hingga peer-review jurnal dikelola penuh melalui portal OJS resmi di jsp.talitera.com.',
    icon: Newspaper,
  },
  {
    title: 'Komunikasi Langsung & Transparan',
    description:
      'Pemesanan buku fisik, cek stok kantor, dan konsultasi penerbitan ditangani langsung lewat admin WhatsApp.',
    icon: MessageCircle,
  },
  {
    title: 'Sertifikat Pelatihan Terverifikasi',
    description:
      'Peserta kelas daring maupun luring memperoleh nomor registrasi sertifikat yang dapat diperiksa kapan saja.',
    icon: Award,
  },
] as const;

const testimonials = [
  {
    quote:
      'Proses pendampingan dari draf diktat hingga menjadi buku ajar ber-ISBN cetak terasa sangat jelas. Hasil cetaknya rapi dan tepat waktu untuk kebutuhan kuliah.',
    author: 'Dr. Hendra Kusuma (Placeholder)',
    role: 'Dosen Pendidikan, Mitra Penulis Yogyakarta',
  },
  {
    quote:
      'Pelatihan penulisan artikel jurnal yang saya ikuti sangat praktis. Penjelasan alur submission OJS dan revisi reviewer mudah dipahami bahkan untuk penulis pemula.',
    author: 'Siti Rahmawati, M.Si. (Placeholder)',
    role: 'Peneliti Muda & Alumni Pelatihan 2026',
  },
  {
    quote:
      'Saya suka mekanisme ambil buku di kantornya. Cukup konfirmasi stok lewat WhatsApp, lalu buku fisik siap diambil tanpa proses rumit.',
    author: 'Budi Pratama, S.Pd. (Placeholder)',
    role: 'Guru & Pembaca Katalog CV Tali Tera',
  },
] as const;

const partners = [
  'Forum Dosen Daerah (Placeholder)',
  'Komunitas Literasi Kampus (Placeholder)',
  'Lembaga Riset Mandiri (Placeholder)',
  'Jaringan Pengelola Jurnal (Placeholder)',
  'Asosiasi Pendidik Nusantara (Placeholder)',
];

export function HomePage() {
  const [activeTab, setActiveTab] = useState<HighlightTab>('jurnal');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [selectedTraining, setSelectedTraining] = useState<TrainingProgram | null>(null);

  const featuredJournals = journals.slice(0, 2);
  const featuredBooks = books.filter((b) => b.isFeatured).slice(0, 4);
  const featuredTrainings = trainings.slice(0, 3);

  function handleTabKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const direction = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + direction + highlightTabs.length) % highlightTabs.length;
    setActiveTab(highlightTabs[nextIndex].id);
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white">
        <div className="container-page py-12 sm:py-16 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="teal">CV Tali Tera · talitera.com</Badge>
                <Badge variant="amber">Buku Fisik Cetak · Non E-Book</Badge>
              </div>

              <h1 className="mt-5 font-serif text-3xl font-bold leading-tight tracking-tight text-brand-900 sm:text-4xl lg:text-[2.9rem] lg:leading-[1.15]">
                Menjalin Gagasan Menjadi Jurnal Ilmiah, Buku Cetak & Kompetensi Nyata
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-[17px]">
                Mitra penerbitan akademik dan pendidikan non formal di Indonesia. Kami mengelola
                jurnal ilmiah terpisah di OJS, menerbitkan serta menjual{' '}
                <strong className="font-semibold text-ink-primary">buku cetak fisik</strong>, dan
                menyelenggarakan pelatihan terapan bersertifikat.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link to="/toko" className="btn-accent px-6 py-3.5 text-sm sm:text-[15px]">
                  Lihat Katalog Buku
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.journalPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline px-6 py-3.5 text-sm sm:text-[15px]"
                >
                  Portal Jurnal OJS
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>

              <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-brand-200/70 pt-6">
                <div>
                  <dt className="text-xs font-medium text-ink-secondary">Jurnal Aktif</dt>
                  <dd className="mt-1 font-serif text-2xl font-bold text-brand-900">
                    {journals.length}+
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-secondary">Katalog Cetak</dt>
                  <dd className="mt-1 font-serif text-2xl font-bold text-brand-900">
                    {books.length} Judul
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-ink-secondary">Program Kelas</dt>
                  <dd className="mt-1 font-serif text-2xl font-bold text-brand-900">
                    {trainings.length} Batch
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-card-hover">
                <img
                  src={assetUrl('images/hero-studio.jpg')}
                  alt="Ruang penerbitan dan rak buku cetak fisik CV Tali Tera"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
                <div className="mt-2 grid gap-2 rounded-2xl bg-surface-soft px-4 py-3 text-xs text-ink-secondary sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-600" />
                    <span>Ambil di Kantor atau Kirim Ekspedisi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent-600" />
                    <span>Submission Jurnal di jsp.talitera.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Business Units */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-page">
          <SectionHeader
            eyebrow="Empat Lini Usaha"
            title="Ekosistem Layanan Akademik & Literasi"
            description="Setiap unit usaha dirancang fokus agar penulis, pembaca, dan peserta pelatihan memperoleh layanan yang jelas serta mudah diakses."
            align="center"
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {businessUnits.map((unit) => {
              const Icon = unit.icon;
              return (
                <Link
                  key={unit.to}
                  to={unit.to}
                  className="card-surface-hover group flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <Badge variant="amber" className="text-[11px]">
                      {unit.badge}
                    </Badge>
                  </div>
                  <h3 className="mt-5 font-serif text-lg font-bold text-brand-900">
                    {unit.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-secondary">
                    {unit.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 transition-transform group-hover:translate-x-0.5">
                    {unit.linkLabel}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Highlights Tabs */}
      <section className="border-y border-slate-200/80 bg-brand-50/60 py-14 sm:py-20">
        <div className="container-page">
          <SectionHeader
            eyebrow="Sorotan Terbaru"
            title="Publikasi, Edisi Cetak & Jadwal Pelatihan"
            description="Jelajahi sorotan terbaru dari ketiga layanan aktif kami tanpa berpindah halaman."
            action={
              <div
                role="tablist"
                aria-label="Kategori sorotan terbaru"
                className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-brand-200 bg-white p-1.5 shadow-sm"
              >
                {highlightTabs.map((tab, index) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      id={`tab-${tab.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`panel-${tab.id}`}
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => setActiveTab(tab.id)}
                      onKeyDown={(event) => handleTabKeyDown(event, index)}
                      className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isActive
                          ? 'bg-brand-600 text-white shadow-sm'
                          : 'text-ink-secondary hover:bg-brand-50 hover:text-brand-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            }
          />

          <div className="mt-8">
            {activeTab === 'jurnal' && (
              <div
                id="panel-jurnal"
                role="tabpanel"
                aria-labelledby="tab-jurnal"
                className="animate-panel-reveal space-y-6"
              >
                <div className="grid gap-5 lg:grid-cols-2">
                  {featuredJournals.map((journal) => (
                    <JournalCard key={journal.id} journal={journal} />
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-brand-200 bg-white px-5 py-4">
                  <p className="text-sm text-ink-secondary">
                    Seluruh pengiriman naskah artikel jurnal dilakukan di portal OJS eksternal{' '}
                    <strong className="text-brand-900">jsp.talitera.com</strong>.
                  </p>
                  <Link to="/jurnal" className="btn-outline py-2 text-xs sm:text-sm">
                    Lihat Semua Jurnal
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'buku' && (
              <div
                id="panel-buku"
                role="tabpanel"
                aria-labelledby="tab-buku"
                className="animate-panel-reveal space-y-6"
              >
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {featuredBooks.map((book) => (
                    <BookCard key={book.id} book={book} onSelect={setSelectedBook} />
                  ))}
                </div>
                <div className="text-center">
                  <Link to="/toko" className="btn-primary">
                    Buka Semua Katalog Buku Fisik
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}

            {activeTab === 'pelatihan' && (
              <div
                id="panel-pelatihan"
                role="tabpanel"
                aria-labelledby="tab-pelatihan"
                className="animate-panel-reveal space-y-6"
              >
                <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {featuredTrainings.map((training) => (
                    <TrainingCard
                      key={training.id}
                      training={training}
                      onSelect={setSelectedTraining}
                    />
                  ))}
                </div>
                <div className="text-center">
                  <Link to="/pelatihan" className="btn-primary">
                    Lihat Semua Jadwal & Cek Sertifikat
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Mengapa CV Tali Tera"
                title="Mitra Kerja yang Jujur, Rapi, dan Terukur"
                description="Kami menjaga kejelasan ruang lingkup sejak awal — mulai dari fokus buku cetak fisik, pemisahan sistem OJS, hingga konfirmasi pesanan langsung bersama tim redaksi."
              />
              <Link to="/tentang" className="btn-outline mt-6">
                Kenali Profil & Legalitas
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {advantages.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="card-surface p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-100 text-accent-700">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-4 font-serif text-base font-bold text-brand-900">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials & Partners */}
      <section className="border-t border-slate-200/80 bg-surface-soft py-14 sm:py-20">
        <div className="container-page">
          <SectionHeader
            eyebrow="Testimoni & Mitra"
            title="Cerita Penulis, Peserta & Jaringan Kolaborasi"
            description="Kutipan dan daftar mitra di bawah ini menggunakan data placeholder yang dapat diperbarui sewaktu-waktu."
            align="center"
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.author} className="card-surface flex h-full flex-col p-6">
                <Quote className="h-7 w-7 text-brand-200" aria-hidden="true" />
                <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink-secondary">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-5 border-t border-slate-100 pt-4">
                  <p className="font-serif text-sm font-bold text-brand-900">{item.author}</p>
                  <p className="mt-0.5 text-xs text-ink-muted">{item.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider text-ink-muted">
              <Users className="h-4 w-4 text-brand-600" />
              <span>Mitra Institusi & Komunitas (Placeholder)</span>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {partners.map((partner) => (
                <span
                  key={partner}
                  className="rounded-xl border border-slate-200 bg-surface-soft px-4 py-2 text-xs font-semibold text-ink-secondary"
                >
                  {partner}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-brand-900 px-6 py-12 text-center text-white shadow-card-hover sm:px-12 lg:py-16">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-600/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-accent-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <Badge variant="amber" className="border-amber-300/40 bg-amber-400/20 text-amber-200">
                Siap Berdiskusi dengan Tim Redaksi?
              </Badge>
              <h2 className="mt-4 font-serif text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                Terbitkan Buku Cetak Anda atau Pesan Koleksi Tersedia di Kantor
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-brand-100/90 sm:text-base">
                Ajukan sinopsis naskah fisik, konsultasikan paket cetak ber-ISBN, atau tanyakan
                stok buku dan jadwal pelatihan langsung melalui WhatsApp admin CV Tali Tera.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link to="/penerbitan#form-naskah" className="btn-accent px-6 py-3.5">
                  Ajukan Naskah Buku Cetak
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl(
                    'Halo admin CV Tali Tera, saya ingin berkonsultasi mengenai penerbitan buku cetak / stok toko / pelatihan.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-light px-6 py-3.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  Hubungi WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      <TrainingDetailModal
        training={selectedTraining}
        onClose={() => setSelectedTraining(null)}
      />
    </>
  );
}
