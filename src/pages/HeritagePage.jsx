import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { MapPin, Users, Info } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

function LineageNode({ isActive }) {
  return (
    <div
      aria-hidden="true"
      className={`relative flex items-center justify-center w-6 h-6 rounded-full transition-all duration-300 ${
        isActive
          ? 'bg-gold/30 border border-saffron shadow-[0_0_16px_rgba(184,144,61,0.55)] scale-110'
          : 'bg-parchment border border-gold/45 scale-95'
      }`}
    >
      <span
        className={`w-3 h-3 rounded-full flex items-center justify-center transition-colors duration-300 ${
          isActive ? 'bg-maroon' : 'bg-gold/40'
        }`}
      >
        <span
          className={`w-1.5 h-1.5 rounded-full transition-colors duration-300 ${
            isActive ? 'bg-gold' : 'bg-parchment'
          }`}
        />
      </span>
      {isActive && (
        <motion.span
          layoutId="activeLineagePulse"
          className="absolute inset-0 rounded-full border border-saffron/60"
          initial={{ scale: 1, opacity: 0.7 }}
          animate={{ scale: 1.45, opacity: 0 }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
        />
      )}
    </div>
  );
}

function DetailCard({ member }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [4, -4]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-4, 4]), springConfig);

  const sheenX = useTransform(mouseX, [0, 1], ['0%', '100%']);
  const sheenY = useTransform(mouseY, [0, 1], ['0%', '100%']);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX} ${sheenY}, rgba(184, 144, 61, 0.16), transparent 60%)`;

  const handleMouseMove = (e) => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: '1000px' }}>
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative overflow-hidden rounded-3xl bg-sandalwood/80 backdrop-blur-sm border border-gold/35 p-6 sm:p-8 space-y-4 shadow-[0_14px_36px_-12px_rgba(92,27,30,0.14)]"
      >
        <motion.div
          aria-hidden="true"
          style={{ background: sheenBackground }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.25 }}
          className="hidden md:block pointer-events-none absolute inset-0"
        />

        <span className="relative z-10 inline-block text-xs uppercase tracking-widest text-saffron font-semibold bg-parchment px-3 py-1 rounded-full border border-gold/30">
          {member.generation} • {member.relation}
        </span>
        <h3 className="relative z-10 font-serif text-2xl sm:text-3xl font-bold text-maroon">
          {member.name}
        </h3>
        <p className="relative z-10 text-sm text-charcoal/80 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-saffron shrink-0" aria-hidden="true" />
          <span>{member.location}</span>
        </p>
        <p className="relative z-10 text-base text-charcoal/85 leading-relaxed pt-2 border-t border-gold/25">
          {member.description}
        </p>
      </motion.div>
    </div>
  );
}

export function HeritagePage() {
  const [selectedId, setSelectedId] = useState(siteConfig.familyMembers[3].id);
  const selectedMember =
    siteConfig.familyMembers.find((m) => m.id === selectedId) ||
    siteConfig.familyMembers[0];

  return (
    <div className="bg-parchment">
      {/* Header */}
      <section className="bg-sandalwood/70 border-b border-gold/25">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-3"
        >
          <p className="text-xs uppercase tracking-widest text-saffron font-semibold">
            Kankroli, Rajasthan • Eight Generations
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-maroon">
            Family Heritage & Lineage
          </h1>
          <p className="text-base text-charcoal/85 max-w-3xl leading-relaxed">
            An unbroken devotional musical parampara originating in Kankroli, Rajasthan,
            preserving the sacred art of Pushtimargiya Haveli Sangeet.
          </p>
        </motion.div>
      </section>

      {/* Interactive Family Tree & Timeline */}
      <section className="border-b border-gold/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Generation Selector / Timeline */}
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-serif text-2xl font-semibold text-maroon flex items-center gap-2">
                <Users className="w-5 h-5 text-saffron" aria-hidden="true" />
                <span>Verified Family Lineage</span>
              </h2>

              <div className="relative pl-9 space-y-4">
                {/* Vertical Timeline Spine */}
                <div
                  aria-hidden="true"
                  className="absolute left-[11px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-gold/20 via-gold/50 to-gold/20"
                />

                {siteConfig.familyMembers.map((member, index) => {
                  const isActive = member.id === selectedId;
                  return (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.45,
                        delay: index * 0.08,
                        ease: 'easeOut',
                      }}
                      className="relative"
                    >
                      {/* Medallion Node */}
                      <div className="absolute -left-9 top-1/2 -translate-y-1/2 z-10">
                        <LineageNode isActive={isActive} />
                      </div>

                      <motion.button
                        type="button"
                        onClick={() => setSelectedId(member.id)}
                        whileHover={{ x: 4 }}
                        whileTap={{ scale: 0.99 }}
                        transition={{ duration: 0.2 }}
                        className={`relative w-full text-left rounded-2xl p-5 border transition-all duration-300 ${
                          isActive
                            ? 'bg-sandalwood border-saffron/60 shadow-[0_10px_28px_-10px_rgba(92,27,30,0.16)]'
                            : 'bg-parchment border-gold/25 hover:bg-sandalwood/50 hover:border-gold/45'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs uppercase tracking-widest text-saffron font-semibold">
                            {member.generation} • {member.relation}
                          </span>
                          <span className="text-xs text-charcoal/60 font-medium">
                            0{index + 1}
                          </span>
                        </div>
                        <p className="font-serif text-xl font-semibold text-maroon mt-1">
                          {member.name}
                        </p>
                        <p className="text-xs text-charcoal/75 mt-1 flex items-center gap-1.5">
                          <MapPin
                            className="w-3.5 h-3.5 text-saffron shrink-0"
                            aria-hidden="true"
                          />
                          <span>{member.location}</span>
                        </p>
                      </motion.button>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Selected Member Detail Card */}
            <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedMember.id}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                >
                  <DetailCard member={selectedMember} />
                </motion.div>
              </AnimatePresence>

              {/* Respectful Note on Earlier Generations */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="rounded-2xl bg-parchment border border-gold/30 p-5 flex items-start gap-3"
              >
                <Info className="w-5 h-5 text-saffron shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm text-charcoal/80 leading-relaxed">
                  Earlier historical generation records from the Kankroli parampara are
                  currently being curated and will be added to this archive once confirmed.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HeritagePage;
