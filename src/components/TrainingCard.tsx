import { Calendar, Clock, MapPin, UserRound } from 'lucide-react';
import type { TrainingProgram } from '../types';
import { formatRupiah } from '../utils/format';
import { Badge } from './Badge';

interface TrainingCardProps {
  training: TrainingProgram;
  onSelect: (training: TrainingProgram) => void;
}

export function TrainingCard({ training, onSelect }: TrainingCardProps) {
  return (
    <article className="card-surface-hover flex h-full flex-col p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant={training.mode === 'Daring' ? 'teal' : 'amber'}>{training.mode}</Badge>
          <Badge variant="slate">{training.category}</Badge>
        </div>
        <span className="text-xs font-semibold text-accent-700">{training.quotaLabel}</span>
      </div>

      <h3 className="mt-3.5 font-serif text-lg font-bold leading-snug text-brand-900 sm:text-xl">
        <button
          type="button"
          onClick={() => onSelect(training)}
          className="text-left transition-colors hover:text-brand-700"
        >
          {training.title}
        </button>
      </h3>

      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
        {training.summary}
      </p>

      <div className="mt-4 space-y-2 rounded-xl bg-surface-soft p-3.5 text-xs text-ink-secondary">
        <div className="flex items-center gap-2">
          <Calendar className="h-3.5 w-3.5 shrink-0 text-brand-600" />
          <span className="font-semibold text-ink-primary">{training.dateLabel}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 shrink-0 text-brand-600" />
          <span>
            {training.timeLabel} · {training.duration}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-600" />
          <span className="line-clamp-1">{training.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <UserRound className="h-3.5 w-3.5 shrink-0 text-brand-600" />
          <span className="line-clamp-1">{training.speaker.name}</span>
        </div>
      </div>

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-[11px] font-medium text-ink-muted">Biaya Pelatihan</p>
            <p className="text-lg font-bold text-brand-900">{formatRupiah(training.fee)}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelect(training)}
              className="btn-outline px-3.5 py-2 text-xs sm:text-sm"
            >
              Silabus
            </button>
            <button
              type="button"
              onClick={() => onSelect(training)}
              className="btn-accent px-3.5 py-2 text-xs sm:text-sm"
            >
              Daftar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
