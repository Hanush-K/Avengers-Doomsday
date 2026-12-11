import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, ROUTES } from '../../config/site';
import { useScrolled } from '../../hooks/useScrolled';
import { useActiveSection } from '../../hooks/useActiveSection';
import { cn } from '../../utils/cn';

const SECTION_IDS = NAV_ITEMS.map((item) => item.sectionId);

/**
 * Floating, sticky Doctor Doom-themed navigation interface.
 * Renders a dark metallic, frosted-glass pill on tablet/desktop and an
 * animated compact hamburger menu on mobile with strictly the 5 required links.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScrolled(24);
  const [activeId, setActiveId] = useActiveSection(SECTION_IDS, 'hero');
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile drawer on Escape key
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const scrollToSection = (sectionId) => {
    setActiveId(sectionId);
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);

    const performScroll = () => {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const targetEl = document.getElementById(sectionId);
      if (targetEl) {
        const navOffset = 88;
        const targetTop =
          targetEl.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
    };

    if (location.pathname !== ROUTES.HOME) {
      navigate(ROUTES.HOME);
      window.setTimeout(performScroll, 120);
      return;
    }

    if (wasMobileOpen) {
      // Allow the mobile drawer collapse to start before triggering smooth scroll
      window.setTimeout(performScroll, 60);
    } else {
      performScroll();
    }
  };

  const activeItem =
    NAV_ITEMS.find((item) => item.sectionId === activeId) ?? NAV_ITEMS[0];

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-x-0 top-3.5 z-50 flex justify-center px-3 sm:top-5 sm:px-6"
    >
      {/* Desktop & Tablet Floating Metallic Capsule */}
      <nav
        aria-label="Primary"
        className={cn(
          'pointer-events-auto relative hidden items-center gap-1 rounded-full border px-2 py-1.5 backdrop-blur-md transition-all duration-300 md:flex lg:gap-1.5 lg:px-2.5',
          scrolled
            ? 'border-emerald-400/30 bg-gradient-to-b from-[#131916]/95 via-[#090d0b]/95 to-[#050706]/98 shadow-[0_18px_46px_rgba(0,0,0,0.92),0_0_28px_rgba(16,185,129,0.12)] ring-1 ring-inset ring-white/[0.08]'
            : 'border-emerald-400/20 bg-gradient-to-b from-[#161d1a]/82 via-[#0a0f0c]/84 to-[#060807]/88 shadow-[0_14px_38px_rgba(0,0,0,0.82),0_0_22px_rgba(16,185,129,0.08)] ring-1 ring-inset ring-white/[0.06]'
        )}
      >
        {/* Subtle metallic top edge sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.sectionId;

          return (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              onClick={(event) => {
                event.preventDefault();
                scrollToSection(item.sectionId);
              }}
              aria-current={isActive ? 'location' : undefined}
              className={cn(
                'group relative rounded-full px-3.5 py-2 font-sans text-[11px] font-medium tracking-[0.16em] whitespace-nowrap uppercase transition-colors duration-250 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 lg:px-4 lg:text-xs lg:tracking-[0.18em]',
                isActive
                  ? 'text-emerald-200'
                  : 'text-slate-300/75 hover:text-emerald-100'
              )}
            >
              {/* Active pill backdrop */}
              {isActive && (
                <motion.span
                  layoutId="doom-nav-active-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full border border-emerald-400/30 bg-gradient-to-b from-emerald-500/[0.16] to-emerald-950/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_0_16px_rgba(16,185,129,0.16)]"
                />
              )}

              <span className="relative z-10">{item.label}</span>

              {/* Subtle emerald hover underline */}
              <span
                aria-hidden="true"
                className={cn(
                  'pointer-events-none absolute right-4 bottom-1 left-4 h-px origin-center bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent transition-transform duration-300',
                  isActive
                    ? 'scale-x-100 opacity-90'
                    : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-75'
                )}
              />
            </a>
          );
        })}
      </nav>

      {/* Mobile Compact Floating HUD & Hamburger Drawer */}
      <div
        className={cn(
          'pointer-events-auto relative w-full max-w-[380px] overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300 md:hidden',
          scrolled || mobileOpen
            ? 'border-emerald-400/30 bg-gradient-to-b from-[#131916]/95 via-[#090d0b]/96 to-[#050706]/98 shadow-[0_18px_44px_rgba(0,0,0,0.92),0_0_26px_rgba(16,185,129,0.12)] ring-1 ring-inset ring-white/[0.08]'
            : 'border-emerald-400/20 bg-gradient-to-b from-[#151c18]/85 via-[#0a0e0c]/88 to-[#060807]/92 shadow-[0_14px_34px_rgba(0,0,0,0.85),0_0_20px_rgba(16,185,129,0.08)] ring-1 ring-inset ring-white/[0.06]'
        )}
      >
        {/* Top metallic sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <div className="flex items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]"
            />
            <span className="font-sans text-[11px] font-semibold tracking-[0.18em] text-slate-100 uppercase">
              {activeItem.label}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="doom-mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-emerald-400/20 bg-black/50 text-slate-200 transition-colors hover:border-emerald-400/45 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {mobileOpen && (
            <motion.nav
              id="doom-mobile-nav"
              aria-label="Mobile"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/[0.08]"
            >
              <div className="flex flex-col gap-1 p-2">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.sectionId;

                  return (
                    <motion.a
                      key={item.sectionId}
                      href={`#${item.sectionId}`}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.18, delay: idx * 0.03 }}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollToSection(item.sectionId);
                      }}
                      aria-current={isActive ? 'location' : undefined}
                      className={cn(
                        'relative flex items-center justify-between rounded-xl px-3.5 py-2.5 font-sans text-xs font-medium tracking-[0.16em] uppercase transition-colors',
                        isActive
                          ? 'border border-emerald-400/25 bg-emerald-500/[0.12] text-emerald-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                          : 'text-slate-300/80 hover:bg-white/[0.04] hover:text-emerald-100'
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]"
                        />
                      )}
                    </motion.a>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
