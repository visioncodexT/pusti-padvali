import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from './data/siteConfig';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import HeritageTimeline from './sections/HeritageTimeline';
import Performances from './sections/Performances';
import BookingSection from './sections/BookingSection';
import Footer from './components/Footer';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}

function HomePage() {
  return (
    <>
      <Hero />
      <HeritageTimeline />
      <Performances />
      <BookingSection />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-parchment text-charcoal font-sans flex flex-col overflow-x-hidden">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />

        {/* Floating WhatsApp Button */}
        <a
          href={siteConfig.contact.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire via WhatsApp"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center justify-center w-11 h-11 rounded-full bg-whatsapp text-white shadow-md hover:opacity-95 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </BrowserRouter>
  );
}

export default App;
