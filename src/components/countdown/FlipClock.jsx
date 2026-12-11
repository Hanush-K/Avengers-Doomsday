import { AnimatePresence, motion } from 'motion/react';
import { COUNTDOWN_CONFIG } from '../../config/countdown';
import { useCountdown } from '../../hooks/useCountdown';
import { FlipDigit } from './FlipDigit';

/**
 * Formats an integer with leading zeros (`minLength` digits).
 */
function toPaddedDigits(value, minLength = 2) {
  return String(Math.max(0, value)).padStart(minLength, '0').split('');
}

/**
 * Premium four-unit mechanical split-flap clock (`DAYS | HOURS | MINUTES | SECONDS`).
 * Automatically hides all clock units and labels when the countdown reaches zero,
 * replacing them with `THE DOOM HAS ARRIVED`.
 */
export function FlipClock({ targetIso = COUNTDOWN_CONFIG.targetTimestampISO }) {
  const { days, hours, minutes, seconds, isExpired } = useCountdown(targetIso);

  const units = [
    { label: 'DAYS', digits: toPaddedDigits(days, 2) },
    { label: 'HOURS', digits: toPaddedDigits(hours, 2) },
    { label: 'MINUTES', digits: toPaddedDigits(minutes, 2) },
    { label: 'SECONDS', digits: toPaddedDigits(seconds, 2) },
  ];

  return (
    <AnimatePresence mode="wait">
      {!isExpired ? (
        <motion.div
          key="active-countdown"
          role="timer"
          aria-live="off"
          aria-label={`Countdown: ${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.45, ease: 'easeIn' } }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-start justify-center gap-1.5 sm:gap-3 md:gap-4"
        >
          {units.map((unit, idx) => (
            <div
              key={unit.label}
              className="flex items-start gap-1.5 sm:gap-3 md:gap-4"
            >
              <div className="flex flex-col items-center">
                {/* Smoked Metallic/Glass Unit Bezel */}
                <div className="flex gap-1 rounded-lg border border-white/[0.1] bg-black/55 p-1 shadow-[0_22px_50px_rgba(0,0,0,0.85),0_0_28px_rgba(16,185,129,0.12)] backdrop-blur-md sm:gap-1.5 sm:rounded-xl sm:p-2">
                  {unit.digits.map((digit, digitIndex) => (
                    <FlipDigit key={`${unit.label}-${digitIndex}`} digit={digit} />
                  ))}
                </div>

                {/* Unit Label */}
                <span className="mt-2 font-sans text-[9px] font-semibold tracking-[0.22em] text-slate-300/90 uppercase drop-shadow-[0_2px_6px_rgba(0,0,0,0.95)] sm:mt-3 sm:text-[11px] sm:tracking-[0.28em]">
                  {unit.label}
                </span>
              </div>

              {/* Illuminated Mechanical Separator */}
              {idx < units.length - 1 && (
                <div
                  aria-hidden="true"
                  className="flex h-[62px] flex-col items-center justify-center gap-2 sm:h-[98px] sm:gap-3 md:h-[120px] lg:h-[136px]"
                >
                  <span className="h-1 w-1 rounded-full bg-emerald-400/75 shadow-[0_0_10px_rgba(52,211,153,0.8)] sm:h-1.5 sm:w-1.5" />
                  <span className="h-1 w-1 rounded-full bg-emerald-400/75 shadow-[0_0_10px_rgba(52,211,153,0.8)] sm:h-1.5 sm:w-1.5" />
                </div>
              )}
            </div>
          ))}
        </motion.div>
      ) : (
        <motion.div
          key="doom-arrived"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="px-4 py-4 text-center"
        >
          <h2 className="bg-gradient-to-b from-white via-emerald-200 to-emerald-500 bg-clip-text font-display text-2xl font-extrabold tracking-[0.2em] text-transparent uppercase drop-shadow-[0_0_32px_rgba(16,185,129,0.55)] sm:text-4xl sm:tracking-[0.24em] md:text-5xl lg:text-6xl">
            {COUNTDOWN_CONFIG.arrivalMessage}
          </h2>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
