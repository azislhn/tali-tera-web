import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  Library,
  Newspaper,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { Badge } from '../components/Badge';
import { SectionHeader } from '../components/SectionHeader';
import { assetUrl, siteConfig } from '../config/site';

const scopeItems = [
  {
    title: 'Penerbitan Jurnal Ilmiah',
    description:
      'Mengelola jurnal akademik lintas disiplin melalui sistem OJS terpisah pada portal jsp.talitera.com agar alur review dan publikasi tertib.',
    icon: Newspaper,
    to: '/jurnal',
  },
  {
    title: 'Penerbitan Buku Cetak Fisik',
    description:
      'Layanan editorial, desain sampul, pengurusan ISBN, dan cetak fisik untuk buku ajar, monograf, serta referensi (belum melayani e-book).',
    icon: BookOpen,
    to: '/penerbitan',
  },
  {
    title: 'Toko Buku Kantor & Ekspedisi',
    description:
      'Menjual edisi cetak fisik terbitan CV Tali Tera secara langsung di kantor atau kirim via ekspedisi melalui konfirmasi WhatsApp.',
    icon: Library,
    to: '/toko',
  },
  {
    title: 'Pelatihan & Pendidikan Non Formal',
    description:
      'Menyelenggarakan lokakarya penulisan ilmiah, metodologi penelitian, dan pengembangan kompetensi pendidik dengan sertifikat bernomor.',
    icon: GraduationCap,
    to: '/pelatihan',
  },
];

export function AboutPage() {
  return (
    <>
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16">
        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Badge variant="teal">Profil Perusahaan</Badge>
              <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">
                Mengenal Lebih Dekat {siteConfig.brandName}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {siteConfig.description}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Berdiri dengan semangat memperkuat budaya literasi dan publikasi yang dapat
                dipertanggungjawabkan, kami mengutamakan komunikasi hangat, kejelasan proses kerja,
                serta standar fisik cetakan yang layak mengisi rak kampus, sekolah, dan perpustakaan
                pribadi.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/penerbitan" className="btn-primary">
                  Lihat Layanan Penerbitan
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/kontak" className="btn-outline">
                  Hubungi Kantor Kami
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-card">
                <img
                  src={assetUrl('images/hero-studio.jpg')}
                  alt="Ruang kerja dan gerai buku fisik CV Tali Tera"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-page">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card-surface border-brand-200 bg-brand-50/50 p-6 sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Compass className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-serif text-2xl font-bold text-brand-900">Visi</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                Menjadi rumah penerbitan akademik dan lembaga pendidikan non formal yang tepercaya,
                membumi, serta berkontribusi nyata dalam memperluas akses pengetahuan bermutu di
                Indonesia.
              </p>
            </div>

            <div className="card-surface p-6 sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-100 text-accent-700">
                <Target className="h-6 w-6" />
              </span>
              <h2 className="mt-4 font-serif text-2xl font-bold text-brand-900">Misi</h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-secondary">
                <li>
                  1. Mengelola penerbitan jurnal ilmiah secara tertib dan transparan melalui portal
                  OJS resmi.
                </li>
                <li>
                  2. Menghadirkan layanan penerbitan buku cetak fisik ber-ISBN dengan penyuntingan
                  dan standar pracetak yang rapi.
                </li>
                <li>
                  3. Memudahkan distribusi buku cetak langsung dari kantor maupun pengiriman via
                  ekspedisi.
                </li>
                <li>
                  4. Menyelenggarakan pelatihan praktis bersertifikat bagi dosen, guru, peneliti,
                  dan penulis pemula.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Business Lines Scope */}
      <section className="border-y border-slate-200/80 bg-surface-soft py-12 sm:py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Ruang Lingkup"
            title="Empat Lini Usaha Utama CV Tali Tera"
            description="Seluruh aktivitas kami terfokus pada penerbitan, distribusi buku cetak fisik, dan penguatan kapasitas sumber daya manusia."
          />

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {scopeItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-surface flex gap-4 p-6">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {item.description}
                    </p>
                    <Link
                      to={item.to}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-700 hover:text-brand-900"
                    >
                      Selengkapnya
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Legality placeholder */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-page">
          <div className="card-surface overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-brand-900 px-6 py-5 text-white">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold">Informasi Legalitas Usaha</h2>
                  <p className="text-xs text-brand-100/85">
                    Data nomor NIB, NPWP, dan akta saat ini merupakan placeholder sementara.
                  </p>
                </div>
              </div>
              <Badge variant="amber">Data Placeholder</Badge>
            </div>

            <dl className="grid divide-y divide-slate-100 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-3">
              {siteConfig.legality.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-slate-100 p-5 sm:border-r lg:border-b"
                >
                  <dt className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    {item.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink-primary">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
