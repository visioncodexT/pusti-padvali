import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, PlayCircle } from 'lucide-react';
import { siteConfig, buildWhatsappUrl } from '../data/siteConfig';
import BrandLogo from './BrandLogo';

const navLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'Heritage', to: '/#heritage' },
  { label: 'Haveli Sangeet', to: '/#haveli-sangeet' },
  { label: 'Videos', to: '/#videos' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, hash]);

  const isLinkActive = (to) => {
    const targetHash = to.replace('/', '');
    if (pathname === '/') {
      return hash === targetHash || (!hash && targetHash === '#home');
    }
    return pathname === to.replace('/#', '/');
  };

  const whatsappHref = buildWhatsappUrl();

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${scrolled
        ? 'bg-parchment/90 backdrop-blur-md border-b border-gold/25 shadow-sm'
        : 'bg-parchment/80 backdrop-blur-sm border-b border-gold/15'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3">
        <Link
          to="/"
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-md"
          aria-label={`${siteConfig.websiteName} — Home`}
        >
          <BrandLogo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary">
          {navLinks.map((item) => {
            const active = isLinkActive(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`px-3 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${active
                  ? 'text-maroon bg-sandalwood border border-gold/30'
                  : 'text-charcoal/85 hover:text-maroon hover:bg-sandalwood/60'
                  }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-whatsapp text-white text-sm font-medium hover:opacity-95 transition-opacity whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Book Program</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-gold/30 bg-sandalwood/60 text-maroon hover:bg-sandalwood transition-colors"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-gold/25 bg-parchment/95 backdrop-blur-md">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1" aria-label="Mobile">
            {navLinks.map((item) => {
              const active = isLinkActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`min-h-[48px] px-4 rounded-xl flex items-center text-base font-medium transition-colors ${active
                    ? 'bg-sandalwood text-maroon border border-gold/30'
                    : 'text-charcoal hover:bg-sandalwood/60 hover:text-maroon'
                    }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-gold/20 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={siteConfig.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 rounded-xl border border-gold/40 bg-sandalwood/70 text-maroon font-medium text-sm inline-flex items-center justify-center gap-2 hover:bg-sandalwood transition-colors"
              >
                <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>YouTube Channel</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] px-4 rounded-xl bg-whatsapp text-white font-medium text-sm inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;
