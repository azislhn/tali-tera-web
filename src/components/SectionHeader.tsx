import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className = '',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCenter
          ? 'mx-auto max-w-2xl items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      } ${className}`}
    >
      <div className={isCenter ? 'w-full' : 'max-w-2xl'}>
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl lg:text-[2.1rem] lg:leading-tight">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
