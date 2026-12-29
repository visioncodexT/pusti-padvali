import { useState } from 'react';
import { Play, PlayCircle, ExternalLink } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function VideosPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [playingIds, setPlayingIds] = useState({});

  const filteredVideos =
    activeCategory === 'All'
      ? siteConfig.featuredVideos
      : siteConfig.featuredVideos.filter((v) => v.category === activeCategory);

  const handlePlay = (id) => {
    setPlayingIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="bg-parchment">
      {/* Channel Header Bar */}
      <section className="bg-sandalwood/70 border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-widest text-saffron font-semibold">
                Official YouTube Channel
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-maroon">
                {siteConfig.youtubeChannelName}
              </h1>
              <p className="text-sm sm:text-base text-charcoal/80">
                Haveli Sangeet, Bhajan, Kirtan, Raag Performances, and Live Programs.
              </p>
            </div>

            <a
              href={siteConfig.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-maroon text-parchment text-sm font-medium hover:opacity-95 transition-opacity shrink-0"
            >
              <PlayCircle className="w-4 h-4 text-gold" aria-hidden="true" />
              <span>Subscribe on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Filter Pills + Video Grid */}
      <section className="border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Video categories">
            {siteConfig.videoCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-saffron text-white'
                      : 'bg-sandalwood/70 text-maroon border border-gold/30 hover:bg-sandalwood'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* 6-Video Lite Click-to-Play Grid */}
          {filteredVideos.length === 0 ? (
            <div className="rounded-2xl bg-sandalwood/60 border border-gold/25 p-8 text-center text-charcoal/80">
              No videos found in this category yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVideos.map((video) => {
                const isPlaying = Boolean(playingIds[video.id]);
                return (
                  <article
                    key={video.id}
                    className="rounded-2xl bg-sandalwood/50 border border-gold/25 overflow-hidden flex flex-col"
                  >
                    <div className="aspect-video bg-maroon/10 relative">
                      {isPlaying ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
                          title={video.title}
                          className="w-full h-full"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => handlePlay(video.id)}
                          className="w-full h-full relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                          aria-label={`Play ${video.title}`}
                        >
                          <img
                            src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                            alt={video.title}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                          <span className="absolute inset-0 bg-maroon/25 group-hover:bg-maroon/35 transition-colors flex items-center justify-center">
                            <span className="w-14 h-14 rounded-full bg-saffron text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                              <Play className="w-6 h-6 ml-0.5" aria-hidden="true" />
                            </span>
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="px-2.5 py-0.5 rounded-full bg-parchment border border-gold/30 text-saffron font-medium">
                            {video.category}
                          </span>
                          <span className="text-charcoal/70">{video.raga}</span>
                        </div>
                        <h2 className="font-serif text-lg font-semibold text-maroon leading-snug">
                          {video.title}
                        </h2>
                      </div>
                      <p className="text-xs text-charcoal/70">{video.channelName}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default VideosPage;
