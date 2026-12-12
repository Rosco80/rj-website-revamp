import React, { useEffect, lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import NotFound from './pages/NotFound';
import { Analytics } from '@vercel/analytics/react';
import posthog from './lib/posthog';

// Lazy-load non-critical routes to reduce initial bundle size
const Vitrex = lazy(() => import('./pages/Vitrex'));
const Products = lazy(() => import('./pages/Products'));
const Species = lazy(() => import('./pages/Species'));
const ExportRegion = lazy(() => import('./pages/ExportRegion'));
const Agarwood = lazy(() => import('./pages/Agarwood'));
const WoodComparison = lazy(() => import('./pages/WoodComparison'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const About = lazy(() => import('./pages/About'));
const StudioPage = lazy(() => import('./pages/StudioPage'));
const Quote = lazy(() => import('./pages/Quote'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Compliance = lazy(() => import('./pages/Compliance'));
const Resources = lazy(() => import('./pages/Resources'));
const Contact = lazy(() => import('./pages/Contact'));

// Scroll to top and track pageview on route change
const ScrollToTop = () => {
  const { pathname, search } = useLocation();
  useEffect(() => {
    if (!pathname.startsWith('/studio')) {
      window.scrollTo(0, 0);
    }
    posthog.capture('$pageview');
  }, [pathname, search]);
  return null;
};

function AppContent() {
  const location = useLocation();
  const isStudio = location.pathname.startsWith('/studio');

  return (
    <div className="min-h-screen flex flex-col w-full relative">
      {!isStudio && <Navbar />}
      <main className="flex-grow w-full">
        <Suspense fallback={<div className="min-h-screen bg-brand-cream" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vitrex" element={<Vitrex />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<Species />} />
            <Route path="/export/:region" element={<ExportRegion />} />
            <Route path="/agarwood" element={<Agarwood />} />
            <Route path="/wood-comparison" element={<WoodComparison />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/about" element={<About />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/compliance" element={<Compliance />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/studio/*" element={<StudioPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!isStudio && <Footer />}
      {!isStudio && <BackToTop />}
    </div>
  );
}

// The router is supplied by the caller: BrowserRouter in main.jsx, StaticRouter in
// entry-server.jsx (build-time prerender).
function App() {
  return (
    <>
      <ScrollToTop />
      <AppContent />
      <Analytics />
    </>
  );
}

export default App;
