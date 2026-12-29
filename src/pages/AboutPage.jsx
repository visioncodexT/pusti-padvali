import { Link } from 'react-router-dom';
import { Award, MapPin, Music, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function AboutPage() {
  return (
    <div className="bg-parchment">
      {/* Page Header */}
      <section className="bg-sandalwood/70 border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs uppercase tracking-widest text-saffron font-semibold">
              Artist Biography
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon">
              About {siteConfig.artistName}
            </h1>
            <p className="text-base sm:text-lg text-charcoal/85 leading-relaxed">
              {siteConfig.designation} • {siteConfig.achievement}
            </p>
          </div>
        </div>
      </section>

      {/* Main Bio & Portrait */}
      <section className="border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] max-w-md mx-auto rounded-2xl overflow-hidden border-2 border-gold/40 bg-sandalwood">
                <img
                  src={siteConfig.aboutImage}
                  alt={`${siteConfig.artistName} performing Haveli Sangeet`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 text-charcoal/85 text-sm sm:text-base leading-relaxed">
              <div className="space-y-3">
                <h2 className="font-serif text-2xl font-semibold text-maroon">
                  A Living Voice of Kankroli’s Eight-Generation Parampara
                </h2>
                <p>
                  Malhar Gandharva is an eighth-generation exponent of Haveli Sangeet, the
                  sacred temple-courtyard musical tradition of the Pushtimarg Sampradaya. Born
                  into a revered family of kirtankars in Kankroli, Rajasthan, his musical
                  upbringing was shaped by daily seva, Ashtachhap padavali, and the disciplined
                  raag-taal grammar passed down through generations.
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-serif text-2xl font-semibold text-maroon">
                  Family Musical Background
                </h2>
                <p>
                  Malhar Gandharva received his foundational guidance within his family lineage,
                  honoring the legacy of his grandfather{' '}
                  <strong className="text-maroon">Dwarkadash Gandharva</strong>, his father{' '}
                  <strong className="text-maroon">Sharad Gandharva</strong>, and his uncle{' '}
                  <strong className="text-maroon">Bhagwatiprasad Gandharva</strong> in
                  Kankroli, Rajasthan. Their devotion to authentic Pushtimargiya kirtan
                  continues to guide his vocal rendering and stage presence.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="rounded-2xl bg-sandalwood/70 border border-gold/25 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-maroon font-serif font-semibold">
                    <Award className="w-4 h-4 text-saffron shrink-0" aria-hidden="true" />
                    <span>Akashvani Recognition</span>
                  </div>
                  <p className="text-sm text-charcoal/80">
                    Recognized as a <strong className="text-maroon">B-Grade Artist</strong>{' '}
                    by Akashvani (All India Radio), bringing traditional Haveli Sangeet to
                    national broadcast audiences.
                  </p>
                </div>

                <div className="rounded-2xl bg-sandalwood/70 border border-gold/25 p-5 space-y-2">
                  <div className="flex items-center gap-2 text-maroon font-serif font-semibold">
                    <MapPin className="w-4 h-4 text-saffron shrink-0" aria-hidden="true" />
                    <span>Kankroli to Phoenix, Arizona</span>
                  </div>
                  <p className="text-sm text-charcoal/80">
                    Currently based in <strong className="text-maroon">Phoenix, Arizona, USA</strong>,
                    presenting Haveli Sangeet baithaks, Bhajan evenings, and temple kirtan
                    programs across the United States and India.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  to="/heritage"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-saffron text-white text-sm font-medium hover:opacity-95 transition-opacity"
                >
                  <span>Explore Family Heritage</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/videos"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gold/45 bg-sandalwood/70 text-maroon text-sm font-medium hover:bg-sandalwood transition-colors"
                >
                  <Music className="w-4 h-4" aria-hidden="true" />
                  <span>Watch Performances</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
