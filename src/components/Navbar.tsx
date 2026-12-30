import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  GraduationCap,
  Library,
  Menu,
  Newspaper,
  X,
} from 'lucide-react';
import { Logo } from './Logo';

const serviceItems = [
  {
    to: '/jurnal',
    title: 'Penerbitan Jurnal',
    description: 'Etalase jurnal aktif & tautan portal OJS',
    icon: Newspaper,
  },
  {
    to: '/penerbitan',
    title: 'Penerbitan Buku',
    description: 'Khusus buku cetak fisik ber-ISBN',
    icon: BookOpen,
  },
  {
    to: '/toko',
    title: 'Toko Buku Fisik',
    description: 'Ambil di kantor atau kirim ekspedisi',
    icon: Library,
  },
  {
    to: '/pelatihan',
    title: 'Pelatihan & Diklat',
    description: 'Kelas daring/luring & cek sertifikat',
    icon: GraduationCap,
  },
] as const;

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
    isActive
      ? 'bg-brand-50 text-brand-700'
      : 'text-slate-700 hover:bg-slate-100 hover:text-brand-900'
  }`;

export function Navbar() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const isServiceRoute = ['/jurnal', '/penerbitan', '/toko', '/pelatihan'].some((path) =>
    location.pathname.startsWith(path)
  );

  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[4.5rem]">
        <Link to="/" className="shrink-0" aria-label="CV Tali Tera — Beranda">
          <Logo />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          <NavLink to="/" end className={desktopLinkClass}>
            Beranda
          </NavLink>
          <NavLink to="/tentang" className={desktopLinkClass}>
            Tentang Kami
          </NavLink>

          {/* Layanan dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              id="nav-layanan-button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                isServiceRoute || dropdownOpen
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-brand-900'
              }`}
            >
              Layanan
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                aria-labelledby="nav-layanan-button"
                className="absolute left-0 top-full w-72 pt-2"
              >
                <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-modal">
                  {serviceItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        role="menuitem"
                        className="flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-brand-50"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-ink-primary">
                            {item.title}
                          </span>
                          <span className="block text-xs text-ink-secondary">
                            {item.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <NavLink to="/toko" className={desktopLinkClass}>
            Katalog Buku
          </NavLink>
          <NavLink to="/pelatihan" className={desktopLinkClass}>
            Pelatihan
          </NavLink>
          <NavLink to="/kontak" className={desktopLinkClass}>
            Kontak
          </NavLink>
        </nav>

        <div className="hidden shrink-0 items-center lg:flex">
          <Link to="/penerbitan#form-naskah" className="btn-accent py-2.5">
            Ajukan Naskah
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <nav aria-label="Navigasi seluler" className="container-page flex flex-col gap-1 py-4">
            <NavLink to="/" end className={desktopLinkClass}>
              Beranda
            </NavLink>
            <NavLink to="/tentang" className={desktopLinkClass}>
              Tentang Kami
            </NavLink>

            <div className="my-1.5 rounded-xl bg-surface-soft p-2.5">
              <p className="mb-1.5 px-2 text-[11px] font-bold uppercase tracking-wider text-brand-700">
                Layanan CV Tali Tera
              </p>
              <div className="grid gap-1">
                {serviceItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm font-semibold text-slate-700 hover:bg-white hover:text-brand-700"
                    >
                      <Icon className="h-4 w-4 text-brand-600" />
                      {item.title}
                    </Link>
                  );
                })}
              </div>
            </div>

            <NavLink to="/toko" className={desktopLinkClass}>
              Katalog Buku
            </NavLink>
            <NavLink to="/pelatihan" className={desktopLinkClass}>
              Pelatihan
            </NavLink>
            <NavLink to="/kontak" className={desktopLinkClass}>
              Kontak
            </NavLink>

            <div className="mt-3 pt-3 border-t border-slate-200">
              <Link to="/penerbitan#form-naskah" className="btn-accent w-full">
                Ajukan Naskah Cetak
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
