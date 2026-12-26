import { Link } from 'react-router-dom';
import { MessageCircle, PlayCircle, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { BrandLogo } from './BrandLogo';

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Heritage', to: '/#heritage' },
  { label: 'Performances', to: '/#performances' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  return (
    <footer className="bg-maroon text-parchment border-t-2 border-gold/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Brand */}
          <div>
            <Link
              to="/"
              className="inline-block mb-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg"
            >
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm text-parchment/85 leading-relaxed max-w-xs">
              {siteConfig.title}
            </p>
          </div>

          {/* Column 2: Quick Anchor Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.16em] text-gold font-semibold mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-parchment/85 hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Connect */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.16em] text-gold font-semibold mb-3">
              Direct Connect
            </h4>
            <ul className="space-y-2.5 text-sm text-parchment/85">
              <li>
                <a
                  href={siteConfig.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span>{siteConfig.contact.whatsappNumber}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.social.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-gold transition-colors"
                >
                  <PlayCircle className="w-4 h-4 text-gold shrink-0" aria-hidden="true" />
                  <span>YouTube Channel</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>Kankroli, Rajasthan &bull; Phoenix, Arizona</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-parchment/15 text-center sm:text-left text-xs text-parchment/75">
          &copy; 2026 {siteConfig.siteName} ({siteConfig.domain}). All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
