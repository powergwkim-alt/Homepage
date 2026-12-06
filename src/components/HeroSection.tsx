import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArchitecturalImage } from './ArchitecturalImage';
import { STUDIO_IMAGES } from '../data/projects';

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '18%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, prefersReducedMotion ? 1 : 1.08]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, prefersReducedMotion ? 1 : 0.25]);

  const scrollToStudio = () => {
    const studioEl = document.querySelector('#studio');
    if (studioEl) {
      studioEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative h-screen min-h-[640px] max-h-[1100px] flex items-center justify-center overflow-hidden bg-[#0A0A0A]"
    >
      {/* Parallax Architectural Backdrop */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 w-full h-[115%] -top-[5%] will-change-transform"
      >
        <ArchitecturalImage
          src={STUDIO_IMAGES.hero}
          alt="Minimalist cantilevered concrete and glass pavilion overlooking misty Nordic fjords at twilight"
          fallbackTitle="LITTLE LINE"
          fallbackSubtitle="Oslo · New York"
          dark
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Measured contrast scrim for 4.5:1+ legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/70 pointer-events-none"
      />

      {/* Centered Display Typography */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative z-10 text-center text-white px-6 w-full max-w-[1400px] mx-auto"
      >
        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="display-font text-[clamp(3.75rem,12.5vw,11.5rem)] font-medium leading-[0.86] tracking-[-0.04em]"
        >
          <span className="block">LITTLE</span>
          <span className="mt-2 md:mt-3 flex items-center justify-center gap-4 md:gap-8">
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="h-[1px] w-[11vw] max-w-[140px] bg-white/85 origin-left"
            />
            <span>LINE</span>
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="h-[1px] w-[11vw] max-w-[140px] bg-white/85 origin-right"
            />
          </span>
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-xs md:text-sm font-medium uppercase tracking-[0.38em] text-white/90"
        >
          Refining Space &amp; Time
        </motion.p>
      </motion.div>

      {/* Accessible Scroll Anchor */}
      <button
        type="button"
        onClick={scrollToStudio}
        aria-label="Scroll to Studio Introduction"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 inline-flex flex-col items-center gap-2 p-3 text-white/75 hover:text-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
      >
        <span className="text-[11px] uppercase tracking-[0.22em]">Scroll</span>
        <ArrowDown className="w-4 h-4" />
      </button>
    </section>
  );
}
