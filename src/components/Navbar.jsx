import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Menu, X, MessageCircle, Play } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

const navLinks = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'heritage', label: 'Heritage', to: '/#heritage', sectionId: 'heritage' },
  { id: 'performances', label: 'Performances', to: '/#performances', sectionId: 'performances' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname === '/about') {
      setActiveSection('about');
      return;
    }
    if (location.pathname === '/contact') {
      setActiveSection('contact');
      return;
    }

    setActiveSection('home');
    const sectionIds = ['home', 'heritage', 'performances'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleLinkClick = (link) => {
    setActiveSection(link.id);
    setMenuOpen(false);
    if (link.sectionId) {
      if (location.pathname === '/') {
        const target = document.getElementById(link.sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        navigate(link.to);
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-parchment/95 backdrop-blur-md shadow-sm border-b border-gold/40'
          : 'bg-parchment/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div
        className={`max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 transition-all duration-300 ${
          scrolled ? 'h-16' : 'h-20'
        }`}
      >
        {/* Left: Elevated Brand Logo Block */}
        <Link
          to="/"
          onClick={() => handleLinkClick(navLinks[0])}
          className="min-w-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
        >
          <BrandLogo />
        </Link>

        {/* Center: Interactive Desktop Nav Links (Floating Pill Container) */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 bg-sandalwood/70 border border-gold/25 rounded-full px-1.5 py-1"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <Link
                key={link.id}
                to={link.to}
                onClick={(e) => {
                  if (link.sectionId && location.pathname === '/') {
                    e.preventDefault();
                  }
                  handleLinkClick(link);
                }}
                className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  isActive
                    ? 'text-maroon'
                    : 'text-charcoal/80 hover:text-maroon'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-parchment border border-gold/40 shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {link.label}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="w-1 h-1 rounded-full bg-gold/0 group-hover:bg-gold/70 transition-colors"
                    />
                  )}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Upgraded Action Button + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.a
            href={siteConfig.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="rounded-full bg-whatsapp text-white px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium shadow-sm hover:shadow-md hover:bg-[#18633d] transition-all duration-200 flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-emerald-200 shrink-0"
            />
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Book Program</span>
            <span className="sm:hidden">Book</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-maroon hover:bg-sandalwood/80 border border-transparent hover:border-gold/30 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <AnimatePresence mode="wait" initial={false}>
              {menuOpen ? (
                <motion.span
                  key="close"
                  initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </motion.span>
              ) : (
                <motion.span
                  key="menu"
                  initial={{ opacity: 0, rotate: 90, scale: 0.8 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.8 }}
                  transition={{ duration: 0.16 }}
                  className="flex items-center justify-center"
                >
                  <Menu className="w-5 h-5" aria-hidden="true" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Razor-thin Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-maroon via-saffron to-gold"
      />

      {/* Mobile Slide-Down Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-parchment/98 backdrop-blur-lg border-b border-gold/30 shadow-lg"
          >
            <nav aria-label="Mobile" className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link, index) => {
                const isActive = activeSection === link.id;
                return (
                  <motion.div
                    key={link.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.2 }}
                  >
                    <Link
                      to={link.to}
                      onClick={(e) => {
                        if (link.sectionId && location.pathname === '/') {
                          e.preventDefault();
                        }
                        handleLinkClick(link);
                      }}
                      className={`min-h-[48px] px-3.5 flex items-center justify-between rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-sandalwood/90 text-maroon border border-gold/35'
                          : 'text-charcoal hover:bg-sandalwood/60 hover:text-maroon'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-saffron"
                        />
                      )}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="mt-3 pt-3 border-t border-gold/25 grid grid-cols-2 gap-2.5">
                <a
                  href={siteConfig.social.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-full bg-saffron text-white text-sm font-medium shadow-sm hover:opacity-90 transition-opacity"
                >
                  <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>YouTube</span>
                </a>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-full bg-whatsapp text-white text-sm font-medium shadow-sm hover:bg-[#18633d] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
