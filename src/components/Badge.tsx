import type { ReactNode } from 'react';

export type BadgeVariant =
  | 'teal'
  | 'teal-solid'
  | 'amber'
  | 'amber-solid'
  | 'slate'
  | 'emerald'
  | 'dark';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  teal: 'bg-brand-50 text-brand-900 border border-brand-200/80',
  'teal-solid': 'bg-brand-600 text-white border border-brand-600',
  amber: 'bg-accent-100 text-accent-700 border border-accent-200',
  'amber-solid': 'bg-accent-600 text-white border border-accent-600',
  slate: 'bg-slate-100 text-slate-700 border border-slate-200',
  emerald: 'bg-emerald-50 text-emerald-800 border border-emerald-200',
  dark: 'bg-brand-900 text-white border border-brand-900',
};

export function Badge({ children, variant = 'teal', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold leading-none tracking-tight ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
