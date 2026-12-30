import type { ReactNode } from 'react';
import { Info, ShieldAlert } from 'lucide-react';

interface NoticeBannerProps {
  title: string;
  description: string;
  variant?: 'amber' | 'teal';
  action?: ReactNode;
  className?: string;
}

export function NoticeBanner({
  title,
  description,
  variant = 'amber',
  action,
  className = '',
}: NoticeBannerProps) {
  const isAmber = variant === 'amber';

  return (
    <div
      role="note"
      className={`rounded-2xl border p-4 sm:p-5 ${
        isAmber
          ? 'border-accent-200 bg-accent-50 text-amber-950'
          : 'border-brand-200 bg-brand-50 text-brand-950'
      } ${className}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div
            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
              isAmber ? 'bg-accent-100 text-accent-700' : 'bg-brand-100 text-brand-700'
            }`}
            aria-hidden="true"
          >
            {isAmber ? <ShieldAlert className="h-5 w-5" /> : <Info className="h-5 w-5" />}
          </div>
          <div>
            <p className="text-sm font-bold text-ink-primary sm:text-[15px]">{title}</p>
            <p className="mt-1 text-xs leading-relaxed text-ink-secondary sm:text-sm">
              {description}
            </p>
          </div>
        </div>
        {action && <div className="shrink-0 pl-12 sm:pl-0">{action}</div>}
      </div>
    </div>
  );
}
