import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, PlayCircle, Music2, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

function MiniBrandEmblem({ className = 'w-7 h-7' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={`${className} shrink-0`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M7 43V22C7 12.611 14.611 5 24 5C33.389 5 41 12.611 41 22V43H7Z"
        fill="#5C1B1E"
        stroke="#B8903D"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M24 13C27.5 16.5 28 20.5 24 23.5C20 20.5 20.5 16.5 24 13Z"
        stroke="#B8903D"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="19.5" y1="27.5" x2="19.5" y2="35" stroke="#B8903D" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="24" y1="26" x2="24" y2="36" stroke="#B8903D" strokeWidth="1.75" strokeLinecap="round" />
      <line x1="28.5" y1="27.5" x2="28.5" y2="35" stroke="#B8903D" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}

export function Performances() {
  const videos = siteConfig.featuredVideos;
  const [activeVideoId, setActiveVideoId] = useState(null);

  const handlePlay = (id) => {
    setActiveVideoId(id);
  };

  return (
    <section
      id="performances"
      className="bg-parchment py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-14"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-saffron font-semibold mb-2.5">
            Devotional Recordings
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon tracking-tight">
            Sacred Renditions &amp; YouTube
          </h2>
          <div
            className="w-16 h-[1px] bg-gold/60 mx-auto my-3"
            aria-hidden="true"
          />
          <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
            Experience authentic Pushtimargiya Haveli Sangeet, Ashtachhap
            padavali, and seasonal raga seva from {siteConfig.artistName}’s
            official channel.
          </p>
        </motion.div>

        {/* Channel Header Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex justify-center mb-10 sm:mb-12"
        >
          <div className="bg-sandalwood/70 border border-gold/30 rounded-2xl sm:rounded-full px-4 py-2.5 sm:py-2 inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-3 max-w-full">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-parchment border border-gold/40 shrink-0">
                <MiniBrandEmblem className="w-5 h-5" />
              </span>
              <span className="text-xs sm:text-sm font-medium text-maroon truncate">
                {siteConfig.social.youtubeChannelName}
              </span>
            </div>
            <a
              href={siteConfig.social.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-saffron text-white text-xs font-semibold tracking-wide hover:opacity-90 transition-opacity shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Subscribe</span>
            </a>
          </div>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {videos.map((video, idx) => {
            const isPlaying = activeVideoId === video.id;

            return (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: 'easeOut',
                }}
                className="group rounded-xl bg-sandalwood/50 border border-gold/30 overflow-hidden hover:border-gold/70 transition-colors"
              >
                {/* Aspect-video Thumbnail / Lite YouTube Embed */}
                <div className="aspect-video w-full overflow-hidden rounded-t-xl bg-charcoal relative">
                  {isPlaying ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => handlePlay(video.id)}
                      aria-label={`Play ${video.title}`}
                      className="relative w-full h-full flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron cursor-pointer"
                    >
                      <img
                        src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                        alt={video.title}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-charcoal/25 group-hover:bg-charcoal/15 transition-colors"
                      />
                      <span className="relative z-10 inline-flex items-center justify-center w-14 h-14 rounded-full bg-maroon/90 text-gold border-2 border-gold/70 shadow-lg group-hover:scale-110 group-hover:bg-maroon transition-all duration-200">
                        <Play className="w-6 h-6 fill-current ml-0.5" aria-hidden="true" />
                      </span>
                      {video.raga && (
                        <span className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-charcoal/80 text-parchment/95 border border-gold/30">
                          <Music2 className="w-3 h-3 text-gold" aria-hidden="true" />
                          {video.raga}
                        </span>
                      )}
                    </button>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-4 sm:p-5 border-t border-gold/20">
                  <div className="flex items-start gap-3">
                    <span
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-parchment border border-gold/40 shrink-0 mt-0.5"
                      title={video.channelName || siteConfig.social.youtubeChannelName}
                    >
                      <MiniBrandEmblem className="w-5 h-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="inline-block text-[11px] uppercase tracking-[0.14em] font-semibold text-saffron truncate">
                          {video.tag || video.category}
                        </span>
                        <a
                          href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Watch ${video.title} on YouTube`}
                          title="Watch on YouTube"
                          className="inline-flex items-center gap-1 text-[11px] font-medium text-charcoal/65 hover:text-saffron transition-colors shrink-0"
                        >
                          <span className="hidden sm:inline">YouTube</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                      <h3 className="font-serif text-base sm:text-lg font-semibold text-maroon leading-snug line-clamp-2">
                        {video.title}
                      </h3>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Channel CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-10 sm:mt-12 text-center"
        >
          <a
            href={siteConfig.social.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto px-7 py-3.5 min-h-[48px] rounded-lg bg-saffron text-white font-medium text-sm sm:text-base hover:opacity-95 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <PlayCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>Visit Official YouTube Channel</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

export default Performances;
