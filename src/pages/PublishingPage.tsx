import { useId, useState, type FormEvent } from 'react';
import {
  Check,
  CheckCircle2,
  MessageCircle,
  Minus,
  ShieldAlert,
} from 'lucide-react';
import { Badge } from '../components/Badge';
import { NoticeBanner } from '../components/NoticeBanner';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../config/site';
import {
  publishingComparisonRows,
  publishingPackages,
  publishingSteps,
} from '../data/publishingPackages';
import type { PublishingPackage } from '../types';
import { buildWhatsAppUrl } from '../utils/format';

interface ManuscriptDraftForm {
  authorName: string;
  institution: string;
  email: string;
  phone: string;
  bookTitle: string;
  genre: string;
  estimatedPages: string;
  selectedPackage: PublishingPackage['name'];
  synopsis: string;
  printOnlyConfirmed: boolean;
}

const initialForm: ManuscriptDraftForm = {
  authorName: '',
  institution: '',
  email: '',
  phone: '',
  bookTitle: '',
  genre: 'Buku Ajar / Referensi',
  estimatedPages: '160',
  selectedPackage: 'Standar',
  synopsis: '',
  printOnlyConfirmed: false,
};

function renderCellValue(value: string | boolean) {
  if (typeof value === 'boolean') {
    return value ? (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-100 text-brand-700">
        <Check className="h-4 w-4" aria-label="Termasuk" />
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-400">
        <Minus className="h-4 w-4" aria-label="Tidak termasuk" />
      </span>
    );
  }
  return <span className="text-xs font-medium text-ink-primary sm:text-sm">{value}</span>;
}

