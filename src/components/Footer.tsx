import { Link } from 'react-router-dom';
import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl } from '../utils/format';
import { Logo } from './Logo';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-brand-50">
      <div className="container-page py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <Logo inverted />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-brand-100/85">
              Rumah penerbitan akademik dan pendidikan non formal yang berkomitmen pada mutu
              jurnal ilmiah, buku cetak fisik ber-ISBN, serta pelatihan terapan bagi pendidik dan
              peneliti Indonesia.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-500/15 px-3 py-2 text-xs font-medium text-amber-200">
              <span>{siteConfig.policies.printOnlyShort}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-base font-semibold text-white">Navigasi</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-100/85">
              <li>
                <Link to="/" className="transition-colors hover:text-amber-300">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/tentang" className="transition-colors hover:text-amber-300">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/toko" className="transition-colors hover:text-amber-300">
                  Katalog Buku Fisik
                </Link>
              </li>
              <li>
                <Link to="/pelatihan" className="transition-colors hover:text-amber-300">
                  Pelatihan & Sertifikat
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="transition-colors hover:text-amber-300">
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">Unit Usaha</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-100/85">
              <li>
                <Link to="/jurnal" className="transition-colors hover:text-amber-300">
                  Penerbitan Jurnal Ilmiah
                </Link>
              </li>
              <li>
                <Link to="/penerbitan" className="transition-colors hover:text-amber-300">
                  Penerbitan Buku Cetak
                </Link>
              </li>
              <li>
                <Link to="/toko" className="transition-colors hover:text-amber-300">
                  Toko Buku Kantor
                </Link>
              </li>
              <li>
                <Link to="/pelatihan" className="transition-colors hover:text-amber-300">
                  Pendidikan Non Formal
                </Link>
              </li>
              <li className="pt-1">
                <a
                  href={siteConfig.journalPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-amber-300 transition-colors hover:text-amber-200"
                >
                  Portal OJS (jsp.talitera.com)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & pickup hours */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-base font-semibold text-white">Kantor & Layanan</h3>
            <ul className="mt-4 space-y-3 text-sm text-brand-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  {siteConfig.office.street}, {siteConfig.office.city}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>
                  Senin–Jumat: {siteConfig.operatingHours[0].hours}
                  <br />
                  Sabtu: {siteConfig.operatingHours[1].hours}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber-400" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-amber-300"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber-400" />
                <a
                  href={buildWhatsAppUrl(
                    'Halo admin CV Tali Tera, saya ingin berkonsultasi mengenai layanan penerbitan / buku cetak / pelatihan.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-amber-300"
                >
                  {siteConfig.contact.whatsappDisplay} (WA)
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-brand-200/80 sm:flex-row">
          <p>
            &copy; {year} {siteConfig.brandName} ({siteConfig.domain}). Hak cipta dilindungi.
          </p>
          <p>Catatan: Data katalog, nomor WA, legalitas & sertifikat masih bersifat placeholder.</p>
        </div>
      </div>
    </footer>
  );
}
