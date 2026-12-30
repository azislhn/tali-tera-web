import { BookOpen, CheckCircle2, Layers, Package, Ruler, Scale, Tag } from 'lucide-react';
import { siteConfig } from '../config/site';
import type { Book } from '../types';
import { formatRupiah, formatWeight } from '../utils/format';
import { Badge } from './Badge';
import { getStockBadgeVariant } from './BookCard';
import { ModalDialog } from './ModalDialog';
import { PrintCoverArt } from './PrintCoverArt';
import { WhatsAppOrderForm } from './WhatsAppOrderForm';

interface BookDetailModalProps {
  book: Book | null;
  onClose: () => void;
}

export function BookDetailModal({ book, onClose }: BookDetailModalProps) {
  return (
    <ModalDialog
      open={book !== null}
      onClose={onClose}
      title={book?.title ?? 'Detail Buku'}
      subtitle={book?.subtitle ?? book?.author}
      maxWidthClass="max-w-4xl"
    >
      {book && (
        <div className="space-y-6">
          <div className="grid gap-6 md:grid-cols-12">
            {/* Cover column */}
            <div className="md:col-span-4">
              <PrintCoverArt
                title={book.title}
                authorOrCode={book.author}
                label={book.category}
                variant={book.coverVariant}
                editionType="book"
                className="mx-auto max-w-[240px]"
              />
              <div className="mt-4 rounded-xl border border-accent-200 bg-accent-50 p-3 text-center text-xs font-semibold text-accent-700">
                {siteConfig.policies.printOnlyShort}
              </div>
            </div>

            {/* Detail & physical specification column */}
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="teal">{book.category}</Badge>
                <Badge variant={getStockBadgeVariant(book.stockStatus)}>{book.stockStatus}</Badge>
                <Badge variant="slate">{book.edition}</Badge>
              </div>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-sm font-medium text-ink-secondary">
                    Penulis: <strong className="text-ink-primary">{book.author}</strong>
                  </p>
                  {book.editor && (
                    <p className="mt-0.5 text-xs text-ink-muted">Editor: {book.editor}</p>
                  )}
                </div>
                <div className="text-left sm:text-right">
                  <p className="text-xs font-medium text-ink-muted">Harga Edisi Cetak</p>
                  <p className="font-serif text-2xl font-bold text-brand-900">
                    {formatRupiah(book.price)}
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <h4 className="text-sm font-bold text-brand-900">Sinopsis Singkat</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                  {book.synopsis}
                </p>
              </div>

              <ul className="mt-3.5 space-y-1.5">
                {book.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-ink-secondary sm:text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Physical specifications */}
              <div className="mt-5 rounded-2xl border border-slate-200 bg-surface-soft p-4">
                <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-brand-800">
                  Spesifikasi Fisik Buku Cetak
                </h4>
                <dl className="grid gap-3 text-xs sm:grid-cols-2 sm:text-sm">
                  <div className="flex items-start gap-2">
                    <Tag className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <div>
                      <dt className="text-[11px] font-medium text-ink-muted">ISBN</dt>
                      <dd className="font-semibold text-ink-primary">{book.isbn}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Ruler className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <div>
                      <dt className="text-[11px] font-medium text-ink-muted">Ukuran</dt>
                      <dd className="font-semibold text-ink-primary">{book.size}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <div>
                      <dt className="text-[11px] font-medium text-ink-muted">Jumlah Halaman</dt>
                      <dd className="font-semibold text-ink-primary">
                        {book.pages} halaman ({book.paperType})
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <div>
                      <dt className="text-[11px] font-medium text-ink-muted">Jenis Sampul</dt>
                      <dd className="font-semibold text-ink-primary">{book.coverType}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Scale className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <div>
                      <dt className="text-[11px] font-medium text-ink-muted">Berat Fisik</dt>
                      <dd className="font-semibold text-ink-primary">
                        {formatWeight(book.weightGrams)}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Package className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <div>
                      <dt className="text-[11px] font-medium text-ink-muted">Stok Kantor</dt>
                      <dd className="font-semibold text-ink-primary">
                        {book.officeStock > 0
                          ? `${book.officeStock} eksemplar tersedia`
                          : 'Pre-Order (sedang proses cetak)'}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          <WhatsAppOrderForm book={book} />
        </div>
      )}
    </ModalDialog>
  );
}
