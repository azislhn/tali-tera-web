import { useMemo, useState } from 'react';
import { Award, GraduationCap, Monitor, Users } from 'lucide-react';
import { Badge } from '../components/Badge';
import { CertificateChecker } from '../components/CertificateChecker';
import { SectionHeader } from '../components/SectionHeader';
import { TrainingCard } from '../components/TrainingCard';
import { TrainingDetailModal } from '../components/TrainingDetailModal';
import { trainings } from '../data/trainings';
import type { TrainingMode, TrainingProgram } from '../types';

const modeOptions: ('Semua' | TrainingMode)[] = ['Semua', 'Daring', 'Luring'];

export function TrainingPage() {
  const [selectedMode, setSelectedMode] = useState<'Semua' | TrainingMode>('Semua');
  const [selectedTraining, setSelectedTraining] = useState<TrainingProgram | null>(null);

  const filteredTrainings = useMemo(() => {
    if (selectedMode === 'Semua') return trainings;
    return trainings.filter((program) => program.mode === selectedMode);
  }, [selectedMode]);

  return (
    <>
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <Badge variant="teal">Unit Usaha · Pendidikan Non Formal</Badge>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">
              Pelatihan, Workshop & Verifikasi Sertifikat
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Program peningkatan kapasitas praktis bagi dosen, guru, mahasiswa pascasarjana, dan
              peneliti. Tersedia kelas <strong className="font-semibold text-ink-primary">Daring</strong>{' '}
              maupun <strong className="font-semibold text-ink-primary">Luring</strong> lengkap
              dengan silabus ringkas dan nomor registrasi sertifikat.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#jadwal-pelatihan" className="btn-accent">
                <GraduationCap className="h-4 w-4" />
                Lihat Jadwal Kelas
              </a>
              <a href="#cek-sertifikat" className="btn-outline">
                <Award className="h-4 w-4" />
                Cek Nomor Sertifikat
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <div className="card-surface flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Monitor className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-brand-900">Kelas Daring Interaktif</p>
                <p className="text-xs text-ink-secondary">Live Zoom + rekaman & modul</p>
              </div>
            </div>
            <div className="card-surface flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-100 text-accent-700">
                <Users className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-brand-900">Kelas Luring Terbatas</p>
                <p className="text-xs text-ink-secondary">Klinik naskah tatap muka</p>
              </div>
            </div>
            <div className="card-surface flex items-center gap-3 p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-brand-900">Sertifikat Bernomor</p>
                <p className="text-xs text-ink-secondary">Terdaftar pada indeks cek daring</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Trainings */}
      <section id="jadwal-pelatihan" className="scroll-mt-24 bg-white py-12 sm:py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Jadwal Mendatang"
            title="Program Pelatihan & Kelas Terdekat"
            description="Pilih filter Daring atau Luring untuk menyesuaikan jadwal. Klik Silabus untuk melihat profil narasumber dan formulir pendaftaran."
            action={
              <div
                role="group"
                aria-label="Filter mode pelatihan"
                className="inline-flex rounded-xl border border-slate-200 bg-surface-soft p-1"
              >
                {modeOptions.map((mode) => {
                  const active = selectedMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setSelectedMode(mode)}
                      className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        active
                          ? 'bg-brand-600 text-white shadow-sm'
                          : 'text-ink-secondary hover:bg-white hover:text-brand-900'
                      }`}
                    >
                      {mode}
                    </button>
                  );
                })}
              </div>
            }
          />

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {filteredTrainings.map((training) => (
              <TrainingCard
                key={training.id}
                training={training}
                onSelect={setSelectedTraining}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Certificate Verification Section */}
      <section
        id="cek-sertifikat"
        className="scroll-mt-24 border-t border-slate-200/80 bg-surface-soft py-12 sm:py-16"
      >
        <div className="container-page">
          <SectionHeader
            eyebrow="Layanan Verifikasi"
            title="Periksa Keaslian Nomor Sertifikat"
            description="Masukkan nomor sertifikat peserta yang tertera pada pojok dokumen (data saat ini masih menggunakan contoh dummy)."
            align="center"
            className="mb-8"
          />
          <div className="mx-auto max-w-4xl">
            <CertificateChecker />
          </div>
        </div>
      </section>

      <TrainingDetailModal
        training={selectedTraining}
        onClose={() => setSelectedTraining(null)}
      />
    </>
  );
}
