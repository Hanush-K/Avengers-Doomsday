import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, ShieldAlert } from 'lucide-react';
import {
  CAST_CATEGORIES,
  CAST_MEMBERS,
  CREW_MEMBERS,
  VICTOR_VON_DOOM_DOSSIER,
} from '../../data/castAndCrew';
import { SectionDoomBackdrop } from '../common/SectionDoomBackdrop';
import { cn } from '../../utils/cn';

const MAIN_TABS = [
  { id: 'cast', label: 'CAST' },
  { id: 'crew', label: 'CREW' },
];

/**
 * Organized Cast & Crew dossier section featuring CAST / CREW main tabs,
 * six non-overlapping franchise categories inside CAST, the dedicated
 * Doctor Doom panel in VILLAINS, and external search links for every person.
 */
export function CastCrewSection() {
  const [activeTab, setActiveTab] = useState('cast');
  const [activeCategory, setActiveCategory] = useState(CAST_CATEGORIES[0].id);

  const currentCategoryMeta = useMemo(
    () =>
      CAST_CATEGORIES.find((cat) => cat.id === activeCategory) ??
      CAST_CATEGORIES[0],
    [activeCategory]
  );

  const filteredCast = useMemo(
    () => CAST_MEMBERS.filter((member) => member.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="cast-crew"
      aria-label="Cast and Crew"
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
          className="mb-10 text-center sm:mb-12"
        >
          <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1 font-mono text-[10px] tracking-[0.26em] text-emerald-300 uppercase sm:text-[11px]">
            Dossier &bull; Ensemble &amp; Filmmakers
          </span>
          <h2 className="mt-4 bg-gradient-to-b from-white via-slate-200 to-emerald-400 bg-clip-text font-display text-3xl font-extrabold tracking-[0.16em] text-transparent uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-4xl lg:text-5xl">
            CAST &amp; CREW
          </h2>
        </motion.header>

        {/* Main Dossier Container */}
        <div className="overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0b120e]/90 via-[#070b09]/92 to-[#050806]/95 shadow-[0_24px_64px_rgba(0,0,0,0.9),0_0_36px_rgba(16,185,129,0.08)] ring-1 ring-inset ring-white/[0.05] backdrop-blur-md">
          {/* Primary Two-Column Tab Bar: CAST | CREW */}
          <div
            role="tablist"
            aria-label="Cast and Crew sections"
            className="grid grid-cols-2 border-b border-white/[0.08] bg-black/40"
          >
            {MAIN_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`panel-${tab.id}`}
                  id={`tab-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'relative cursor-pointer py-4 font-display text-sm font-bold tracking-[0.22em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-emerald-400 sm:py-5 sm:text-base',
                    isSelected
                      ? 'text-emerald-200'
                      : 'text-slate-400 hover:text-slate-200'
                  )}
                >
                  <span>{tab.label}</span>
                  {isSelected && (
                    <motion.span
                      layoutId="cast-crew-main-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_rgba(52,211,153,0.7)]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <AnimatePresence mode="wait">
            {activeTab === 'cast' ? (
              <motion.div
                key="cast-panel"
                role="tabpanel"
                id="panel-cast"
                aria-labelledby="tab-cast"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="p-4 sm:p-6 lg:p-8"
              >
                {/* Six Category Selector Tabs */}
                <div
                  role="tablist"
                  aria-label="Cast categories"
                  className="flex flex-wrap gap-2 border-b border-white/[0.08] pb-5"
                >
                  {CAST_CATEGORIES.map((category) => {
                    const isCatActive = activeCategory === category.id;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        role="tab"
                        aria-selected={isCatActive}
                        onClick={() => setActiveCategory(category.id)}
                        className={cn(
                          'relative cursor-pointer rounded-full border px-3.5 py-2 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:px-4 sm:text-xs',
                          isCatActive
                            ? 'border-emerald-400/50 text-emerald-200 shadow-[0_0_18px_rgba(16,185,129,0.16)]'
                            : 'border-white/[0.09] bg-black/45 text-slate-400 hover:border-emerald-400/30 hover:text-slate-200'
                        )}
                      >
                        {isCatActive && (
                          <motion.span
                            layoutId="cast-category-pill"
                            transition={{
                              type: 'spring',
                              stiffness: 380,
                              damping: 32,
                            }}
                            className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-emerald-500/20 to-emerald-950/60"
                          />
                        )}
                        <span>{category.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Category Heading & Accurate Member Count */}
                <div className="mt-5 mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-[0.14em] text-slate-50 uppercase sm:text-xl">
                      {currentCategoryMeta.label}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {currentCategoryMeta.description}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-emerald-300/80 uppercase">
                    {filteredCast.length}{' '}
                    {filteredCast.length === 1 ? 'MEMBER' : 'MEMBERS'}
                  </span>
                </div>

                {/* Category Rows */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: 'easeOut' }}
                  >
                    {/* Desktop/Tablet Column Headers */}
                    <div className="hidden grid-cols-2 border-b border-emerald-400/20 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase sm:grid">
                      <span>Actor</span>
                      <span>Character</span>
                    </div>

                    <ul className="divide-y divide-white/[0.06]">
                      {filteredCast.map((member) => (
                        <li
                          key={member.id}
                          className="grid grid-cols-1 gap-1.5 px-3 py-3.5 transition-colors duration-150 hover:bg-emerald-500/[0.04] sm:grid-cols-2 sm:items-center sm:gap-4 sm:px-4"
                        >
                          <div>
                            <PersonSearchLink
                              name={member.actorName}
                              url={member.searchUrl}
                            />
                          </div>

                          <div className="flex flex-wrap items-center gap-2 text-sm text-slate-100">
                            <span>{member.characterName}</span>
                            {member.affiliationLabel && (
                              <span className="rounded border border-emerald-400/25 bg-emerald-950/60 px-2 py-0.5 font-mono text-[10px] tracking-wider text-emerald-300/90 uppercase">
                                {member.affiliationLabel}
                              </span>
                            )}
                          </div>
                        </li>
                      ))}
                    </ul>

                    {/* Dedicated Doctor Doom Information Panel inside VILLAINS */}
                    {activeCategory === 'VILLAINS' && <DoctorDoomPanel />}
                  </motion.div>
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div
                key="crew-panel"
                role="tabpanel"
                id="panel-crew"
                aria-labelledby="tab-crew"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: 'easeOut' }}
                className="p-4 sm:p-6 lg:p-8"
              >
                <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                  <div>
                    <h3 className="font-display text-lg font-bold tracking-[0.14em] text-slate-50 uppercase sm:text-xl">
                      PRODUCTION CREW
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      Direction, screenplay, production leadership, and original
                      score.
                    </p>
                  </div>
                  <span className="font-mono text-[11px] tracking-[0.16em] text-emerald-300/80 uppercase">
                    {CREW_MEMBERS.length} MEMBERS
                  </span>
                </div>

                {/* Desktop/Tablet Column Headers */}
                <div className="hidden grid-cols-2 border-b border-emerald-400/20 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-400 uppercase sm:grid">
                  <span>Name</span>
                  <span>Role</span>
                </div>

                <ul className="divide-y divide-white/[0.06]">
                  {CREW_MEMBERS.map((person) => (
                    <li
                      key={person.id}
                      className="grid grid-cols-1 gap-1.5 px-3 py-3.5 transition-colors duration-150 hover:bg-emerald-500/[0.04] sm:grid-cols-2 sm:items-center sm:gap-4 sm:px-4"
                    >
                      <div>
                        <PersonSearchLink
                          name={person.name}
                          url={person.searchUrl}
                        />
                      </div>
                      <div className="text-sm text-slate-200">
                        {person.role}
                      </div>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function DoctorDoomPanel() {
  const doom = VICTOR_VON_DOOM_DOSSIER;

  return (
    <motion.aside
      aria-label="Doctor Doom Character Dossier"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-6 overflow-hidden rounded-xl border border-emerald-400/30 bg-gradient-to-br from-[#0e1912]/95 via-[#070d09]/95 to-[#040705]/98 p-5 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_32px_rgba(16,185,129,0.12)] ring-1 ring-inset ring-white/[0.06] sm:p-6"
    >
      {/* Subtle metallic top accent line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"
      />

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-400/15 pb-4">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/35 bg-emerald-950/70 text-emerald-300">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <div>
            <span className="font-mono text-[10px] tracking-[0.22em] text-emerald-300/80 uppercase">
              Character Profile // Marvel Comics Canon
            </span>
            <h4 className="bg-gradient-to-r from-white via-emerald-200 to-emerald-400 bg-clip-text font-display text-xl font-extrabold tracking-[0.16em] text-transparent uppercase sm:text-2xl">
              {doom.heading}
            </h4>
          </div>
        </div>
      </div>

      {/* Key Dossier Facts */}
      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <DossierField label="Full Name" value={doom.fullName} />
        <DossierField label="Alias" value={doom.alias} />
        <DossierField label="Portrayed By" value={doom.portrayedBy} />
        <DossierField label="Affiliation" value={doom.affiliation} />
      </dl>

      {/* Comics Introduction */}
      <p className="mt-5 text-sm leading-relaxed text-slate-200/90">
        {doom.comicsOverview}
      </p>

      {/* Confirmed Film Status Distinction */}
      <p className="mt-4 rounded-lg border border-white/[0.08] bg-black/45 px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-emerald-300/85">
        {doom.filmStatusNote}
      </p>
    </motion.aside>
  );
}

function DossierField({ label, value }) {
  return (
    <div className="rounded-lg border border-white/[0.07] bg-black/45 px-3.5 py-2.5">
      <dt className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold text-slate-100">{value}</dd>
    </div>
  );
}

function PersonSearchLink({ name, url }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={`Search ${name}`}
      className="group inline-flex items-center gap-1.5 text-sm font-medium text-emerald-300/95 underline-offset-4 transition-colors duration-150 hover:text-emerald-200 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
    >
      <span>{name}</span>
      <ExternalLink className="h-3 w-3 opacity-45 transition-opacity duration-150 group-hover:opacity-100" />
    </a>
  );
}
