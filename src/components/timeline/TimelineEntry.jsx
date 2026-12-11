import { motion } from 'motion/react';
import { ExternalLink, Play } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Compact emerald-green Watch Link button (or muted unavailable badge).
 */
export function WatchLinkButton({ ott }) {
  if (!ott?.available || !ott?.url) {
    return (
      <span className="inline-flex w-full items-center justify-center rounded-md border border-white/10 bg-black/55 px-3 py-2 text-center font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
        NOT CURRENTLY AVAILABLE
      </span>
    );
  }

  return (
    <motion.a
      href={ott.url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      title={`Watch on ${ott.provider} (India)`}
      className="group inline-flex w-full items-center justify-center gap-1.5 rounded-md border border-emerald-400/45 bg-gradient-to-b from-emerald-950/85 to-[#07150e]/95 px-3 py-2 font-sans text-[11px] font-semibold tracking-[0.16em] text-emerald-200 uppercase shadow-[0_6px_18px_rgba(0,0,0,0.7),0_0_14px_rgba(16,185,129,0.14)] transition-colors duration-200 hover:border-emerald-300/80 hover:from-emerald-900/90 hover:to-emerald-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
    >
      <Play className="h-3 w-3 fill-emerald-300/80 text-emerald-300 transition-transform duration-200 group-hover:scale-110" />
      <span>WATCH LINK</span>
      <ExternalLink className="h-3 w-3 opacity-70 transition-opacity group-hover:opacity-100" />
    </motion.a>
  );
}

/**
 * Reusable poster card + Watch Link stack with subtle hover zoom.
 */
export function PosterWithWatchLink({
  poster,
  title,
  ott,
  size = 'default',
}) {
  return (
    <div
      className={cn(
        'flex shrink-0 flex-col gap-2.5',
        size === 'compact'
          ? 'w-32 sm:w-36 md:w-32 lg:w-36 xl:w-40'
          : 'w-36 sm:w-40 md:w-32 lg:w-40 xl:w-44'
      )}
    >
      <div className="group relative aspect-[2/3] w-full overflow-hidden rounded-lg border border-emerald-400/25 bg-[#070b09] shadow-[0_18px_40px_rgba(0,0,0,0.88),0_0_24px_rgba(16,185,129,0.1)] ring-1 ring-inset ring-white/[0.07]">
        <img
          src={poster}
          alt={`${title} poster`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-white/[0.04]"
        />
      </div>

      <WatchLinkButton ott={ott} />

      {ott?.available && ott?.provider && (
        <span className="text-center font-mono text-[10px] tracking-[0.14em] text-emerald-300/70 uppercase">
          {ott.provider}
        </span>
      )}
    </div>
  );
}

/**
 * Reusable alternating timeline entry for the Road to Doomsday viewing order.
 * Desktop/tablet alternates left & right around the central spine; mobile aligns
 * cleanly to the right of the left-hand timeline spine.
 */
export function TimelineEntry({ entry, index }) {
  const isLeft = index % 2 === 0;
  const orderLabel = String(entry.order).padStart(2, '0');

  return (
    <div className="relative pl-10 sm:pl-14 md:grid md:grid-cols-[1fr_48px_1fr] md:items-center md:pl-0 lg:grid-cols-[1fr_56px_1fr]">
      {/* Mobile Left Spine Node & Horizontal Connector */}
      <div
        aria-hidden="true"
        className="absolute top-16 left-4 flex -translate-x-1/2 items-center sm:left-6 md:hidden"
      >
        <motion.span
          initial={{ scale: 0.6, opacity: 0.4 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-emerald-300/80 bg-[#06110b] shadow-[0_0_14px_rgba(16,185,129,0.75)]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
        </motion.span>
        <span className="h-px w-6 bg-gradient-to-r from-emerald-400/80 to-emerald-400/20 sm:w-8" />
      </div>

      {/* Desktop Left Slot */}
      <div
        className={cn(
          'md:col-start-1',
          isLeft ? 'block' : 'hidden md:block'
        )}
      >
        {isLeft && (
          <EntryCard
            entry={entry}
            orderLabel={orderLabel}
            side="left"
          />
        )}
      </div>

      {/* Desktop Center Spine Node & Horizontal Connector */}
      <div
        aria-hidden="true"
        className="relative hidden items-center justify-center md:col-start-2 md:flex"
      >
        {/* Left connector arm */}
        {isLeft && (
          <span className="absolute right-1/2 h-px w-7 bg-gradient-to-l from-emerald-400/85 to-emerald-400/20" />
        )}

        {/* Glowing node */}
        <motion.span
          initial={{ scale: 0.65, opacity: 0.4 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4 }}
          className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full border border-emerald-300/85 bg-[#06120c] shadow-[0_0_18px_rgba(16,185,129,0.8)]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
        </motion.span>

        {/* Right connector arm */}
        {!isLeft && (
          <span className="absolute left-1/2 h-px w-7 bg-gradient-to-r from-emerald-400/85 to-emerald-400/20" />
        )}
      </div>

      {/* Desktop Right Slot */}
      <div
        className={cn(
          'md:col-start-3',
          !isLeft ? 'block' : 'hidden md:block'
        )}
      >
        {!isLeft && (
          <EntryCard
            entry={entry}
            orderLabel={orderLabel}
            side="right"
          />
        )}
      </div>
    </div>
  );
}

function EntryCard({ entry, orderLabel, side }) {
  const isRightSide = side === 'right';

  return (
    <motion.article
      initial={{ opacity: 0, x: isRightSide ? 28 : -28, y: 12 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'flex w-full flex-col gap-4 rounded-xl border border-white/[0.09] bg-[#080d0a]/82 p-4 backdrop-blur-md shadow-[0_18px_46px_rgba(0,0,0,0.82),inset_0_1px_0_rgba(255,255,255,0.05)] transition-colors duration-300 hover:border-emerald-400/30 sm:flex-row sm:items-start sm:gap-5 sm:p-5 lg:gap-7 lg:p-6',
        isRightSide && 'md:flex-row-reverse'
      )}
    >
      {/* Poster placed toward outer edge with Watch Link beneath */}
      <PosterWithWatchLink
        poster={entry.poster}
        title={entry.title}
        ott={entry.ott}
      />

      {/* Movie Information beside the poster */}
      <div
        className={cn(
          'min-w-0 flex-1 space-y-2.5 lg:space-y-3',
          isRightSide && 'md:text-right'
        )}
      >
        <div
          className={cn(
            'flex flex-wrap items-center gap-2',
            isRightSide && 'md:justify-end'
          )}
        >
          <span className="rounded border border-emerald-400/30 bg-emerald-950/60 px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.18em] text-emerald-300 uppercase">
            #{orderLabel}
          </span>
          <span className="font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
            {entry.contentType} &bull; {entry.year}
          </span>
        </div>

        <h3 className="font-display text-lg font-bold tracking-[0.06em] text-slate-50 sm:text-xl">
          {entry.title}{' '}
          <span className="font-sans text-sm font-medium text-emerald-300/85">
            ({entry.year})
          </span>
        </h3>

        <p className="text-sm leading-relaxed text-slate-300/90">
          {entry.overview}
        </p>

        <div className="border-t border-white/[0.08] pt-2.5">
          <p className="text-xs leading-relaxed text-slate-300 sm:text-[13px]">
            <span className="font-semibold tracking-wide text-emerald-300">
              Why Watch:{' '}
            </span>
            <span className="text-slate-300/90">{entry.whyWatch}</span>
          </p>
        </div>
      </div>
    </motion.article>
  );
}
