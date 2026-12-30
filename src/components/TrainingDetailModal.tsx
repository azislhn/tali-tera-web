import { useId, useState, type FormEvent } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  UserRound,
} from 'lucide-react';
import { siteConfig } from '../config/site';
import type { TrainingProgram } from '../types';
import { buildWhatsAppUrl, formatRupiah } from '../utils/format';
import { Badge } from './Badge';
import { ModalDialog } from './ModalDialog';

interface TrainingDetailModalProps {
  training: TrainingProgram | null;
  onClose: () => void;
}

export function TrainingDetailModal({ training, onClose }: TrainingDetailModalProps) {
  const [participantName, setParticipantName] = useState('');
  const [institution, setInstitution] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const nameId = useId();
  const instId = useId();
  const phoneId = useId();

  function handleClose() {
    setSubmitted(false);
    onClose();
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!participantName.trim()) return;
    setSubmitted(true);
  }

  const registrationMessage = training
    ? [
        `Halo admin ${siteConfig.brandName}, saya ingin mendaftar pelatihan berikut:`,
        '',
        `• Program: ${training.title}`,
        `• Mode & Jadwal: ${training.mode} — ${training.dateLabel} (${training.timeLabel})`,
        `• Biaya: ${formatRupiah(training.fee)}`,
        participantName.trim() ? `• Nama Lengkap: ${participantName.trim()}` : '',
        institution.trim() ? `• Instansi / Asal: ${institution.trim()}` : '',
        phone.trim() ? `• Nomor WhatsApp: ${phone.trim()}` : '',
        '',
        'Mohon informasi ketersediaan kursi dan prosedur konfirmasi pendaftaran. Terima kasih.',
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <ModalDialog
      open={training !== null}
      onClose={handleClose}
      title={training?.title ?? 'Detail Pelatihan'}
      subtitle={training ? `${training.category} · ${training.duration}` : undefined}
      maxWidthClass="max-w-3xl"
    >
      {training && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={training.mode === 'Daring' ? 'teal' : 'amber'}>
              {training.mode}
            </Badge>
            <Badge variant="slate">{training.quotaLabel}</Badge>
            <Badge variant="emerald">Sertifikat {training.certificateHours}</Badge>
          </div>

          <div className="grid gap-3 rounded-2xl border border-slate-200 bg-surface-soft p-4 text-sm sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Jadwal
                </p>
                <p className="font-semibold text-ink-primary">{training.dateLabel}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Waktu
                </p>
                <p className="font-semibold text-ink-primary">{training.timeLabel}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Lokasi / Media
                </p>
                <p className="font-semibold text-ink-primary">{training.location}</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Award className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">
                  Biaya Investasi
                </p>
                <p className="font-serif text-lg font-bold text-brand-900">
                  {formatRupiah(training.fee)}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-base font-bold text-brand-900">Silabus Ringkas</h4>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{training.summary}</p>
            <ol className="mt-3 space-y-2">
              {training.syllabus.map((topic, index) => (
                <li
                  key={topic}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white px-3.5 py-2.5 text-sm text-ink-primary shadow-sm"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-xs font-bold text-brand-700">
                    {index + 1}
                  </span>
                  <span>{topic}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {/* Speaker profile */}
            <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-4">
              <div className="flex items-center gap-2 text-brand-800">
                <UserRound className="h-4 w-4" />
                <h4 className="text-sm font-bold">Profil Narasumber</h4>
              </div>
              <p className="mt-2 font-serif text-base font-bold text-brand-900">
                {training.speaker.name}
              </p>
              <p className="text-xs font-semibold text-brand-700">{training.speaker.role}</p>
              <p className="text-xs text-ink-muted">{training.speaker.institution}</p>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                {training.speaker.bio}
              </p>
            </div>

            {/* Facilities */}
            <div className="rounded-2xl border border-slate-200 bg-surface-soft p-4">
              <h4 className="text-sm font-bold text-brand-900">Fasilitas Peserta</h4>
              <ul className="mt-2.5 space-y-2">
                {training.facilities.map((facility) => (
                  <li key={facility} className="flex items-start gap-2 text-xs text-ink-secondary sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{facility}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Registration form */}
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-accent-200 bg-accent-50/70 p-4 sm:p-5"
          >
            <h4 className="font-serif text-base font-bold text-brand-900">
              Pendaftaran Cepat Peserta
            </h4>
            <p className="mt-1 text-xs text-ink-secondary">
              Isi data singkat di bawah ini, lalu kirimkan konfirmasi pendaftaran ke WhatsApp admin
              pelatihan.
            </p>

            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              <div>
                <label htmlFor={nameId} className="input-label">
                  Nama Lengkap *
                </label>
                <input
                  id={nameId}
                  type="text"
                  required
                  value={participantName}
                  onChange={(event) => {
                    setParticipantName(event.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Nama & gelar"
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor={instId} className="input-label">
                  Instansi / Kampus
                </label>
                <input
                  id={instId}
                  type="text"
                  value={institution}
                  onChange={(event) => setInstitution(event.target.value)}
                  placeholder="Opsional"
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor={phoneId} className="input-label">
                  No. WhatsApp
                </label>
                <input
                  id={phoneId}
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="08xx-xxxx-xxxx"
                  className="input-field"
                />
              </div>
            </div>

            {submitted && (
              <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-900">
                Data pendaftaran <strong>{participantName}</strong> siap dikirim. Klik tombol
                WhatsApp di samping untuk menyelesaikan konfirmasi kursi.
              </div>
            )}

            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <button type="submit" className="btn-primary">
                Siapkan Ringkasan
              </button>
              <a
                href={buildWhatsAppUrl(registrationMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-accent flex-1"
              >
                <MessageCircle className="h-4 w-4" />
                Daftar via WhatsApp
              </a>
            </div>
          </form>
        </div>
      )}
    </ModalDialog>
  );
}
