import { useState } from 'react';
import { X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxItem, setLightboxItem] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? siteConfig.galleryItems
      : siteConfig.galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="bg-parchment">
      {/* Header */}
      <section className="bg-sandalwood/70 border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-3">
          <p className="text-xs uppercase tracking-widest text-saffron font-semibold">
            Visual Archive
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon">
            Photo Gallery
          </h1>
          <p className="text-base text-charcoal/85 max-w-3xl leading-relaxed">
            Moments from live Haveli Sangeet performances, temple programs, and family
            heritage.
          </p>
        </div>
      </section>

      {/* Filter Tabs + Grid */}
      <section className="border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
            {siteConfig.galleryCategories.map((category) => {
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

          {filteredItems.length === 0 ? (
            <div className="rounded-2xl bg-sandalwood/60 border border-gold/25 p-8 text-center text-charcoal/80">
              Additional photographs for this category will be added soon.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="text-left rounded-2xl bg-sandalwood/50 border border-gold/25 overflow-hidden group focus:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-maroon/10">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <span className="text-xs font-medium text-saffron">
                      {item.category}
                    </span>
                    <h2 className="font-serif text-lg font-semibold text-maroon">
                      {item.title}
                    </h2>
                    <p className="text-xs text-charcoal/75">{item.caption}</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-parchment rounded-2xl overflow-hidden border border-gold/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-maroon text-parchment flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="max-h-[75vh] overflow-hidden bg-charcoal">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full max-h-[75vh] object-contain mx-auto"
              />
            </div>
            <div className="p-4 sm:p-5 bg-sandalwood border-t border-gold/25">
              <p className="font-serif text-lg font-semibold text-maroon">
                {lightboxItem.title}
              </p>
              <p className="text-sm text-charcoal/80">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GalleryPage;
