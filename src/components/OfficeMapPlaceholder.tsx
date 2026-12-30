import { Clock, ExternalLink, MapPin } from 'lucide-react';
import { siteConfig } from '../config/site';

interface OfficeMapPlaceholderProps {
  compact?: boolean;
}

export function OfficeMapPlaceholder({ compact = false }: OfficeMapPlaceholderProps) {
  return (
    <div
      className={`card-surface overflow-hidden ${
        compact ? 'grid md:grid-cols-12' : 'grid lg:grid-cols-12'
      }`}
    >
      <div className={`p-5 sm:p-6 ${compact ? 'md:col-span-6' : 'lg:col-span-5'}`}>
        <p className="text-xs font-bold uppercase tracking-wider text-brand-700">
          Lokasi Pengambilan Buku
        </p>
        <h3 className="mt-1.5 font-serif text-xl font-bold text-brand-900">
          {siteConfig.office.label}
        </h3>

        <div className="mt-4 space-y-3 text-sm text-ink-secondary">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            <p>
              {siteConfig.office.street}
              <br />
              {siteConfig.office.city}
            </p>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" />
            <div className="space-y-1">
              {siteConfig.operatingHours.map((item) => (
                <p key={item.day} className="text-xs sm:text-sm">
                  <span className="font-semibold text-ink-primary">{item.day}:</span> {item.hours}
                </p>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-4 rounded-xl bg-brand-50 p-3 text-xs leading-relaxed text-brand-900">
          {siteConfig.pickupNote}
        </p>
      </div>

      {/* Styled Google Maps placeholder */}
      <div
        className={`relative min-h-[240px] bg-gradient-to-br from-brand-50 via-slate-100 to-teal-100/60 ${
          compact ? 'md:col-span-6' : 'lg:col-span-7'
        }`}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(15,118,110,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,118,110,0.14) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
          aria-hidden="true"
        />
        <div className="relative flex h-full min-h-[240px] flex-col items-center justify-center p-6 text-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-900 text-amber-400 shadow-lg">
            <MapPin className="h-6 w-6" />
          </span>
          <p className="mt-3 font-serif text-base font-bold text-brand-900">
            Placeholder Peta Lokasi
          </p>
          <p className="mt-1 max-w-xs text-xs text-ink-secondary">
            {siteConfig.office.mapsPlaceholderText}. Ganti bagian ini dengan iframe embed Google
            Maps resmi kantor.
          </p>
          <a
            href={siteConfig.office.mapsExternalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-4 py-2 text-xs"
          >
            Buka di Google Maps
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
