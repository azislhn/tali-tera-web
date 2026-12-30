import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ScrollToTop } from './components/ScrollToTop';
import { AboutPage } from './pages/AboutPage';
import { BookstorePage } from './pages/BookstorePage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { JournalsPage } from './pages/JournalsPage';
import { PublishingPage } from './pages/PublishingPage';
import { TrainingPage } from './pages/TrainingPage';

function NotFoundPage() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-16 text-center">
      <p className="font-serif text-5xl font-bold text-brand-600">404</p>
      <h1 className="mt-3 font-serif text-2xl font-bold text-brand-900 sm:text-3xl">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-2 max-w-md text-sm text-ink-secondary">
        Alamat yang Anda tuju tidak tersedia atau telah berpindah. Silakan kembali ke beranda CV
        Tali Tera.
      </p>
      <Link to="/" className="btn-primary mt-6">
        Kembali ke Beranda
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/jurnal" element={<JournalsPage />} />
          <Route path="/penerbitan" element={<PublishingPage />} />
          <Route path="/toko" element={<BookstorePage />} />
          <Route path="/pelatihan" element={<TrainingPage />} />
          <Route path="/tentang" element={<AboutPage />} />
          <Route path="/kontak" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
