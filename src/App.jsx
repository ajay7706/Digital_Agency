import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceCategoryPage } from './pages/ServiceCategoryPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { WorkPage } from './pages/WorkPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { InsightsPage } from './pages/InsightsPage';
import { ArticlePage } from './pages/ArticlePage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';

// Code-split heavier secondary routes (CaseStudyPage bundles Recharts)
const CaseStudyPage = lazy(() =>
  import('./pages/CaseStudyPage').then((mod) => ({ default: mod.CaseStudyPage }))
);
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((mod) => ({ default: mod.PortfolioPage }))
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

            {/* Services Overview, 6 Categories & Priority Service Detail Pages */}
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/services/:categorySlug" element={<ServiceCategoryPage />} />
            <Route
              path="/services/:categorySlug/:serviceSlug"
              element={<ServiceDetailPage />}
            />

            {/* Work & Case Studies */}
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<CaseStudyPage />} />

            {/* Photography & Video Portfolio */}
            <Route path="/portfolio" element={<PortfolioPage />} />

            {/* About & Team */}
            <Route path="/about" element={<AboutPage />} />

            {/* Contact & Booking */}
            <Route path="/contact" element={<ContactPage />} />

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
