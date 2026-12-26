import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, MessageCircle, Radio, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-x-hidden bg-parchment pt-16 pb-16 lg:pt-20 lg:pb-24"
    >
      {/* Sunlit Ambient Orbs & Faint Radial Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 -left-24 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-maroon/5 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(92,27,30,0.035)_100%)]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Artist Portrait: FIRST on Mobile (order-1), RIGHT on Desktop (lg:order-2) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center"
          >
            <div className="relative w-full max-w-[260px] sm:max-w-[300px] lg:max-w-[380px] mx-auto">
              {/* Outer Ambient Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-full bg-gradient-to-tr from-gold/20 via-saffron/10 to-maroon/10 blur-2xl"
              />

              {/* Main Temple Arch Frame — Edge-to-Edge */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-2xl border-2 border-gold/50 bg-sandalwood shadow-[0_18px_40px_-15px_rgba(92,27,30,0.2)]">
                {!imgError ? (
                  <img
                    src={siteConfig.heroImage}
                    alt={`${siteConfig.artistName} — ${siteConfig.title}`}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top scale-[1.08]"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-center px-5 py-6 bg-parchment">
                    <p className="font-serif text-base sm:text-lg font-semibold text-maroon mb-1">
                      {siteConfig.artistName}
                    </p>
                    <p className="text-xs text-charcoal/75 leading-relaxed max-w-[200px]">
                      Add malhar-hero.jpeg to public/images/
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Text & CTAs: SECOND on Mobile (order-2), LEFT on Desktop (lg:order-1) */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="order-2 lg:order-1 lg:col-span-7 text-center lg:text-left"
          >
            {/* Understated Heritage Pills */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-4 sm:mb-5"
            >
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-sandalwood border border-gold/50 text-maroon text-xs font-medium tracking-wide">
                8th Generation Artist
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sandalwood border border-gold/50 text-maroon text-xs font-medium tracking-wide">
                <Radio className="w-3.5 h-3.5 text-gold shrink-0" aria-hidden="true" />
                <span>Akashvani B-Grade</span>
              </span>
            </motion.div>

            {/* Editorial Serif Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-maroon tracking-tight leading-[1.12]"
            >
              {siteConfig.artistName}
            </motion.h1>

            {/* Delicate Gold Hairline Accent */}
            <motion.div
              variants={itemVariants}
              aria-hidden="true"
              className="w-16 h-[2px] bg-gradient-to-r from-gold/80 via-gold to-gold/40 rounded-full mx-auto lg:mx-0 my-3.5 sm:my-4"
            />

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="font-serif text-lg sm:text-xl lg:text-2xl text-charcoal font-medium leading-snug mb-3"
            >
              Preserving the Sacred Voice of Haveli Sangeet
            </motion.p>

            {/* Compact 2-line Intro */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-charcoal/80 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-6 sm:mb-8 flex items-center justify-center lg:justify-start gap-2"
            >
              <MapPin className="w-4 h-4 text-gold shrink-0 hidden sm:inline" aria-hidden="true" />
              <span>
                Carrying an unbroken Pushtimargiya kirtan parampara from{' '}
                <span className="text-charcoal font-medium">{siteConfig.heritageLocation}</span> to{' '}
                <span className="text-charcoal font-medium">{siteConfig.currentLocation}</span>.
              </span>
            </motion.p>

            {/* CTAs with Tactile Depth */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 sm:gap-3.5"
            >
              <a
                href={siteConfig.social.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-saffron text-white font-medium text-sm sm:text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Watch on YouTube</span>
              </a>

              <a
                href={siteConfig.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-whatsapp text-white font-medium text-sm sm:text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enquire via WhatsApp</span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
