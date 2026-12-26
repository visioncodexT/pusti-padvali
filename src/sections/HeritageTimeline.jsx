import { useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { siteConfig } from '../data/siteConfig';

function MedallionMarker({ className = '' }) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scale: 0.65, opacity: 0.45 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`relative flex items-center justify-center w-6 h-6 rounded-full bg-gold/20 border border-gold/55 shadow-[0_0_14px_rgba(184,144,61,0.35)] ${className}`}
    >
      <span className="w-3.5 h-3.5 rounded-full bg-maroon flex items-center justify-center shadow-inner">
        <span className="w-1.5 h-1.5 rounded-full bg-gold" />
      </span>
    </motion.div>
  );
}

function MilestoneCard({ item, index, isEven }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { stiffness: 220, damping: 24, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [5, -5]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-5, 5]), springConfig);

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

  const generationNumber = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: 'easeOut' }}
      className="relative md:grid md:grid-cols-2 md:gap-12 items-center"
    >
      {/* Mobile medallion marker */}
      <div className="md:hidden absolute -left-[37px] top-6 z-10">
        <MedallionMarker />
      </div>

      {/* Desktop center medallion marker */}
      <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
        <MedallionMarker />
      </div>

      {/* Card column */}
      <div
        className={
          isEven ? 'md:col-start-1 md:text-right' : 'md:col-start-2 md:text-left'
        }
        style={{ perspective: '1000px' }}
      >
        <motion.article
          ref={cardRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: 'preserve-3d',
          }}
          className="relative overflow-hidden bg-parchment/95 backdrop-blur-sm border border-gold/35 border-l-4 border-l-maroon/80 md:border-l md:border-l-gold/35 rounded-2xl p-6 sm:p-7 shadow-[0_12px_32px_-10px_rgba(92,27,30,0.12)] transition-shadow duration-300 md:hover:shadow-[0_18px_40px_-12px_rgba(92,27,30,0.18)]"
        >
          {/* Moving gold sheen on desktop hover */}
          <motion.div
            aria-hidden="true"
            style={{ background: sheenBackground }}
            animate={{ opacity: isHovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="hidden md:block pointer-events-none absolute inset-0"
          />

          {/* Subtle watermark generation number */}
          <span
            aria-hidden="true"
            className={`font-serif text-5xl text-gold/15 select-none pointer-events-none absolute top-4 ${
              isEven ? 'right-5 md:left-5 md:right-auto' : 'right-5'
            }`}
          >
            {generationNumber}
          </span>

          {/* Pill badge */}
          <div
            className={`relative z-10 mb-3 flex ${
              isEven ? 'md:justify-end' : 'md:justify-start'
            }`}
          >
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-sandalwood/90 border border-gold/35 text-[11px] uppercase tracking-[0.14em] text-saffron font-semibold">
              {item.era}
            </span>
          </div>

          <h3 className="relative z-10 font-serif text-lg sm:text-xl font-semibold text-maroon mb-2.5">
            {item.title}
          </h3>

          <p className="relative z-10 text-sm text-charcoal/80 leading-relaxed">
            {item.description}
          </p>

          <div
            aria-hidden="true"
            className="relative z-10 mt-5 pt-3 border-t border-gold/25 flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-gold/80 font-medium"
          >
            <span className={isEven ? 'md:order-2' : ''}>Kankroli Parampara</span>
            <span className={isEven ? 'md:order-1' : ''}>{generationNumber}</span>
          </div>
        </motion.article>
      </div>
    </motion.div>
  );
}

export function HeritageTimeline() {
  const milestones = siteConfig.heritageMilestones;
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 75%'],
  });

  const spineScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 22,
    restDelta: 0.001,
  });

  return (
    <section
      id="heritage"
      className="relative overflow-x-hidden bg-sandalwood/70 border-y border-gold/25 py-16 sm:py-20 lg:py-24"
    >
      {/* Ambient Royal Background Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-gold/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 sm:w-[28rem] sm:h-[28rem] rounded-full bg-maroon/5 blur-3xl"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto mb-12 sm:mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-saffron font-semibold mb-2.5">
            Parampara &amp; Lineage
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-maroon tracking-tight">
            Eight Generations of Sacred Lineage
          </h2>
          <div className="w-16 h-[1px] bg-gold/60 mx-auto my-3" aria-hidden="true" />
          <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
            Rooted in the temple courtyards of Kankroli, Rajasthan, this unbroken
            Haveli Sangeet tradition blends classical raga discipline with pure
            devotional seva.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Desktop two-layer center spine */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gold/20 rounded-full"
          >
            <motion.div
              style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
              className="w-full h-full bg-gradient-to-b from-maroon via-saffron to-gold rounded-full"
            />
          </div>

          {/* Mobile two-layer left spine */}
          <div
            aria-hidden="true"
            className="md:hidden absolute left-[11px] top-0 bottom-0 w-[2px] bg-gold/20 rounded-full"
          >
            <motion.div
              style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
              className="w-full h-full bg-gradient-to-b from-maroon via-saffron to-gold rounded-full"
            />
          </div>

          <div className="pl-9 md:pl-0 space-y-8 md:space-y-12">
            {milestones.map((item, index) => (
              <MilestoneCard
                key={item.title}
                item={item}
                index={index}
                isEven={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeritageTimeline;
