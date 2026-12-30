import { coverImageMap } from '../config/site';
import type { CoverVariant } from '../types';

interface PrintCoverArtProps {
  title: string;
  authorOrCode: string;
  label: string;
  variant: CoverVariant;
  editionType?: 'book' | 'journal';
  className?: string;
}

export function PrintCoverArt({
  title,
  authorOrCode,
  label,
  variant,
  editionType = 'book',
  className = '',
}: PrintCoverArtProps) {
  const imageSrc = coverImageMap[variant];

  return (
    <div
      className={`group/cover relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-brand-900 shadow-md ring-1 ring-slate-900/10 ${className}`}
    >
      <img
        src={imageSrc}
        alt={`Sampul ${editionType === 'journal' ? 'jurnal' : 'buku'} ${title}`}
        className="h-full w-full object-cover transition-transform duration-500 group-hover/cover:scale-[1.03]"
        loading="lazy"
      />
      {/* Soft top/bottom editorial scrim for sharp legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/15 to-slate-950/85"
        aria-hidden="true"
      />
      {/* Subtle printed book spine crease */}
      <div className="book-spine-shadow absolute inset-0" aria-hidden="true" />

      <div className="absolute inset-0 flex flex-col justify-between p-4 text-white sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <span className="inline-block rounded-md bg-white/95 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-900 shadow-sm">
            {label}
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-200">
            {editionType === 'journal' ? 'OJS' : 'CETAK'}
          </span>
        </div>

        <div className="border-t border-white/25 pt-2.5">
          <h4 className="line-clamp-3 font-serif text-sm font-bold leading-snug text-white drop-shadow-sm sm:text-[15px]">
            {title}
          </h4>
          <p className="mt-1.5 line-clamp-1 text-[11px] font-medium text-brand-100">
            {authorOrCode}
          </p>
        </div>
      </div>
    </div>
  );
}
