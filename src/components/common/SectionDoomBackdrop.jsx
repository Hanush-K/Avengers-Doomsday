import { HERO_CONFIG } from '../../config/hero';

/**
 * Reusable section backdrop using the exact Doctor Doom landing-page image
 * inside a sticky viewport container with dark readability overlays.
 */
export function SectionDoomBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0"
    >
      <div className="sticky top-0 h-dvh w-full overflow-hidden">
        <img
          src={HERO_CONFIG.backgroundImage}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-[42%_22%] opacity-65 select-none sm:object-[46%_24%] lg:object-[50%_28%]"
        />

        {/* Dark obsidian & emerald contrast overlays so text/tables remain crisp */}
        <div className="absolute inset-0 bg-[#040705]/70" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 65% at 50% 42%, rgba(16, 185, 129, 0.06) 0%, rgba(4, 7, 5, 0.58) 68%, rgba(3, 5, 4, 0.94) 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#040605] to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040605] to-transparent" />
      </div>
    </div>
  );
}
