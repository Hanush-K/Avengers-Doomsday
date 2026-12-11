import { useState } from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Film, Play } from 'lucide-react';
import { OFFICIAL_LINKS_META, OFFICIAL_VIDEOS } from '../../data/officialLinks';
import { SectionDoomBackdrop } from '../common/SectionDoomBackdrop';
import { cn } from '../../utils/cn';

/**
 * Official Links video gallery displaying the 7 official Marvel Studios
 * transmissions in a strict 2-column desktop grid (7th centered) and
 * single-column mobile layout over the Doctor Doom website backdrop.
 */
export function OfficialLinksSection() {
  return (
    <section
      id="official-links"
      aria-label="Official Doomsday Transmissions"
      className="relative w-full scroll-mt-24 overflow-x-clip border-t border-emerald-500/20 bg-[#040705] py-20 sm:py-28"
    >
      <SectionDoomBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-16"
        >
          <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1 font-mono text-[10px] tracking-[0.26em] text-emerald-300 uppercase sm:text-[11px]">
            {OFFICIAL_LINKS_META.eyebrow}
          </span>
          <h2 className="mt-4 bg-gradient-to-b from-white via-slate-200 to-emerald-400 bg-clip-text font-display text-3xl font-extrabold tracking-[0.14em] text-transparent uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-4xl lg:text-[44px]">
            {OFFICIAL_LINKS_META.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/85 sm:text-base">
            {OFFICIAL_LINKS_META.subtitle}
          </p>
        </motion.header>

        {/* Strict 2-column desktop / 1-column mobile gallery (7th card centered) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {OFFICIAL_VIDEOS.map((video, idx) => {
            const isFinalCentered =
              idx === OFFICIAL_VIDEOS.length - 1 &&
              OFFICIAL_VIDEOS.length % 2 === 1;

            return (
              <OfficialVideoCard
                key={video.id}
                video={video}
                index={idx}
                className={
                  isFinalCentered
                    ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.75rem)] lg:w-[calc(50%-1rem)]'
                    : undefined
                }
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function OfficialVideoCard({ video, index, className }) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const codeLabel = `TRANSMISSION ${String(video.order).padStart(2, '0')}`;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 2) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0b120e]/92 via-[#070b09]/95 to-[#050806]/98 shadow-[0_22px_52px_rgba(0,0,0,0.88),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-all duration-300 hover:border-emerald-400/45 hover:shadow-[0_24px_60px_rgba(0,0,0,0.92),0_0_28px_rgba(16,185,129,0.16)]',
        className
      )}
    >
      {/* 16:9 Thumbnail with Play Overlay & Fallback */}
      <a
        href={video.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Watch ${video.title} on YouTube`}
        className="relative block aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#040705] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-400"
      >
        {!thumbFailed ? (
          <img
            src={video.thumbnailUrl}
            alt={`${video.title} thumbnail`}
            loading="lazy"
            decoding="async"
            onError={() => setThumbFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0b1911] via-[#060c09] to-[#040605] px-6 text-center">
            <Film className="h-8 w-8 text-emerald-400/70" />
            <span className="font-mono text-[11px] tracking-[0.2em] text-emerald-300/80 uppercase">
              {codeLabel}
            </span>
            <span className="text-xs text-slate-300/80">{video.title}</span>
          </div>
        )}

        {/* Atmospheric Dark Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/30 transition-opacity duration-300 group-hover:opacity-85"
        />

        {/* Centered Play Button Overlay */}
        <span
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center"
        >
          <span className="flex h-13 w-13 items-center justify-center rounded-full border border-emerald-400/55 bg-black/70 text-emerald-200 shadow-[0_0_26px_rgba(16,185,129,0.3)] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-emerald-300 group-hover:bg-emerald-950/85 group-hover:text-white">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </span>
      </a>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded border border-emerald-400/30 bg-emerald-950/65 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-emerald-300 uppercase">
            {video.category}
          </span>
          <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
            {codeLabel}
          </span>
        </div>

        <h3 className="mt-3.5 font-display text-base leading-snug font-bold tracking-[0.05em] text-slate-50 sm:text-lg">
          {video.title}
        </h3>

        <div className="mt-auto pt-5">
          <motion.a
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-400/45 bg-gradient-to-b from-emerald-950/85 to-[#07150e]/95 px-4 py-2.5 font-sans text-xs font-semibold tracking-[0.18em] text-emerald-200 uppercase shadow-[0_8px_22px_rgba(0,0,0,0.7),0_0_16px_rgba(16,185,129,0.14)] transition-colors duration-200 hover:border-emerald-300/80 hover:from-emerald-900/90 hover:to-emerald-950 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <Play className="h-3.5 w-3.5 fill-emerald-300/80 text-emerald-300" />
            <span>Watch Video</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-75" />
          </motion.a>
        </div>
      </div>
    </motion.article>
  );
}
