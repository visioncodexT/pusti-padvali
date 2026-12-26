import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PlayCircle, CalendarCheck, Music } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const ABOUT_HIGHLIGHTS = [
  {
    stat: '8th Gen',
    label: 'Family Musical Heritage',
  },
  {
    stat: 'B-Grade',
    label: 'Akashvani (All India Radio)',
  },
  {
    stat: 'India & USA',
    label: 'Kankroli Roots, Phoenix Based',
  },
  {
    stat: 'YouTube',
    label: 'Global Devotional Reach',
  },
];

export function AboutPage() {
  const [imgSrc, setImgSrc] = useState(siteConfig.aboutImage);
  const [imgFailed, setImgFailed] = useState(false);

  const handleImageError = () => {
    if (imgSrc !== siteConfig.heroImage) {
      setImgSrc(siteConfig.heroImage);
    } else {
      setImgFailed(true);
    }
  };

  return (
    <div className="w-full">
      {/* Page Header / Banner */}
      <section className="bg-sandalwood/70 border-b border-gold/25 py-14 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs sm:text-sm uppercase tracking-[0.22em] text-gold font-semibold">
            OUR SACRED LINEAGE
          </p>
          <h1 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-maroon leading-tight">
            About {siteConfig.artistName}
          </h1>
          <div className="w-16 h-[1px] bg-gold/60 mx-auto my-3" aria-hidden="true" />
          <p className="mt-3 text-base sm:text-lg text-charcoal/85 max-w-2xl mx-auto leading-relaxed">
            {siteConfig.title} &bull; {siteConfig.credentials}
          </p>
        </div>
      </section>

      {/* Story & Visual Section */}
      <section className="bg-parchment py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Refined Arch / Rounded Photo Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-sm rounded-t-[10rem] rounded-b-2xl border-2 border-gold/45 bg-sandalwood/60 p-3 shadow-sm">
                <div className="overflow-hidden rounded-t-[9.25rem] rounded-b-xl aspect-[4/5] bg-sandalwood flex items-center justify-center">
                  {!imgFailed ? (
                    <img
                      src={imgSrc}
                      alt={`${siteConfig.artistName} — ${siteConfig.title}`}
                      onError={handleImageError}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-6 text-maroon/80">
                      <Music className="w-10 h-10 text-gold mb-3" aria-hidden="true" />
                      <p className="font-serif text-xl font-semibold text-maroon">
                        {siteConfig.artistName}
                      </p>
                      <p className="text-xs uppercase tracking-[0.16em] text-gold mt-1">
                        {siteConfig.heritageLocation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right: Authentic Narrative */}
            <div className="lg:col-span-7 space-y-5 text-charcoal/90 text-base sm:text-[17px] leading-relaxed">
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-maroon">
                Eight Generations of Devotional Haveli Sangeet
              </h2>
              <p>
                Born into an unbroken musical lineage in{' '}
                <strong className="font-semibold text-maroon">
                  Kankroli, Rajasthan
                </strong>
                , {siteConfig.artistName} carries forward the sacred Pushtimargiya
                Haveli Sangeet tradition passed down through{' '}
                <strong className="font-semibold text-maroon">
                  8 generations
                </strong>{' '}
                of dedicated kirtankars. Rooted in the classical dhrupad-dhamar ang
                and Ashtachhap padavali, his singing reflects the timeless seva
                bhava of temple-courtyard worship.
              </p>
              <p>
                His artistry and mastery of classical ragas and traditional taals
                earned him recognition as a{' '}
                <strong className="font-semibold text-maroon">
                  B-Grade Artist – Akashvani (All India Radio)
                </strong>
                , bringing the devotional repertoire of Kankroli to listeners
                across India.
              </p>
              <p>
                Now based in{' '}
                <strong className="font-semibold text-maroon">
                  Phoenix, Arizona, USA
                </strong>
                , {siteConfig.artistName} continues his mission of sharing
                authentic Kirtan and Haveli Sangeet with temples, devotees, and
                cultural stages worldwide—bridging sacred Indian heritage with
                communities across North America and India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip */}
      <section className="bg-sandalwood/80 border-y border-gold/25 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div
                key={item.stat}
                className="border border-gold/30 bg-parchment rounded-xl p-6 text-center"
              >
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-maroon">
                  {item.stat}
                </p>
                <div className="w-8 h-[1px] bg-gold/60 mx-auto my-2.5" aria-hidden="true" />
                <p className="text-sm text-charcoal/85 font-medium">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-parchment py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-maroon">
            Experience the Sacred Tradition
          </h2>
          <p className="mt-3 text-base text-charcoal/80 max-w-xl mx-auto leading-relaxed">
            Listen to recorded padavali and kirtan renditions on YouTube, or
            reach out to invite {siteConfig.artistName} for your upcoming temple
            utsav or devotional gathering.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={siteConfig.social.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-xl bg-saffron text-white font-medium text-sm sm:text-base hover:opacity-95 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <PlayCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Listen on YouTube</span>
            </a>
            <Link
              to="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[48px] rounded-xl border border-maroon/30 bg-sandalwood/70 text-maroon font-medium text-sm sm:text-base hover:bg-sandalwood transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <CalendarCheck className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>Book a Program</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
