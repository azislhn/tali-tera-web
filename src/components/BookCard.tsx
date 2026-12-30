import { BookOpen, Eye, MessageCircle } from 'lucide-react';
import type { Book, BookStockStatus } from '../types';
import { formatRupiah } from '../utils/format';
import { Badge, type BadgeVariant } from './Badge';
import { PrintCoverArt } from './PrintCoverArt';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
}

export function getStockBadgeVariant(status: BookStockStatus): BadgeVariant {
  if (status === 'Tersedia di Kantor') return 'emerald';
  if (status === 'Stok Menipis') return 'amber';
  return 'slate';
}

export function BookCard({ book, onSelect }: BookCardProps) {
  return (
    <article className="card-surface-hover flex h-full flex-col overflow-hidden p-4">
      <button
        type="button"
        onClick={() => onSelect(book)}
        className="block w-full text-left focus-visible:rounded-xl"
        aria-label={`Lihat detail buku ${book.title}`}
      >
        <PrintCoverArt
          title={book.title}
          authorOrCode={book.author}
          label={book.category}
          variant={book.coverVariant}
          editionType="book"
        />
      </button>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant={getStockBadgeVariant(book.stockStatus)}>{book.stockStatus}</Badge>
          {book.officeStock > 0 && (
            <span className="text-[11px] font-medium text-ink-muted">
              Sisa {book.officeStock} eks.
            </span>
          )}
        </div>

        <h3 className="mt-2.5 line-clamp-2 font-serif text-base font-bold leading-snug text-brand-900 sm:text-[17px]">
          <button
            type="button"
            onClick={() => onSelect(book)}
            className="text-left transition-colors hover:text-brand-700"
          >
            {book.title}
          </button>
        </h3>

        <p className="mt-1 line-clamp-1 text-xs font-medium text-ink-secondary">{book.author}</p>

        <div className="mt-2.5 flex items-center gap-2 text-[11px] text-ink-muted">
          <BookOpen className="h-3.5 w-3.5 text-brand-600" />
          <span>
            {book.pages} hlm · {book.weightGrams} g · Edisi Cetak
          </span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-end justify-between gap-3 border-t border-slate-100 pt-3.5">
            <div>
              <p className="text-[11px] font-medium text-ink-muted">Harga Cetak</p>
              <p className="text-base font-bold text-brand-900">{formatRupiah(book.price)}</p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onSelect(book)}
                className="btn-outline px-3 py-2 text-xs"
              >
                <Eye className="h-3.5 w-3.5" />
                Detail
              </button>
              <button
                type="button"
                onClick={() => onSelect(book)}
                className="btn-accent px-3 py-2 text-xs"
                aria-label={`Pesan buku ${book.title} via WhatsApp`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Pesan
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