export function PublishingPage() {
  const [form, setForm] = useState<ManuscriptDraftForm>(initialForm);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedSummary, setSubmittedSummary] = useState<ManuscriptDraftForm | null>(null);

  const formIdPrefix = useId();

  function handleSelectPackage(pkgName: PublishingPackage['name']) {
    setForm((prev) => ({ ...prev, selectedPackage: pkgName }));
    const formEl = document.getElementById('form-naskah');
    formEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!form.authorName.trim() || !form.bookTitle.trim() || !form.synopsis.trim()) {
      setErrorMessage('Mohon lengkapi nama penulis, judul draf buku, dan sinopsis singkat.');
      return;
    }
    if (!form.printOnlyConfirmed) {
      setErrorMessage(
        'Mohon centang persetujuan bahwa pengajuan ini ditujukan untuk edisi buku cetak fisik (bukan e-book).'
      );
      return;
    }
    setErrorMessage('');
    setSubmittedSummary({ ...form });
  }

  function buildManuscriptWaUrl(summary: ManuscriptDraftForm): string {
    const lines = [
      `Halo redaksi ${siteConfig.brandName}, saya ingin mengajukan draf buku cetak fisik:`,
      '',
      `• Nama Penulis: ${summary.authorName.trim()}`,
      summary.institution.trim() ? `• Instansi / Afiliasi: ${summary.institution.trim()}` : '',
      summary.email.trim() ? `• Email: ${summary.email.trim()}` : '',
      summary.phone.trim() ? `• No. WhatsApp: ${summary.phone.trim()}` : '',
      `• Judul Sementara: ${summary.bookTitle.trim()}`,
      `• Kategori/Jenis: ${summary.genre}`,
      `• Estimasi Halaman: ± ${summary.estimatedPages || '-'} halaman`,
      `• Pilihan Paket: ${summary.selectedPackage}`,
      `• Format: Buku Cetak Fisik (Setuju belum menerima e-book)`,
      '',
      `Sinopsis Singkat:`,
      summary.synopsis.trim(),
      '',
      'Mohon arahan pengiriman file naskah lengkap dan jadwal telaah redaksi. Terima kasih.',
    ].filter(Boolean);

    return buildWhatsAppUrl(lines.join('\n'));
  }

  return (
    <>
      {/* Hero */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <Badge variant="amber" className="px-3.5 py-1.5 text-xs font-bold">
              <ShieldAlert className="h-3.5 w-3.5" />
              {siteConfig.policies.publishingPrintOnlyBadge}
            </Badge>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">
              Layanan Penerbitan Buku Cetak Fisik Ber-ISBN
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Wujudkan buku ajar, monograf, buku referensi, maupun karya literasi Anda dalam format{' '}
              <strong className="font-semibold text-ink-primary">cetak fisik berkualitas</strong>{' '}
              dengan pendampingan redaksi dari tahap penyuntingan hingga buku tiba di tangan Anda.
            </p>
          </div>

          <NoticeBanner
            variant="amber"
            className="mt-8"
            title="Batasan Layanan: Hanya Menerima Naskah Buku Cetak Fisik"
            description="Saat ini CV Tali Tera belum menerima pendaftaran, produksi, maupun distribusi e-book (PDF/EPUB digital). Seluruh paket penerbitan mencakup cetak eksemplar fisik resmi ber-ISBN."
          />
        </div>
      </section>

      {/* 5-Step Flow */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Alur Penerbitan"
            title="5 Langkah Menuju Buku Cetak Terbit"
            description="Tahapan transparan sejak pengiriman sinopsis awal hingga pengiriman bukti cetak fisik."
          />

          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {publishingSteps.map((item) => (
              <li
                key={item.step}
                className="card-surface flex h-full flex-col p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-900 font-serif text-sm font-bold text-amber-300">
                  {item.step}
                </span>
                <h3 className="mt-4 font-serif text-base font-bold leading-snug text-brand-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Packages + Comparison Table */}
      <section className="border-y border-slate-200/80 bg-surface-soft py-12 sm:py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Paket Penerbitan Fisik"
            title="Pilih Paket Sesuai Kebutuhan Naskah Anda"
            description="Harga bersifat estimasi awal (placeholder) dan dapat disesuaikan dengan ketebalan akhir, jenis kertas, serta tambahan oplah cetak."
            align="center"
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {publishingPackages.map((pkg) => (
              <article
                key={pkg.id}
                className={`flex h-full flex-col rounded-2xl border p-6 transition-all ${
                  pkg.isRecommended
                    ? 'border-brand-600 bg-white shadow-card-hover ring-1 ring-brand-600/20'
                    : 'border-slate-200 bg-white shadow-card'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-brand-900">
                      Paket {pkg.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-ink-secondary">{pkg.tagline}</p>
                  </div>
                  {pkg.isRecommended && <Badge variant="amber-solid">Rekomendasi</Badge>}
                </div>

                <div className="mt-5 border-y border-slate-100 py-4">
                  <p className="font-serif text-2xl font-bold text-brand-900">{pkg.priceLabel}</p>
                  <p className="mt-1 text-xs font-medium text-ink-muted">
                    Estimasi {pkg.estimatedDays} · Termasuk {pkg.copiesIncluded}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                  {pkg.description}
                </p>

                <ul className="mt-4 flex-1 space-y-2.5 text-sm">
                  {pkg.features.map((feature) => (
                    <li key={feature.label} className="flex items-start gap-2 text-ink-secondary">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                      <span>
                        <strong className="font-semibold text-ink-primary">{feature.label}:</strong>{' '}
                        {typeof feature.value === 'boolean' ? 'Termasuk' : feature.value}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg.name)}
                  className={`mt-6 w-full ${pkg.isRecommended ? 'btn-accent' : 'btn-outline'}`}
                >
                  Pilih Paket {pkg.name}
                </button>
              </article>
            ))}
          </div>

          {/* Comparison Table */}
          <div className="mt-12 card-surface overflow-hidden">
            <div className="border-b border-slate-200 bg-brand-900 px-5 py-4 text-white sm:px-6">
              <h3 className="font-serif text-lg font-bold">
                Tabel Perbandingan Paket Penerbitan Buku Cetak
              </h3>
              <p className="text-xs text-brand-100/85">
                Geser ke samping pada layar kecil untuk melihat seluruh kolom perbandingan.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead className="bg-brand-50 text-brand-900">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 font-semibold">
                      Komponen Layanan
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-center font-semibold">
                      Mandiri
                    </th>
                    <th scope="col" className="bg-brand-100/70 px-5 py-3.5 text-center font-bold">
                      Standar
                    </th>
                    <th scope="col" className="px-5 py-3.5 text-center font-semibold">
                      Premium
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {publishingComparisonRows.map((row) => (
                    <tr key={row.key} className="hover:bg-slate-50/70">
                      <th scope="row" className="px-5 py-3.5 font-medium text-ink-primary">
                        {row.label}
                      </th>
                      <td className="px-5 py-3.5 text-center">
                        {renderCellValue(row.values.mandiri)}
                      </td>
                      <td className="bg-brand-50/50 px-5 py-3.5 text-center">
                        {renderCellValue(row.values.standar)}
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        {renderCellValue(row.values.premium)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Manuscript Form */}
      <section id="form-naskah" className="scroll-mt-24 bg-white py-12 sm:py-16">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeader
                eyebrow="Pengajuan Awal"
                title="Ajukan Draf atau Sinopsis Buku"
                description="Formulir ini berjalan di sisi klien. Setelah dikirim, Anda akan menerima ringkasan rapi dan tombol langsung untuk meneruskannya ke WhatsApp redaksi."
              />
              <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50 p-5 text-sm text-brand-900">
                <p className="font-bold">Siapkan informasi berikut:</p>
                <ul className="mt-2.5 space-y-2 text-xs text-ink-secondary sm:text-sm">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>Judul sementara dan kategori naskah</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>Sinopsis singkat (3–5 kalimat)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>Perkiraan jumlah halaman cetak A5/UNESCO</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8">
              <form
                onSubmit={handleSubmit}
                className="card-surface space-y-4 p-5 sm:p-8"
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${formIdPrefix}-author`} className="input-label">
                      Nama Penulis Utama *
                    </label>
                    <input
                      id={`${formIdPrefix}-author`}
                      type="text"
                      required
                      value={form.authorName}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, authorName: event.target.value }))
                      }
                      placeholder="Contoh: Dr. Hendra Pratama"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${formIdPrefix}-inst`} className="input-label">
                      Instansi / Perguruan Tinggi
                    </label>
                    <input
                      id={`${formIdPrefix}-inst`}
                      type="text"
                      value={form.institution}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, institution: event.target.value }))
                      }
                      placeholder="Opsional"
                      className="input-field"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${formIdPrefix}-email`} className="input-label">
                      Email Aktif
                    </label>
                    <input
                      id={`${formIdPrefix}-email`}
                      type="email"
                      value={form.email}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, email: event.target.value }))
                      }
                      placeholder="nama@instansi.ac.id"
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${formIdPrefix}-phone`} className="input-label">
                      Nomor WhatsApp
                    </label>
                    <input
                      id={`${formIdPrefix}-phone`}
                      type="tel"
                      value={form.phone}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, phone: event.target.value }))
                      }
                      placeholder="08xx-xxxx-xxxx"
                      className="input-field"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor={`${formIdPrefix}-title`} className="input-label">
                    Judul Sementara Buku Cetak *
                  </label>
                  <input
                    id={`${formIdPrefix}-title`}
                    type="text"
                    required
                    value={form.bookTitle}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, bookTitle: event.target.value }))
                    }
                    placeholder="Contoh: Panduan Praktis Evaluasi Pembelajaran Modern"
                    className="input-field"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor={`${formIdPrefix}-genre`} className="input-label">
                      Jenis Buku
                    </label>
                    <select
                      id={`${formIdPrefix}-genre`}
                      value={form.genre}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, genre: event.target.value }))
                      }
                      className="input-field"
                    >
                      <option>Buku Ajar / Referensi</option>
                      <option>Monograf Hasil Riset</option>
                      <option>Bunga Rampai (Antologi)</option>
                      <option>Buku Praktisi / Populer</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor={`${formIdPrefix}-pages`} className="input-label">
                      Estimasi Halaman
                    </label>
                    <input
                      id={`${formIdPrefix}-pages`}
                      type="number"
                      min={40}
                      max={800}
                      value={form.estimatedPages}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, estimatedPages: event.target.value }))
                      }
                      className="input-field"
                    />
                  </div>
                  <div>
                    <label htmlFor={`${formIdPrefix}-pkg`} className="input-label">
                      Pilihan Paket
                    </label>
                    <select
                      id={`${formIdPrefix}-pkg`}
                      value={form.selectedPackage}
                      onChange={(event) =>
                        setForm((prev) => ({
                          ...prev,
                          selectedPackage: event.target.value as PublishingPackage['name'],
                        }))
                      }
                      className="input-field"
                    >
                      <option value="Mandiri">Mandiri</option>
                      <option value="Standar">Standar</option>
                      <option value="Premium">Premium</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor={`${formIdPrefix}-synopsis`} className="input-label">
                    Sinopsis Singkat & Catatan Redaksi *
                  </label>
                  <textarea
                    id={`${formIdPrefix}-synopsis`}
                    rows={4}
                    required
                    value={form.synopsis}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, synopsis: event.target.value }))
                    }
                    placeholder="Jelaskan secara ringkas tema utama, target pembaca, dan status kesiapan naskah saat ini."
                    className="input-field"
                  />
                </div>

                <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-accent-200 bg-accent-50 p-3.5 text-xs text-amber-950 sm:text-sm">
                  <input
                    type="checkbox"
                    checked={form.printOnlyConfirmed}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, printOnlyConfirmed: event.target.checked }))
                    }
                    className="mt-1 accent-accent-600"
                  />
                  <span>
                    Saya memahami bahwa CV Tali Tera saat ini{' '}
                    <strong>hanya melayani penerbitan buku cetak fisik</strong> dan belum menerima
                    pengajuan e-book.
                  </span>
                </label>

                {errorMessage && (
                  <p className="text-sm font-semibold text-amber-700" role="alert">
                    {errorMessage}
                  </p>
                )}

                <button type="submit" className="btn-primary w-full py-3 sm:w-auto sm:px-7">
                  Buat Ringkasan Pengajuan
                </button>
              </form>

              {submittedSummary && (
                <div className="animate-panel-reveal mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600" />
                    <div className="min-w-0 flex-1">
                      <h3 className="font-serif text-lg font-bold text-emerald-950">
                        Ringkasan Draf Siap Dikirim ke Redaksi
                      </h3>
                      <p className="mt-1 text-xs text-emerald-900/80 sm:text-sm">
                        Periksa detail pengajuan di bawah, lalu klik tombol kirim ke WhatsApp untuk
                        memulai konsultasi dengan tim redaksi kami.
                      </p>

                      <dl className="mt-4 grid gap-2 rounded-xl bg-white p-4 text-xs sm:grid-cols-2 sm:text-sm">
                        <div>
                          <dt className="text-ink-muted">Penulis</dt>
                          <dd className="font-semibold text-ink-primary">
                            {submittedSummary.authorName}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ink-muted">Judul Sementara</dt>
                          <dd className="font-semibold text-ink-primary">
                            {submittedSummary.bookTitle}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ink-muted">Jenis & Estimasi</dt>
                          <dd className="font-semibold text-ink-primary">
                            {submittedSummary.genre} (± {submittedSummary.estimatedPages} hlm)
                          </dd>
                        </div>
                        <div>
                          <dt className="text-ink-muted">Paket Dipilih</dt>
                          <dd className="font-semibold text-brand-700">
                            Paket {submittedSummary.selectedPackage} (Cetak Fisik)
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={buildManuscriptWaUrl(submittedSummary)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-accent"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Kirim Pengajuan ke WhatsApp
                        </a>
                        <button
                          type="button"
                          onClick={() => setSubmittedSummary(null)}
                          className="btn-outline"
                        >
                          Ubah Data Draf
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
