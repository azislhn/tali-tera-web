import { useId, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { Badge } from '../components/Badge';
import { OfficeMapPlaceholder } from '../components/OfficeMapPlaceholder';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl, isValidEmail } from '../utils/format';

interface ContactFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const initialState: ContactFormState = {
  name: '',
  email: '',
  topic: 'Penerbitan Buku Cetak',
  message: '',
};

export function ContactPage() {
  const [form, setForm] = useState<ContactFormState>(initialState);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(null);

  const idPrefix = useId();

  function validate(data: ContactFormState): ContactFormErrors {
    const nextErrors: ContactFormErrors = {};
    if (!data.name.trim() || data.name.trim().length < 2) {
      nextErrors.name = 'Nama lengkap minimal 2 karakter.';
    }
    if (!data.email.trim()) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (!isValidEmail(data.email)) {
      nextErrors.email = 'Format email belum valid (contoh: nama@domain.com).';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      nextErrors.message = 'Isi pesan minimal 10 karakter agar kami dapat membantu lebih jelas.';
    }
    return nextErrors;
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({ ...form });
    setForm(initialState);
  }

  const contactWaUrl = submittedData
    ? buildWhatsAppUrl(
        [
          `Halo admin ${siteConfig.brandName}, saya mengirim pesan melalui talitera.com:`,
          `• Nama: ${submittedData.name}`,
          `• Email: ${submittedData.email}`,
          `• Topik: ${submittedData.topic}`,
          '',
          submittedData.message,
        ].join('\n')
      )
    : buildWhatsAppUrl(
        `Halo admin ${siteConfig.brandName}, saya ingin bertanya mengenai layanan penerbitan / buku cetak / pelatihan.`
      );

  return (
    <>
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <Badge variant="teal">Hubungi Kami</Badge>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">
              Kontak Kantor & Layanan Admin CV Tali Tera
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Silakan hubungi kami untuk konfirmasi stok buku cetak di kantor, konsultasi naskah
              ber-ISBN, informasi kelas pelatihan, maupun kerja sama pengelolaan jurnal ilmiah.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-surface-soft py-12 sm:py-16">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-12">
            {/* Info cards */}
            <div className="space-y-4 lg:col-span-5">
              <div className="card-surface p-5 sm:p-6">
                <h2 className="font-serif text-lg font-bold text-brand-900">
                  Saluran Komunikasi Resmi
                </h2>
                <ul className="mt-4 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-100 text-accent-700">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-ink-primary">WhatsApp Admin</p>
                      <a
                        href={buildWhatsAppUrl(
                          `Halo admin ${siteConfig.brandName}, saya ingin berkonsultasi.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-700 hover:underline"
                      >
                        {siteConfig.contact.whatsappDisplay}
                      </a>
                      <p className="text-xs text-ink-muted">Respon cepat pada jam operasional</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-ink-primary">Email Redaksi & Layanan</p>
                      <a
                        href={`mailto:${siteConfig.contact.email}`}
                        className="text-brand-700 hover:underline"
                      >
                        {siteConfig.contact.email}
                      </a>
                      <p className="text-xs text-ink-muted">{siteConfig.contact.adminEmail}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-semibold text-ink-primary">Alamat Kantor</p>
                      <p className="text-ink-secondary">
                        {siteConfig.office.street}
                        <br />
                        {siteConfig.office.city}
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Clock className="h-4 w-4" />
                    </span>
                    <div className="space-y-0.5">
                      <p className="font-semibold text-ink-primary">
                        Jam Operasional Pengambilan Buku
                      </p>
                      {siteConfig.operatingHours.map((item) => (
                        <p key={item.day} className="text-xs text-ink-secondary sm:text-sm">
                          {item.day}: {item.hours}
                        </p>
                      ))}
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
                <p className="text-sm font-bold text-brand-900">
                  Ingin mengirim artikel jurnal ilmiah?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  Formulir di samping khusus pertanyaan umum, buku cetak, dan pelatihan. Untuk
                  submission artikel jurnal, langsung akses portal OJS kami.
                </p>
                <a
                  href={siteConfig.journalPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-3 py-2 text-xs"
                >
                  Kunjungi jsp.talitera.com
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Frontend validated contact form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="card-surface space-y-4 p-6 sm:p-8"
                noValidate
              >
                <div>
                  <h2 className="font-serif text-xl font-bold text-brand-900">
                    Kirim Pesan Singkat
                  </h2>
                  <p className="mt-1 text-sm text-ink-secondary">
                    Seluruh validasi berjalan di sisi klien (frontend). Setelah valid, Anda juga
                    dapat meneruskannya langsung ke WhatsApp admin.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor={`${idPrefix}-name`} className="input-label">
                      Nama Lengkap *
                    </label>
                    <input
                      id={`${idPrefix}-name`}
                      type="text"
                      value={form.name}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, name: event.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Masukkan nama Anda"
                      aria-invalid={Boolean(errors.name)}
                      className={`input-field ${errors.name ? 'border-amber-600' : ''}`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-amber-700" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${idPrefix}-email`} className="input-label">
                      Alamat Email *
                    </label>
                    <input
                      id={`${idPrefix}-email`}
                      type="email"
                      value={form.email}
                      onChange={(event) => {
                        setForm((prev) => ({ ...prev, email: event.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="nama@domain.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`input-field ${errors.email ? 'border-amber-600' : ''}`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-amber-700" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor={`${idPrefix}-topic`} className="input-label">
                    Topik Pertanyaan
                  </label>
                  <select
                    id={`${idPrefix}-topic`}
                    value={form.topic}
                    onChange={(event) =>
                      setForm((prev) => ({ ...prev, topic: event.target.value }))
                    }
                    className="input-field"
                  >
                    <option>Penerbitan Buku Cetak</option>
                    <option>Pemesanan & Stok Toko Buku Kantor</option>
                    <option>Pelatihan & Cek Sertifikat</option>
                    <option>Kerja Sama Pengelolaan Jurnal</option>
                    <option>Pertanyaan Umum Lainnya</option>
                  </select>
                </div>

                <div>
                  <label htmlFor={`${idPrefix}-message`} className="input-label">
                    Isi Pesan *
                  </label>
                  <textarea
                    id={`${idPrefix}-message`}
                    rows={5}
                    value={form.message}
                    onChange={(event) => {
                      setForm((prev) => ({ ...prev, message: event.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Tuliskan pertanyaan atau kebutuhan Anda secara jelas..."
                    aria-invalid={Boolean(errors.message)}
                    className={`input-field ${errors.message ? 'border-amber-600' : ''}`}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-amber-700" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="submit" className="btn-primary py-3">
                    <Send className="h-4 w-4" />
                    Kirim Pesan
                  </button>
                  <a
                    href={contactWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-accent py-3"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat Langsung WhatsApp
                  </a>
                </div>
              </form>

              {submittedData && (
                <div className="animate-panel-reveal mt-5 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                  <div>
                    <p className="font-bold">Pesan berhasil divalidasi (Simulasi Frontend)</p>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-900/85 sm:text-sm">
                      Terima kasih, <strong>{submittedData.name}</strong>. Karena website ini
                      bersifat frontend-only tanpa server email, Anda dapat meneruskan isi pesan
                      langsung ke admin melalui tombol WhatsApp di bawah.
                    </p>
                    <a
                      href={contactWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-accent mt-3 py-2 text-xs"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Lanjutkan ke WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-12">
            <OfficeMapPlaceholder />
          </div>
        </div>
      </section>
    </>
  );
}
