import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, PlayCircle, ArrowUp } from 'lucide-react';
import { siteConfig, buildWhatsappUrl } from '../data/siteConfig';
import BrandLogo from './BrandLogo';

const quickLinks = [
  { label: 'Home', to: '/#home' },
  { label: 'Heritage', to: '/#heritage' },
  { label: 'Haveli Sangeet', to: '/#haveli-sangeet' },
  { label: 'Videos', to: '/#videos' },
  { label: 'Gallery', to: '/#gallery' },
  { label: 'About', to: '/#about' },
  { label: 'Contact', to: '/#contact' },
];

export function Footer() {
  return (
    <footer className="bg-maroon text-parchment border-t border-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Brand */}
          <div className="lg:col-span-1 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-parchment/80 leading-relaxed">
              {siteConfig.tagline}
            </p>
            <p className="text-xs text-gold/90 tracking-wide">
              {siteConfig.designation} • {siteConfig.achievement}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="font-serif text-base font-semibold text-gold mb-4">
              Quick Navigation
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {quickLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-parchment/85 hover:text-gold transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-serif text-base font-semibold text-gold mb-4">
              Heritage & Base
            </h3>
            <div className="space-y-3 text-sm text-parchment/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <span className="block text-parchment font-medium">Heritage Origin</span>
                  {siteConfig.heritageLocation}
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <span className="block text-parchment font-medium">Current Base</span>
                  {siteConfig.currentLocation}
                </span>
              </p>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-serif text-base font-semibold text-gold mb-4">
              Connect & Enquiries
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={buildWhatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-parchment/90 hover:text-gold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                <span>WhatsApp: {siteConfig.whatsappNumber}</span>
              </a>
              <a
                href={siteConfig.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 text-parchment/90 hover:text-gold transition-colors"
              >
                <PlayCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{siteConfig.youtubeChannelName}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-gold/25 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-parchment/75">
          <p>
            © 2026 {siteConfig.websiteName} ({siteConfig.domain}). All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p>Kankroli, Rajasthan • Phoenix, Arizona</p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 text-gold hover:text-parchment transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1.5 py-0.5"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
