import { motion } from 'framer-motion';
import { Play, MessageCircle } from 'lucide-react';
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
  return (
    <section
      id="home"
      className="group relative min-h-[88vh] lg:min-h-[92vh] flex items-end justify-center overflow-hidden bg-[#1E0A0C] pt-32 pb-10 sm:pt-44 sm:pb-14 lg:pt-52 lg:pb-16"
    >
      {/* Full-Bleed Pichwai Background Image */}
      <img
        src="/images/Hero.png"
        alt="Pusti Padvali — Sacred Haveli Sangeet"
        className="absolute inset-0 w-full h-full object-cover object-top sm:object-center transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
      />

      {/* Bottom-Weighted Gradient Overlay — keeps the Lord crystal clear above */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140806]/90 via-[#140806]/40 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#140806]/85 via-[#140806]/35 to-transparent"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl mx-auto px-3 sm:px-6 flex flex-col items-center"
        >
          {/* Heritage Pills */}
        

          {/* Editorial Serif Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#FAF6EE] leading-[1.08] drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]"
          >
            {siteConfig.siteName}
          </motion.h1>

          {/* Byline */}
          <motion.p
            variants={itemVariants}
            className="font-serif text-lg sm:text-2xl text-gold font-medium mt-1.5 sm:mt-2 tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
          >
            by {siteConfig.artistName}
          </motion.p>

          {/* Delicate Gold Hairline Accent */}
          <motion.div
            variants={itemVariants}
            aria-hidden="true"
            className="w-20 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent rounded-full mx-auto my-3 sm:my-4"
          />

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="font-serif text-base sm:text-xl text-parchment font-medium leading-snug mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]"
          >
            Preserving the Sacred Voice of Haveli Sangeet
          </motion.p>

          {/* Compact Intro */}
          <motion.p
            variants={itemVariants}
            className="text-xs sm:text-sm md:text-base text-parchment/90 max-w-xl mx-auto leading-relaxed mb-5 sm:mb-7 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
          >
            Carrying an unbroken Pushtimargiya kirtan parampara from{' '}
            <span className="text-white font-medium">{siteConfig.heritageLocation}</span> to{' '}
            <span className="text-white font-medium">{siteConfig.currentLocation}</span>.
          </motion.p>

          {/* CTAs with Tactile Depth */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto"
          >
            <a
              href={siteConfig.social.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-saffron text-white font-medium text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Watch on YouTube</span>
            </a>

            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-whatsapp text-white font-medium text-sm sm:text-base shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Enquire via WhatsApp</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
