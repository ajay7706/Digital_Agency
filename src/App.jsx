import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceCategoryPage } from './pages/ServiceCategoryPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { IndustryDetailPage } from './pages/IndustryDetailPage';
import { ProcessPage } from './pages/ProcessPage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { BookCallPage } from './pages/BookCallPage';
import { InsightsPage } from './pages/InsightsPage';
import { ArticlePage } from './pages/ArticlePage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Lazy-load CaseStudyPage (bundles Recharts) for fast initial page weight
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((mod) => ({ default: mod.CaseStudyPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center bg-white px-6 py-20">
      <p className="text-sm font-medium text-muted">Loading page…</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />

            {/* Services Overview, 5 Categories (A–E) & Individual Service Detail Pages */}
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:categorySlug" element={<ServiceCategoryPage />} />
            <Route
              path="/services/:categorySlug/:serviceSlug"
              element={<ServiceDetailPage />}
            />

            {/* Industries (9 core sectors) */}
            <Route path="/industries" element={<IndustriesPage />} />
            <Route path="/industries/:industrySlug" element={<IndustryDetailPage />} />

            {/* Dedicated 7-Stage Process Page */}
            <Route path="/process" element={<ProcessPage />} />

            {/* Our Work & Case Studies (alias old /portfolio cleanly to /work) */}
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />
            <Route path="/portfolio" element={<Navigate to="/work" replace />} />

            {/* Booking & Contact */}
            <Route path="/book-a-call" element={<BookCallPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* About Us */}
            <Route path="/about" element={<AboutPage />} />

            {/* Insights / Blog */}
            <Route path="/insights" element={<InsightsPage />} />
            <Route path="/insights/:slug" element={<ArticlePage />} />

            {/* Legal Pages */}
            <Route path="/privacy" element={<LegalPage pageKey="privacy" />} />
            <Route path="/cookies" element={<LegalPage pageKey="cookies" />} />
            <Route path="/terms" element={<LegalPage pageKey="terms" />} />

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
