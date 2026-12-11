import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { HERO_CONFIG } from '../../config/hero';

/**
 * Minimal bottom scroll cue with gentle vertical motion.
 */
export function ScrollIndicator({ targetId = HERO_CONFIG.nextSectionId }) {
  const handleScroll = () => {
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleScroll}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.9, ease: 'easeOut' }}
      className="group inline-flex cursor-pointer flex-col items-center gap-1.5 text-text-muted/85 transition-colors hover:text-doom-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-doom-400"
      aria-label="Scroll to next section"
    >
      <span className="font-sans text-[10px] font-medium tracking-[0.28em] uppercase sm:text-[11px]">
        {HERO_CONFIG.scrollLabel}
      </span>
      <motion.span
        animate={{ y: [0, 5, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="text-doom-400/90 group-hover:text-doom-300"
      >
        <ChevronDown className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
      </motion.span>
    </motion.button>
  );
}
