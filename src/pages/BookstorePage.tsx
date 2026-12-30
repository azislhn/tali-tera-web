import { useId, useMemo, useState } from 'react';
import { BookOpenCheck, RotateCcw, Search, ShieldAlert } from 'lucide-react';
import { Badge } from '../components/Badge';
import { BookCard } from '../components/BookCard';
import { BookDetailModal } from '../components/BookDetailModal';
import { NoticeBanner } from '../components/NoticeBanner';
import { OfficeMapPlaceholder } from '../components/OfficeMapPlaceholder';
import { SectionHeader } from '../components/SectionHeader';
import { siteConfig } from '../config/site';
import { bookCategories, books, bookStockStatuses } from '../data/books';
import type { Book, BookCategory, BookStockStatus } from '../types';

export function BookstorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | BookCategory>('Semua');
  const [selectedStatus, setSelectedStatus] = useState<'Semua' | BookStockStatus>('Semua');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  const searchId = useId();
  const categoryId = useId();
  const statusId = useId();

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return books.filter((book) => {
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.isbn.toLowerCase().includes(q);
      const matchesCategory =
        selectedCategory === 'Semua' || book.category === selectedCategory;
      const matchesStatus = selectedStatus === 'Semua' || book.stockStatus === selectedStatus;
      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [searchQuery, selectedCategory, selectedStatus]);

  const hasActiveFilter =
    searchQuery.trim() !== '' || selectedCategory !== 'Semua' || selectedStatus !== 'Semua';

  function resetFilters() {
    setSearchQuery('');
    setSelectedCategory('Semua');
    setSelectedStatus('Semua');
  }

  return (
    <>
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-brand-50 to-white py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <Badge variant="amber" className="px-3.5 py-1.5 font-bold">
              <ShieldAlert className="h-3.5 w-3.5" />
              Toko Buku Cetak Fisik · Non E-Book
            </Badge>
            <h1 className="mt-4 font-serif text-3xl font-bold leading-tight text-brand-900 sm:text-4xl">
              Katalog Toko Buku Fisik CV Tali Tera
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary">
              Pilih buku cetak tersedia di kantor kami. Pemesanan dilakukan mudah melalui{' '}
              <strong className="font-semibold text-ink-primary">WhatsApp</strong> dengan opsi{' '}
              <strong className="font-semibold text-ink-primary">Ambil di Kantor</strong>{' '}
              (konfirmasi & bayar tunai/transfer) atau{' '}
              <strong className="font-semibold text-ink-primary">Kirim via Ekspedisi</strong>{' '}
              (konfirmasi ongkir manual).
            </p>
          </div>

          <NoticeBanner
            variant="amber"
            className="mt-8"
            title={siteConfig.policies.storePrintOnlyBanner}
            description="Tidak tersedia fitur unduh file digital atau payment gateway otomatis. Klik buku untuk melihat spesifikasi fisik lengkap (ISBN, ukuran, halaman, cover, berat, stok kantor) dan membuat pesan order WhatsApp otomatis."
          />
        </div>
      </section>

      {/* Filter & Catalog Grid */}
      <section className="bg-surface-soft py-12 sm:py-16">
        <div className="container-page">
          {/* Search & filter controls */}
          <div className="card-surface p-4 sm:p-5">
            <div className="grid gap-3 md:grid-cols-12">
              <div className="md:col-span-6">
                <label htmlFor={searchId} className="input-label">
                  Cari Judul, Penulis, atau ISBN
                </label>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    id={searchId}
                    type="search"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder="Contoh: Metodologi, Nurlaila, 978-623..."
                    className="input-field pl-10"
                  />
                </div>
              </div>

              <div className="md:col-span-3">
                <label htmlFor={categoryId} className="input-label">
                  Kategori Buku
                </label>
                <select
                  id={categoryId}
                  value={selectedCategory}
                  onChange={(event) =>
                    setSelectedCategory(event.target.value as 'Semua' | BookCategory)
                  }
                  className="input-field"
                >
                  <option value="Semua">Semua Kategori</option>
                  {bookCategories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3">
                <label htmlFor={statusId} className="input-label">
                  Status Stok
                </label>
                <select
                  id={statusId}
                  value={selectedStatus}
                  onChange={(event) =>
                    setSelectedStatus(event.target.value as 'Semua' | BookStockStatus)
                  }
                  className="input-field"
                >
                  <option value="Semua">Semua Status</option>
                  {bookStockStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {(['Semua', ...bookStockStatuses] as const).map((status) => {
                  const active = selectedStatus === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      onClick={() => setSelectedStatus(status)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-brand-600 text-white'
                          : 'bg-slate-100 text-ink-secondary hover:bg-brand-50 hover:text-brand-800'
                      }`}
                    >
                      {status}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-xs text-ink-secondary">
                <span>
                  Menampilkan <strong className="text-ink-primary">{filteredBooks.length}</strong>{' '}
                  dari {books.length} buku cetak
                </span>
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 font-semibold text-brand-700 hover:text-brand-900"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Results grid */}
          {filteredBooks.length > 0 ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} onSelect={setSelectedBook} />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white px-6 py-14 text-center">
              <BookOpenCheck className="mx-auto h-10 w-10 text-slate-300" />
              <h2 className="mt-3 font-serif text-xl font-bold text-brand-900">
                Buku yang Anda cari belum ditemukan
              </h2>
              <p className="mt-1.5 text-sm text-ink-secondary">
                Coba ubah kata kunci pencarian atau pilih filter kategori dan status stok lainnya.
              </p>
              <button type="button" onClick={resetFilters} className="btn-outline mt-5">
                Tampilkan Semua Buku
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Office Pickup Info & Map Placeholder */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-page">
          <SectionHeader
            eyebrow="Pengambilan Langsung"
            title="Alamat Kantor & Jam Operasional Pengambilan Buku"
            description="Konfirmasikan pesanan terlebih dahulu melalui WhatsApp agar tim kami menyiapkan eksemplar buku sebelum Anda datang."
            className="mb-8"
          />
          <OfficeMapPlaceholder compact />
        </div>
      </section>

      <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </>
  );
}
