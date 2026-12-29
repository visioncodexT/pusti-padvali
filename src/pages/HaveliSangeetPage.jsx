import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Music,
  Sparkles,
  ShieldCheck,
  ArrowRight,
  Clock,
  Drum,
  ChevronDown,
} from 'lucide-react';

const sections = [
  {
    id: 'what-is',
    tag: 'Sacred Seva',
    icon: Sparkles,
    title: 'What is Haveli Sangeet?',
    summary:
      'Devotional temple music offered directly to Shri Krishna as loving service (seva) inside Pushtimarg Havelis.',
    body: 'Haveli Sangeet is the traditional devotional music of the Pushtimarg Sampradaya, performed as seva (loving service) in temples known as Havelis. Unlike concert-oriented classical music, Haveli Sangeet is offered directly to Shri Krishna with deep bhava, poetic purity, and classical discipline.',
  },
  {
    id: 'history',
    tag: '16th Century Roots',
    icon: BookOpen,
    title: 'History & Pushtimarg Connection',
    summary:
      'Born from Shri Vallabhacharya’s teachings and enriched by the eight Ashtachhap poet-saints.',
    body: 'Rooted in the teachings of Shri Vallabhacharya Mahaprabhuji and his son Shri Vitthalnathji (Gusainji), Haveli Sangeet flourished in the 16th century. The eight poet-saints known as the Ashtachhap — including Surdas, Parmananddas, Kumbhandas, and Nanddas — composed thousands of padas (verses) sung during daily darshans.',
  },
  {
    id: 'compositions',
    tag: 'Padavali & Utsav',
    icon: Music,
    title: 'Devotional Compositions',
    summary:
      'Ashtachhap Padavali, Bhajans, Kirtans, and seasonal utsavs like Hori-Rasiya and Hindola.',
    body: 'The repertoire spans Ashtachhap Padavali, Bhajans, Kirtans, and seasonal utsav compositions such as Hori-Rasiya, Hindola, and Sharad Purnima. Each pada reflects the mood of the specific darshan — from Mangala and Shringar to Rajbhog, Sandhya, and Shayan.',
  },
  {
    id: 'raag',
    tag: 'Dhrupad & Dhamar',
    icon: Clock,
    title: 'Raag & Musical Heritage',
    summary:
      'Aligned with Hindustani Dhrupad and Dhamar, matching ragas to the time of day and season.',
    body: 'Haveli Sangeet is closely aligned with the Dhrupad and Dhamar traditions of Hindustani classical music. Ragas are selected according to the time of day (Ashtayam Seva) and the season, preserving ancient melodic forms and authentic taal cycles.',
  },
  {
    id: 'instruments',
    tag: 'Sacred Soundscape',
    icon: Drum,
    title: 'Traditional Instruments',
    summary:
      'Pakhawaj, Tanpura, Harmonium, and Jhanjh-Manjira create a serene temple atmosphere.',
    body: 'Authentic Haveli Sangeet is accompanied by the Pakhawaj (providing deep rhythmic gravity), Tanpura (sustaining the sacred drone), Harmonium, and Jhanjh-Manjira, creating an atmosphere of serene temple devotion.',
  },
  {
    id: 'preservation',
    tag: 'Living Heritage',
    icon: ShieldCheck,
    title: 'Importance of Preservation',
    summary:
      'Keeping rare ragas and Braj Bhasha poetry alive from Kankroli to global communities.',
    body: 'Preserving Haveli Sangeet ensures that centuries-old oral traditions, rare ragas, and Braj Bhasha poetry remain alive for future generations — both within India’s sacred temple towns like Kankroli and among global communities in the United States.',
  },
];

