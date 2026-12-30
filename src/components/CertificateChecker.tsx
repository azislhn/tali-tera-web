import { useId, useState, type FormEvent } from 'react';
import { Award, CheckCircle2, Clock, Search, XCircle } from 'lucide-react';
import { certificates } from '../data/certificates';
import type { CertificateRecord } from '../types';
import { Badge } from './Badge';

export function CertificateChecker() {
  const [query, setQuery] = useState('');
  const [searched, setSearched] = useState(false);
  const [result, setResult] = useState<CertificateRecord | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const inputId = useId();

  function runLookup(rawCode: string) {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      setErrorMessage('Masukkan nomor sertifikat terlebih dahulu, misalnya TT-2026-001.');
      setResult(null);
      setSearched(false);
      return;
    }

    setErrorMessage('');
    setSearched(true);
    const match = certificates.find(
      (record) => record.certificateNumber.toUpperCase() === normalized
    );
    setResult(match ?? null);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    runLookup(query);
  }

  function handleTrySample(sampleCode: string) {
    setQuery(sampleCode);
    runLookup(sampleCode);
  }

  return (
    <div className="card-surface overflow-hidden border-brand-200">
      <div className="bg-brand-900 px-5 py-6 text-white sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/20 text-amber-300 ring-1 ring-amber-400/30">
            <Award className="h-6 w-6" />
          </span>
          <div>
            <h3 className="font-serif text-xl font-bold sm:text-2xl">
              Cek Nomor Sertifikat Pelatihan
            </h3>
            <p className="text-xs text-brand-100/85 sm:text-sm">
              Verifikasi data dummy sertifikat peserta pendidikan non formal CV Tali Tera secara
              instan.
            </p>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="flex-1">
            <label htmlFor={inputId} className="sr-only">
              Nomor Sertifikat
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id={inputId}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="Masukkan nomor sertifikat (contoh: TT-2026-001)"
                className="input-field h-12 pl-10 text-sm uppercase tracking-wide placeholder:normal-case placeholder:tracking-normal"
              />
            </div>
          </div>
          <button type="submit" className="btn-primary h-12 px-6">
            Periksa Sertifikat
          </button>
        </form>

        {errorMessage && (
          <p className="mt-2.5 text-xs font-semibold text-amber-700" role="alert">
            {errorMessage}
          </p>
        )}

        <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-ink-secondary">
          <span>Coba contoh data dummy:</span>
          {['TT-2026-001', 'TT-2026-002', 'TT-2026-005'].map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => handleTrySample(code)}
              className="rounded-lg border border-slate-200 bg-surface-soft px-2.5 py-1 font-mono text-[11px] font-semibold text-brand-800 transition-colors hover:border-brand-400 hover:bg-brand-50"
            >
              {code}
            </button>
          ))}
        </div>

        {/* Result area */}
        {searched && result && (
          <div className="animate-panel-reveal mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-emerald-200/80 pb-3.5">
              <div className="flex items-center gap-2.5">
                {result.status === 'Valid' ? (
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                ) : (
                  <Clock className="h-6 w-6 text-amber-600" />
                )}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                    Sertifikat Ditemukan
                  </p>
                  <p className="font-mono text-base font-bold text-ink-primary">
                    {result.certificateNumber}
                  </p>
                </div>
              </div>
              <Badge variant={result.status === 'Valid' ? 'emerald' : 'amber'}>
                {result.status}
              </Badge>
            </div>

            <dl className="mt-4 grid gap-3.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-ink-muted">Nama Peserta</dt>
                <dd className="mt-0.5 font-serif text-base font-bold text-brand-900">
                  {result.recipientName}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-medium text-ink-muted">Program Pelatihan</dt>
                <dd className="mt-0.5 font-semibold text-ink-primary">{result.programTitle}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-muted">Tanggal Terbit</dt>
                <dd className="mt-0.5 font-semibold text-ink-primary">{result.issuedDate}</dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-muted">Mode & Beban Belajar</dt>
                <dd className="mt-0.5 font-semibold text-ink-primary">
                  {result.mode} · {result.durationHours}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-ink-muted">Predikat</dt>
                <dd className="mt-0.5 font-semibold text-ink-primary">{result.predicate}</dd>
              </div>
            </dl>
          </div>
        )}

        {searched && !result && (
          <div className="animate-panel-reveal mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-accent-50 p-4 text-sm text-amber-950">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent-600" />
            <div>
              <p className="font-bold">Nomor sertifikat tidak ditemukan</p>
              <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                Pastikan format penulisan sudah sesuai (contoh: <code className="font-mono font-semibold">TT-2026-001</code>).
                Data pada halaman ini menggunakan daftar dummy sementara.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
