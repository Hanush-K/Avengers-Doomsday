import { useState } from 'react';
import { motion } from 'motion/react';

/**
 * Individual machined metallic/glass split-flap digit tile with realistic
 * 3D vertical flip animation and subtle emerald-green edge lighting.
 */
export function FlipDigit({ digit }) {
  const [pair, setPair] = useState({ curr: digit, prev: digit, tick: 0 });

  if (digit !== pair.curr) {
    setPair({
      curr: digit,
      prev: pair.curr,
      tick: pair.tick + 1,
    });
  }

  const isFlipping = pair.tick > 0 && pair.curr !== pair.prev;

  return (
    <div
      className="relative h-[52px] w-[34px] select-none rounded-[6px] border border-emerald-400/25 bg-[#060908] shadow-[0_14px_32px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.12),0_0_18px_rgba(16,185,129,0.12)] ring-1 ring-inset ring-white/[0.06] sm:h-[82px] sm:w-[54px] sm:rounded-[8px] md:h-[104px] md:w-[68px] lg:h-[120px] lg:w-[80px]"
      style={{ perspective: '680px' }}
    >
      {/* Static Upper Half (reveals incoming digit) */}
      <div className="absolute inset-x-0 top-0 h-1/2 overflow-hidden rounded-t-[5px] bg-gradient-to-b from-[#1f2823] via-[#131916] to-[#0c100e] sm:rounded-t-[7px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.07] to-transparent"
        />
        <DigitGlyph digit={pair.curr} position="top" />
      </div>

      {/* Static Lower Half (holds previous digit until unfolding flap settles) */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden rounded-b-[5px] bg-gradient-to-b from-[#090d0b] via-[#101613] to-[#17201b] sm:rounded-b-[7px]">
        <DigitGlyph
          digit={isFlipping ? pair.prev : pair.curr}
          position="bottom"
        />
      </div>

      {/* Animated Upper Flap folding down (0deg -> -90deg) */}
      {pair.tick > 0 && (
        <motion.div
          key={`top-${pair.tick}`}
          initial={{ rotateX: 0 }}
          animate={{ rotateX: -90 }}
          transition={{ duration: 0.24, ease: [0.42, 0, 1, 1] }}
          style={{
            transformOrigin: '50% 100%',
            backfaceVisibility: 'hidden',
          }}
          className="absolute inset-x-0 top-0 z-20 h-1/2 overflow-hidden rounded-t-[5px] bg-gradient-to-b from-[#1f2823] via-[#131916] to-[#0c100e] sm:rounded-t-[7px]"
        >
          <DigitGlyph digit={pair.prev} position="top" />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            transition={{ duration: 0.24, ease: 'easeIn' }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        </motion.div>
      )}

      {/* Animated Lower Flap unfolding into place (90deg -> 0deg) */}
      {pair.tick > 0 && (
        <motion.div
          key={`bot-${pair.tick}`}
          initial={{ rotateX: 90 }}
          animate={{ rotateX: 0 }}
          transition={{ duration: 0.26, delay: 0.22, ease: [0, 0, 0.2, 1] }}
          style={{
            transformOrigin: '50% 0%',
            backfaceVisibility: 'hidden',
          }}
          className="absolute inset-x-0 bottom-0 z-20 h-1/2 overflow-hidden rounded-b-[5px] bg-gradient-to-b from-[#090d0b] via-[#101613] to-[#17201b] shadow-[0_8px_18px_rgba(0,0,0,0.75)] sm:rounded-b-[7px]"
        >
          <DigitGlyph digit={pair.curr} position="bottom" />
          <motion.div
            initial={{ opacity: 0.45 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.26, delay: 0.22, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 bg-black"
          />
        </motion.div>
      )}

      {/* Recessed Horizontal Split Seam & Edge Hinge Pins */}
      <div className="pointer-events-none absolute inset-x-0 top-1/2 z-30 -translate-y-1/2">
        <div className="h-[1.5px] w-full bg-black/95 shadow-[0_1px_0_rgba(52,211,153,0.14)] sm:h-[2px]" />
        <span className="absolute top-1/2 left-0 h-2 w-[2px] -translate-y-1/2 rounded-r-xs bg-emerald-300/45 sm:h-2.5 sm:w-[3px]" />
        <span className="absolute top-1/2 right-0 h-2 w-[2px] -translate-y-1/2 rounded-l-xs bg-emerald-300/45 sm:h-2.5 sm:w-[3px]" />
      </div>
    </div>
  );
}

function DigitGlyph({ digit, position }) {
  return (
    <div
      className={
        position === 'top'
          ? 'flex h-[200%] w-full items-center justify-center'
          : 'flex h-[200%] w-full -translate-y-1/2 items-center justify-center'
      }
    >
      <span className="font-clock text-[34px] leading-none font-bold tracking-tight text-slate-50 tabular-nums drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] sm:text-[54px] md:text-[68px] lg:text-[78px]">
        {digit}
      </span>
    </div>
  );
}
