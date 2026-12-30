import { siteConfig } from '../config/site';

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatWeight(grams: number): string {
  if (grams >= 1000) {
    const kg = grams / 1000;
    return `${kg.toLocaleString('id-ID', { maximumFractionDigits: 2 })} kg (${grams} gram)`;
  }
  return `${grams} gram`;
}

export function buildWhatsAppUrl(message: string, phoneNumber?: string): string {
  const digitsOnly = (phoneNumber ?? siteConfig.contact.whatsappNumber).replace(/\D/g, '');
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}