const ashtayamDarshans = [
  {
    name: 'Mangala',
    time: 'Early Morning',
    raag: 'Raag Bhairav / Lalit',
    mood: 'Gentle awakening of Shri Krishna with tender, serene morning melodies.',
  },
  {
    name: 'Shringar',
    time: 'Morning',
    raag: 'Raag Bilawal / Ramkali',
    mood: 'Celebrating the divine adornment with joyful, uplifting padas.',
  },
  {
    name: 'Rajbhog',
    time: 'Midday',
    raag: 'Raag Sarang / Todi',
    mood: 'Grand midday offering accompanied by majestic Dhrupad compositions.',
  },
  {
    name: 'Sandhya',
    time: 'Evening',
    raag: 'Raag Yaman / Purvi',
    mood: 'Warm twilight devotion welcoming the Lord home at dusk.',
  },
  {
    name: 'Shayan',
    time: 'Night',
    raag: 'Raag Bihag / Darbari',
    mood: 'Peaceful, soothing lullabies (Poda) as the temple rests for the night.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

export function HaveliSangeetPage() {
  const [activeDarshan, setActiveDarshan] = useState(0);
  const [expandedCard, setExpandedCard] = useState(null);

  const toggleCard = (id) => {
    setExpandedCard((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-parchment overflow-x-hidden">
      {/* Header */}
      <section className="relative bg-sandalwood/70 border-b border-gold/25 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-saffron/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-gold/15 blur-3xl"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-3"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-saffron/10 border border-saffron/25 text-xs uppercase tracking-widest text-saffron font-semibold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Sacred Musical Tradition
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon tracking-tight">
              Haveli Sangeet
            </h1>
            <p className="text-sm sm:text-base text-charcoal/85 max-w-2xl leading-relaxed">
              An introduction to the devotional temple-music tradition of Pushtimarg — its
              history, Ashtachhap Padavali, Raag Seva, and classical instruments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Ashtayam Seva Explorer (Mobile-Centric) */}
      <section className="border-b border-gold/25 bg-parchment">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl bg-sandalwood/70 border border-gold/30 p-5 sm:p-7 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-saffron font-semibold">
                  Ashtayam Seva
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon">
                  Music Through the Day
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-charcoal/70">
                Tap a darshan to explore its raag &amp; mood
              </p>
            </div>

            {/* Horizontal scrollable pills on mobile */}
            <div
              role="tablist"
              aria-label="Ashtayam Darshans"
              className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 snap-x"
            >
              {ashtayamDarshans.map((darshan, idx) => {
                const isActive = activeDarshan === idx;
                return (
                  <button
                    key={darshan.name}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveDarshan(idx)}
                    className={`snap-start shrink-0 min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? 'bg-maroon text-parchment shadow-sm'
                        : 'bg-parchment/80 text-charcoal/80 border border-gold/30 hover:border-saffron/50'
                    }`}
                  >
                    {darshan.name}
                  </button>
                );
              })}
            </div>

            {/* Active Darshan Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={ashtayamDarshans[activeDarshan].name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-4 rounded-xl bg-parchment/90 border border-gold/25 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-serif text-lg font-semibold text-maroon">
                      {ashtayamDarshans[activeDarshan].name} Darshan
                    </span>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-saffron/15 text-saffron font-medium">
                      {ashtayamDarshans[activeDarshan].time}
                    </span>
                  </div>
                  <p className="text-sm text-charcoal/85 leading-relaxed">
                    {ashtayamDarshans[activeDarshan].mood}
                  </p>
                </div>
                <div className="shrink-0 sm:text-right">
                  <span className="text-[11px] uppercase tracking-wider text-charcoal/60 block">
                    Traditional Raag
                  </span>
                  <span className="text-sm font-semibold text-maroon">
                    {ashtayamDarshans[activeDarshan].raag}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Educational Cards */}
      <section className="border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7"
          >
            {sections.map((item) => {
              const Icon = item.icon;
              const isExpanded = expandedCard === item.id;

              return (
                <motion.article
                  key={item.id}
                  variants={cardVariants}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => toggleCard(item.id)}
                  className="group relative rounded-2xl bg-sandalwood/60 border border-gold/25 hover:border-saffron/50 p-5 sm:p-7 transition-colors duration-300 shadow-sm hover:shadow-md cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-saffron/10 text-saffron text-[11px] font-semibold uppercase tracking-wider">
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        {item.tag}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-charcoal/50 transition-transform duration-300 md:hidden ${
                          isExpanded ? 'rotate-180 text-saffron' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>

                    <h2 className="font-serif text-lg sm:text-xl font-semibold text-maroon group-hover:text-saffron transition-colors">
                      {item.title}
                    </h2>

                    {/* Mobile: show concise summary by default, expand full text on tap; Desktop: show full text */}
                    <p className="text-sm text-charcoal/85 leading-relaxed md:hidden">
                      {isExpanded ? item.body : item.summary}
                    </p>
                    <p className="hidden md:block text-sm sm:text-[15px] text-charcoal/85 leading-relaxed">
                      {item.body}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gold/20 flex items-center justify-between text-xs text-saffron font-medium md:hidden">
                    <span>{isExpanded ? 'Show less' : 'Tap to read more'}</span>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="mt-10 sm:mt-14 text-center"
          >
            <Link
              to="/videos"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3.5 rounded-full bg-saffron text-white text-sm font-semibold shadow-sm hover:opacity-95 active:scale-[0.98] transition-all"
            >
              <span>Experience Haveli Sangeet Videos</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default HaveliSangeetPage;
