import { Calendar, ExternalLink } from 'lucide-react';
import type { Journal } from '../types';
import { Badge } from './Badge';
import { PrintCoverArt } from './PrintCoverArt';

interface JournalCardProps {
  journal: Journal;
}

export function JournalCard({ journal }: JournalCardProps) {
  return (
    <article className="card-surface-hover flex h-full flex-col overflow-hidden p-5 sm:flex-row sm:gap-5">
      <div className="w-full shrink-0 sm:w-40 md:w-44">
        <PrintCoverArt
          title={journal.name}
          authorOrCode={`p-ISSN ${journal.pIssn}`}
          label={journal.shortCode}
          variant={journal.coverVariant}
          editionType="journal"
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col sm:mt-0">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="teal">{journal.accentLabel}</Badge>
          <span className="text-xs font-semibold text-ink-muted">{journal.latestIssue}</span>
        </div>

        <h3 className="mt-2.5 font-serif text-lg font-bold leading-snug text-brand-900">
          {journal.name}
        </h3>

        <p className="mt-1.5 text-xs font-medium text-brand-700">{journal.focus}</p>

        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
          {journal.scopeDescription}
        </p>

        <div className="mt-3.5 grid gap-1.5 rounded-xl bg-surface-soft p-3 text-xs text-ink-secondary sm:grid-cols-2">
          <div>
            <span className="font-semibold text-ink-primary">p-ISSN:</span> {journal.pIssn}
          </div>
          <div>
            <span className="font-semibold text-ink-primary">e-ISSN:</span> {journal.eIssn}
          </div>
          <div className="flex items-center gap-1.5 sm:col-span-2">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-brand-600" />
            <span>{journal.frequency}</span>
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {journal.indexing.map((idx) => (
            <Badge key={idx} variant="slate" className="px-2.5 py-0.5 text-[11px]">
              {idx}
            </Badge>
          ))}
        </div>

        <div className="mt-auto pt-4">
          <a
            href={journal.ojsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-full text-xs sm:w-auto sm:text-sm"
          >
            Kunjungi OJS
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
