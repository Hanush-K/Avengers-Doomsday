import { motion } from 'motion/react';
import { HERO_CONFIG } from '../../config/hero';

/**
 * Primary hero CTA button with subtle emerald glow and smooth-scroll trigger.
 */
export function ExploreButton({ targetId = HERO_CONFIG.nextSectionId }) {
  const handleExplore = () => {
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleExplore}
      whileHover={{
        scale: 1.03,
        boxShadow: '0 0 34px rgba(52, 211, 153, 0.38)',
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-sm border border-doom-400/55 bg-obsidian/70 px-8 py-3 font-sans text-xs font-semibold tracking-[0.28em] text-text-primary uppercase shadow-[0_0_22px_rgba(22,163,74,0.22)] backdrop-blur-md transition-colors duration-300 hover:border-doom-300 hover:bg-doom-900/50 hover:text-doom-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-doom-400/70 sm:px-10 sm:py-3.5 sm:text-sm"
    >
      {/* Subtle metallic top sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-doom-300/60 to-transparent"
      />
      <span>{HERO_CONFIG.exploreLabel}</span>
    </motion.button>
  );
}
