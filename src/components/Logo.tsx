interface LogoProps {
  inverted?: boolean;
  className?: string;
}

export function Logo({ inverted = false, className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span
        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl shadow-sm ${
          inverted ? 'bg-brand-800 ring-1 ring-white/15' : 'bg-brand-900'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="h-6 w-6" fill="none">
          <path
            d="M10 11.5C10 10.12 11.12 9 12.5 9H18.5C19.33 9 20 9.67 20 10.5V30C18.85 28.9 17.2 28.3 15.3 28.3H11.5C10.67 28.3 10 27.63 10 26.8V11.5Z"
            fill="#0D9488"
          />
          <path
            d="M30 11.5C30 10.12 28.88 9 27.5 9H21.5C20.67 9 20 9.67 20 10.5V30C21.15 28.9 22.8 28.3 24.7 28.3H28.5C29.33 28.3 30 27.63 30 26.8V11.5Z"
            fill="#F0FDFA"
          />
          <path d="M20 10.5V31.5" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="20" cy="31.5" r="2.2" fill="#F59E0B" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg font-bold tracking-tight ${
            inverted ? 'text-white' : 'text-brand-900'
          }`}
        >
          Tali Tera
        </span>
        <span
          className={`mt-0.5 text-[11px] font-medium tracking-wide ${
            inverted ? 'text-brand-200' : 'text-ink-secondary'
          }`}
        >
          CV Penerbit & Edukasi
        </span>
      </span>
    </span>
  );
}
