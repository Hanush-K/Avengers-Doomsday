import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import roadToDoomsdayBg from '../../assets/road-to-doomsday-bg.jpg';
import { ROAD_TO_DOOMSDAY_ITEMS } from '../../data/roadToDoomsday';
import { TimelineEntry } from './TimelineEntry';
import { LokiSagaEntry } from './LokiSagaEntry';

/**
 * Complete Road to Doomsday viewing-order timeline section.
 * Features the gothic emerald architectural backdrop, scroll-animated central
 * emerald spine, alternating poster entries, and nested Loki Saga mini-timeline.
 */
export function RoadToDoomsdaySection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 85%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="road-to-doomsday"
      aria-label="Road to Doomsday official viewing order"
      className="relative w-full scroll-mt-20 overflow-x-clip border-t border-emerald-500/20 bg-[#040705] py-20 sm:py-28"
    >
      {/* Supplied Dark Green Gothic Architectural Background (sticky viewport layer) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="sticky top-0 h-dvh w-full overflow-hidden">
          <img
            src={roadToDoomsdayBg}
            alt="Gothic emerald architectural backdrop"
            decoding="async"
            className="h-full w-full object-cover object-center opacity-95 select-none"
          />
          {/* Subtle dark readability & atmospheric edge vignette preserving gothic arches */}
          <div className="absolute inset-0 bg-[#040805]/25" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 85% 70% at 50% 45%, rgba(16, 185, 129, 0.04) 0%, rgba(4, 7, 5, 0.35) 70%, rgba(4, 6, 5, 0.78) 100%)',
            }}
          />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#040605] to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#040605] to-transparent" />
        </div>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-3 sm:px-5 lg:px-8 xl:px-10">
        {/* Section Header */}
        <motion.header
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 max-w-2xl text-center sm:mb-20"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1 font-mono text-[10px] tracking-[0.26em] text-emerald-300 uppercase sm:text-[11px]">
            Essential Watchlist &bull; 15 Chapters
          </span>
          <h2 className="mt-4 bg-gradient-to-b from-white via-slate-200 to-emerald-400 bg-clip-text font-display text-3xl font-extrabold tracking-[0.16em] text-transparent uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-4xl lg:text-5xl">
            ROAD TO DOOMSDAY
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/85 sm:text-base">
            Follow the essential chronological viewing order across mutant legacy
            chapters, the Infinity Saga, and the Multiverse Saga.
          </p>
        </motion.header>

        {/* Central Timeline Container */}
        <div ref={timelineRef} className="relative pb-6">
          {/* Base Static Spine Track (Left on Mobile, Center on Tablet/Desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-4 w-[2px] -translate-x-1/2 bg-emerald-950/85 sm:left-6 md:left-1/2"
          />

          {/* Scroll-Animated Illuminated Emerald Spine */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: smoothProgress, transformOrigin: 'top center' }}
            className="absolute top-0 bottom-0 left-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-emerald-300 via-emerald-400 to-emerald-500 shadow-[0_0_16px_rgba(16,185,129,0.7)] sm:left-6 md:left-1/2"
          />

          {/* 15 Timeline Entries */}
          <div className="space-y-12 sm:space-y-16 md:space-y-20">
            {ROAD_TO_DOOMSDAY_ITEMS.map((item, idx) =>
              item.type === 'loki-saga' ? (
                <LokiSagaEntry key={item.id} entry={item} />
              ) : (
                <TimelineEntry key={item.id} entry={item} index={idx} />
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
