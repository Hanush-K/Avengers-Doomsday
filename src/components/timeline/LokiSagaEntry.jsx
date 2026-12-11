import { motion } from 'motion/react';
import { PosterWithWatchLink } from './TimelineEntry';
import { cn } from '../../utils/cn';

/**
 * Dedicated nested mini-timeline for Position #7 (`THE LOKI SAGA`),
 * connecting Season 1 (2021) and Season 2 (2023) along a secondary emerald spine.
 */
export function LokiSagaEntry({ entry }) {
  const orderLabel = String(entry.order).padStart(2, '0');

  return (
    <div className="relative pl-10 sm:pl-14 md:pl-0">
      {/* Mobile Left Spine Node & Connector */}
      <div
        aria-hidden="true"
        className="absolute top-12 left-4 flex -translate-x-1/2 items-center sm:left-6 md:hidden"
      >
        <motion.span
          initial={{ scale: 0.6, opacity: 0.4 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border border-emerald-300 bg-[#06140d] shadow-[0_0_18px_rgba(16,185,129,0.85)]"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
        </motion.span>
        <span className="h-px w-6 bg-gradient-to-r from-emerald-400/85 to-emerald-400/20 sm:w-8" />
      </div>

      {/* Desktop Central Node Anchor connecting main timeline into THE LOKI SAGA */}
      <div
        aria-hidden="true"
        className="relative hidden justify-center pb-5 md:flex"
      >
        <motion.span
          initial={{ scale: 0.65, opacity: 0.4 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-emerald-300/90 bg-[#06150e] shadow-[0_0_22px_rgba(16,185,129,0.9)]"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-300" />
        </motion.span>
      </div>

      {/* Dedicated Loki Saga Container */}
      <motion.section
        aria-label="The Loki Saga mini-timeline"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto w-full max-w-[1360px] overflow-hidden rounded-2xl border border-emerald-400/30 bg-gradient-to-b from-[#0b140f]/95 via-[#070c09]/95 to-[#050806]/98 p-5 shadow-[0_24px_64px_rgba(0,0,0,0.9),0_0_40px_rgba(16,185,129,0.12)] ring-1 ring-inset ring-white/[0.06] backdrop-blur-md sm:p-7 lg:p-8"
      >
        {/* Subtle metallic top sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/50 to-transparent"
        />

        {/* Loki Saga Heading */}
        <div className="mb-8 flex flex-col items-start justify-between gap-3 border-b border-emerald-400/15 pb-5 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded border border-emerald-400/35 bg-emerald-950/70 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.2em] text-emerald-300 uppercase">
                #{orderLabel} &bull; Multiverse Branch
              </span>
              <span className="font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                2 Seasons
              </span>
            </div>
            <h3 className="mt-2 bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text font-display text-2xl font-extrabold tracking-[0.16em] text-transparent uppercase sm:text-3xl">
              THE LOKI SAGA
            </h3>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-300/85 sm:text-right sm:text-sm">
            {entry.intro}
          </p>
        </div>

        {/* Nested Emerald Mini-Timeline for Season 1 & Season 2 */}
        <div className="relative space-y-8 sm:space-y-10">
          {/* Smaller vertical emerald mini-timeline spine */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-3 w-[2px] bg-gradient-to-b from-emerald-400/80 via-emerald-500/60 to-emerald-400/20 md:left-1/2 md:-translate-x-1/2"
          />

          {entry.seasons.map((season, sIdx) => {
            const isRight = sIdx % 2 === 1;

            return (
              <div
                key={season.id}
                className="relative pl-9 md:grid md:grid-cols-[1fr_44px_1fr] md:items-center md:pl-0"
              >
                {/* Mobile mini-node */}
                <div
                  aria-hidden="true"
                  className="absolute top-12 left-3 flex -translate-x-1/2 items-center md:hidden"
                >
                  <span className="flex h-3 w-3 items-center justify-center rounded-full border border-emerald-300/85 bg-[#06120c] shadow-[0_0_12px_rgba(16,185,129,0.8)]">
                    <span className="h-1 w-1 rounded-full bg-emerald-300" />
                  </span>
                  <span className="h-px w-5 bg-emerald-400/50" />
                </div>

                {/* Desktop Left Season */}
                <div className={cn('md:col-start-1', !isRight ? 'block' : 'hidden md:block')}>
                  {!isRight && <SeasonCard season={season} side="left" />}
                </div>

                {/* Desktop Center Mini-Node */}
                <div
                  aria-hidden="true"
                  className="relative hidden items-center justify-center md:col-start-2 md:flex"
                >
                  {!isRight && (
                    <span className="absolute right-1/2 h-px w-5 bg-gradient-to-l from-emerald-400/85 to-emerald-400/25" />
                  )}
                  <span className="relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-emerald-300/85 bg-[#06130d] shadow-[0_0_14px_rgba(16,185,129,0.85)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  </span>
                  {isRight && (
                    <span className="absolute left-1/2 h-px w-5 bg-gradient-to-r from-emerald-400/85 to-emerald-400/25" />
                  )}
                </div>

                {/* Desktop Right Season */}
                <div className={cn('md:col-start-3', isRight ? 'block' : 'hidden md:block')}>
                  {isRight && <SeasonCard season={season} side="right" />}
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>
    </div>
  );
}

function SeasonCard({ season, side }) {
  const isRightSide = side === 'right';

  return (
    <motion.article
      initial={{ opacity: 0, x: isRightSide ? 20 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flex flex-col gap-4 rounded-xl border border-white/[0.08] bg-black/50 p-4 shadow-[0_14px_34px_rgba(0,0,0,0.75)] transition-colors hover:border-emerald-400/35 sm:flex-row sm:items-start',
        isRightSide && 'md:flex-row-reverse'
      )}
    >
      <PosterWithWatchLink
        poster={season.poster}
        title={season.title}
        ott={season.ott}
        size="compact"
      />

      <div className={cn('flex-1 space-y-2', isRightSide && 'md:text-right')}>
        <span className="inline-block font-mono text-[10px] tracking-[0.16em] text-emerald-300/90 uppercase">
          {season.contentType} &bull; {season.year}
        </span>

        <h4 className="font-display text-base font-bold tracking-[0.06em] text-slate-50 sm:text-lg">
          {season.title}{' '}
          <span className="font-sans text-xs font-medium text-emerald-300/85">
            ({season.year})
          </span>
        </h4>

        <p className="text-xs leading-relaxed text-slate-300/90 sm:text-sm">
          {season.overview}
        </p>

        <div className="border-t border-white/[0.08] pt-2">
          <p className="text-xs leading-relaxed text-slate-300">
            <span className="font-semibold text-emerald-300">
              Multiverse Significance:{' '}
            </span>
            <span className="text-slate-300/90">{season.whyWatch}</span>
          </p>
        </div>
      </div>
    </motion.article>
  );
}
