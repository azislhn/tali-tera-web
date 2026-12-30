import { CheckCircle2, ExternalLink, Globe, ShieldCheck } from 'lucide-react';
import { Badge } from '../components/Badge';
import { JournalCard } from '../components/JournalCard';
import { NoticeBanner } from '../components/NoticeBanner';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../config/site';
import { journals } from '../data/journals';

const journalServices = [
  {
    title: 'Pendampingan Tata Kelola OJS',
    description:
      'Penataan alur kerja redaksi, konfigurasi peran editor/reviewer, serta kebijakan etika publikasi sesuai standar jurnal ilmiah.',
  },
  {
    title: 'Copyediting & Tata Letak Artikel',
    description:
      'Penyeragaman templat artikel, pemeriksaan sitasi, metadata referensi, hingga penerbitan galley PDF pada portal OJS.',
  },
  {
    title: 'Administrasi ISSN & DOI',
    description:
      'Bantuan kesiapan dokumen pengajuan ISSN, pendaftaran DOI Crossref, serta pemeliharaan tautan indeksasi akademik.',
  },
];

export function JournalsPage() {
  return (
    <>
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <Badge variant="teal">Unit Usaha · Penerbitan Jurnal Ilmiah</Badge>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">
              Etalase Jurnal Ilmiah CV Tali Tera
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              CV Tali Tera mengelola sejumlah jurnal ilmiah berkala lintas bidang ilmu. Seluruh
              alur teknis publikasi — mulai dari registrasi penulis, pengiriman artikel
              (submission), hingga arsip edisi — berlangsung di sistem OJS terpisah.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.journalPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent px-6 py-3"
              >
                Kunjungi Portal OJS (jsp.talitera.com)
                <ExternalLink className="h-4 w-4" />
              </a>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
                <Globe className="h-4 w-4 text-brand-600" />
                Sistem eksternal terpisah dari website profil ini
              </span>
            </div>
          </div>

          <NoticeBanner
            variant="teal"
            className="mt-8"
            title="Sistem Submit Artikel Berjalan di Portal OJS Terpisah"
            description={siteConfig.policies.journalSeparationNotice}
            action={
              <a
                href={siteConfig.journalPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-2 text-xs"
              >
                Buka jsp.talitera.com
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            }
          />
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Layanan Pengelolaan"
            title="Dukungan Editorial bagi Pengelola Jurnal & Penulis"
            description="Dirancang untuk menjaga keberlanjutan terbitan berkala, ketertiban jadwal rilis, dan kualitas metadata."
          />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {journalServices.map((service) => (
              <div key={service.title} className="card-surface p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-bold text-brand-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journal Catalog Showcase */}
      <section className="border-t border-slate-200/80 bg-surface-soft py-12 sm:py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Daftar Jurnal Aktif (Data Dummy)"
            title="Pilih Jurnal Sesuai Fokus Bidang Riset Anda"
            description="Klik tombol Kunjungi OJS pada setiap kartu untuk membaca pedoman penulis, fokus-ruang lingkup, dan arsip terbitan langsung di jsp.talitera.com."
          />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {journals.map((journal) => (
              <JournalCard key={journal.id} journal={journal} />
            ))}
          </div>

          <div className="mt-10 rounded-2xl border border-brand-200 bg-white p-6">
            <h3 className="font-serif text-lg font-bold text-brand-900">
              Catatan Sebelum Mengirim Artikel di OJS
            </h3>
            <ul className="mt-3 grid gap-2.5 text-sm text-ink-secondary md:grid-cols-3">
              {[
                'Pastikan topik manuskrip selaras dengan fokus & ruang lingkup jurnal.',
                'Gunakan templat resmi yang tersedia langsung di situs jsp.talitera.com.',
                'Seluruh proses review dan revisi artikel dipantau melalui akun OJS Anda.',
              ].map((note) => (
                <li key={note} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
