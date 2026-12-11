import { motion } from 'motion/react';
import { HERO_CONFIG } from '../../config/hero';

/**
 * Full-screen cinematic Doctor Doom background with responsive focal positioning,
 * subtle slow zoom, and dark obsidian/emerald atmospheric contrast overlays.
 */
export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#040705]"
    >
      {/* Slow subtle cinematic zoom without distorting aspect ratio */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0.7 }}
        animate={{ scale: [1.01, 1.05, 1.01], opacity: 1 }}
        transition={{
          opacity: { duration: 1.2, ease: 'easeOut' },
          scale: { duration: 26, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="relative h-full w-full will-change-transform"
      >
        <img
          src={HERO_CONFIG.backgroundImage}
          alt={HERO_CONFIG.backgroundAlt}
          decoding="async"
          fetchPriority="high"
          className="h-full w-full object-cover object-[42%_22%] select-none sm:object-[46%_24%] lg:object-[50%_28%]"
        />
      </motion.div>

      {/* Subtle emerald-green atmospheric tint & balance */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 52% 38%, rgba(16, 185, 129, 0.06) 0%, rgba(4, 10, 7, 0.42) 62%, rgba(3, 6, 5, 0.88) 100%)',
        }}
      />

      {/* Deep obsidian bottom & edge vignette for crisp HUD/countdown legibility */}
      <div className="absolute inset-x-0 bottom-0 h-[54vh] bg-gradient-to-t from-[#040605] via-[#040605]/72 to-transparent" />
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#040605]/55 to-transparent" />
    </div>
  );
}
