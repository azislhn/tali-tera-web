import { useId, useState } from 'react';
import { Check, Copy, MapPin, MessageCircle, Truck } from 'lucide-react';
import { siteConfig } from '../config/site';
import type { Book, ShippingMethod } from '../types';
import { buildWhatsAppUrl, formatRupiah, formatWeight } from '../utils/format';

interface WhatsAppOrderFormProps {
  book: Book;
}

export function WhatsAppOrderForm({ book }: WhatsAppOrderFormProps) {
  const [method, setMethod] = useState<ShippingMethod>('Ambil di Kantor');
  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [cityOrAddress, setCityOrAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const nameId = useId();
  const addressId = useId();
  const noteId = useId();
  const qtyId = useId();

  const maxQty = book.stockStatus === 'Pre-Order' ? 20 : Math.max(1, book.officeStock);
  const safeQty = Math.min(Math.max(1, quantity), maxQty);
  const subtotal = book.price * safeQty;
  const totalWeightGrams = book.weightGrams * safeQty;

  const messageLines = [
    `Halo admin ${siteConfig.brandName}, saya ingin memesan buku edisi cetak berikut:`,
    '',
    `• Judul: ${book.title}`,
    `• Penulis: ${book.author}`,
    `• ISBN: ${book.isbn}`,
    `• Status: ${book.stockStatus}`,
    `• Jumlah: ${safeQty} eksemplar`,
    `• Harga satuan: ${formatRupiah(book.price)}`,
    `• Estimasi subtotal buku: ${formatRupiah(subtotal)}`,
    `• Total berat perkiraan: ${formatWeight(totalWeightGrams)}`,
    `• Metode penerimaan: ${method}`,
  ];

  if (buyerName.trim()) {
    messageLines.push(`• Nama pemesan: ${buyerName.trim()}`);
  }
  if (method === 'Kirim via Ekspedisi' && cityOrAddress.trim()) {
    messageLines.push(`• Alamat/kota pengiriman: ${cityOrAddress.trim()}`);
  }
  if (notes.trim()) {
    messageLines.push(`• Catatan tambahan: ${notes.trim()}`);
  }

  messageLines.push(
    '',
    method === 'Ambil di Kantor'
      ? 'Mohon konfirmasi ketersediaan stok untuk pengambilan di kantor & rincian pembayaran tunai/transfer. Terima kasih.'
      : 'Mohon konfirmasi ketersediaan stok, estimasi ongkos kirim ekspedisi, serta nomor rekening pembayaran. Terima kasih.'
  );

  const formattedMessage = messageLines.join('\n');
  const waUrl = buildWhatsAppUrl(formattedMessage);

  async function handleCopyMessage() {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h4 className="font-serif text-base font-bold text-brand-900">
          Form Pemesanan via WhatsApp
        </h4>
        <span className="rounded-full bg-accent-100 px-2.5 py-0.5 text-[11px] font-semibold text-accent-700">
          Tanpa Payment Gateway
        </span>
      </div>
      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
        Pilih metode penerimaan dan jumlah eksemplar. Tautan WhatsApp akan terisi otomatis agar
        admin dapat mengonfirmasi stok dan pembayaran secara manual.
      </p>

      {/* Shipping method radio group */}
      <fieldset className="mt-4">
        <legend className="input-label">Metode Penerimaan Buku</legend>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <label
            className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition-colors ${
              method === 'Ambil di Kantor'
                ? 'border-brand-600 bg-white shadow-sm ring-1 ring-brand-600'
                : 'border-slate-200 bg-white/80 hover:border-brand-300'
            }`}
          >
            <input
              type="radio"
              name="shipping-method"
              value="Ambil di Kantor"
              checked={method === 'Ambil di Kantor'}
              onChange={() => setMethod('Ambil di Kantor')}
              className="mt-1 accent-brand-600"
            />
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-primary">
                <MapPin className="h-4 w-4 text-brand-600" />
                Ambil di Kantor
              </span>
              <span className="mt-0.5 block text-[11px] text-ink-secondary">
                Konfirmasi & bayar tunai / transfer
              </span>
            </span>
          </label>

          <label
            className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 transition-colors ${
              method === 'Kirim via Ekspedisi'
                ? 'border-brand-600 bg-white shadow-sm ring-1 ring-brand-600'
                : 'border-slate-200 bg-white/80 hover:border-brand-300'
            }`}
          >
            <input
              type="radio"
              name="shipping-method"
              value="Kirim via Ekspedisi"
              checked={method === 'Kirim via Ekspedisi'}
              onChange={() => setMethod('Kirim via Ekspedisi')}
              className="mt-1 accent-brand-600"
            />
            <span className="min-w-0">
              <span className="flex items-center gap-1.5 text-sm font-semibold text-ink-primary">
                <Truck className="h-4 w-4 text-brand-600" />
                Kirim via Ekspedisi
              </span>
              <span className="mt-0.5 block text-[11px] text-ink-secondary">
                Ongkir dikonfirmasi manual oleh admin
              </span>
            </span>
          </label>
        </div>
      </fieldset>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={qtyId} className="input-label">
            Jumlah Eksemplar
          </label>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              aria-label="Kurangi jumlah eksemplar"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-base font-bold text-ink-primary hover:bg-slate-50"
            >
              −
            </button>
            <input
              id={qtyId}
              type="number"
              min={1}
              max={maxQty}
              value={safeQty}
              onChange={(event) => {
                const parsed = Number.parseInt(event.target.value, 10);
                setQuantity(Number.isNaN(parsed) ? 1 : Math.min(Math.max(1, parsed), maxQty));
              }}
              className="input-field h-10 text-center font-semibold"
            />
            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.min(maxQty, prev + 1))}
              aria-label="Tambah jumlah eksemplar"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-base font-bold text-ink-primary hover:bg-slate-50"
            >
              +
            </button>
          </div>
          {book.officeStock > 0 && (
            <p className="mt-1 text-[11px] text-ink-muted">Maks. stok kantor: {book.officeStock} eks.</p>
          )}
        </div>

        <div>
          <label htmlFor={nameId} className="input-label">
            Nama Pemesan (Opsional)
          </label>
          <input
            id={nameId}
            type="text"
            value={buyerName}
            onChange={(event) => setBuyerName(event.target.value)}
            placeholder="Contoh: Budi Santoso"
            className="input-field"
          />
        </div>
      </div>

      {method === 'Kirim via Ekspedisi' && (
        <div className="mt-3">
          <label htmlFor={addressId} className="input-label">
            Kota / Alamat Lengkap Pengiriman
          </label>
          <input
            id={addressId}
            type="text"
            value={cityOrAddress}
            onChange={(event) => setCityOrAddress(event.target.value)}
            placeholder="Contoh: Kec. Lowokwaru, Kota Malang, Jawa Timur"
            className="input-field"
          />
        </div>
      )}

      <div className="mt-3">
        <label htmlFor={noteId} className="input-label">
          Catatan Tambahan (Opsional)
        </label>
        <input
          id={noteId}
          type="text"
          value={notes}
          onChange={(event) => setNotes(event.target.value)}
          placeholder="Contoh: Minta nota cetak untuk instansi / jadwal ambil besok pagi"
          className="input-field"
        />
      </div>

      {/* Live summary */}
      <div className="mt-4 rounded-xl border border-brand-200/80 bg-white p-3.5 text-sm">
        <div className="flex items-center justify-between text-ink-secondary">
          <span>Subtotal ({safeQty} eks. buku cetak)</span>
          <span className="font-bold text-brand-900">{formatRupiah(subtotal)}</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between text-xs text-ink-muted">
          <span>Estimasi berat paket</span>
          <span>{formatWeight(totalWeightGrams)}</span>
        </div>
        <div className="mt-1.5 flex items-center justify-between text-xs text-ink-muted">
          <span>Ongkos kirim</span>
          <span>
            {method === 'Ambil di Kantor' ? 'Rp 0 (Ambil di Kantor)' : 'Konfirmasi manual via WA'}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-accent flex-1 py-3"
        >
          <MessageCircle className="h-4 w-4" />
          Pesan via WhatsApp
        </a>
        <button
          type="button"
          onClick={handleCopyMessage}
          className="btn-outline px-4 py-3 text-xs sm:text-sm"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Pesan Disalin' : 'Salin Teks'}
        </button>
      </div>
    </div>
  );
}
