import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Lock,
  Plus,
  RefreshCw,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FORUM_CONFIG, FORUM_SORT_OPTIONS } from '../../data/doomsForum';
import {
  createTheory,
  deleteTheoryAsAdmin,
  fetchTheoriesWithLikes,
  likeTheory,
  verifyAdminPassword,
} from '../../services/forumService';
import { getOrCreateBrowserId } from '../../utils/browserId';
import { SectionDoomBackdrop } from '../common/SectionDoomBackdrop';
import { TheoryCard } from './TheoryCard';
import { SubmitTheoryModal } from './SubmitTheoryModal';
import { AdminAccessModal } from './AdminAccessModal';
import { DeleteTheoryModal } from './DeleteTheoryModal';
import { cn } from '../../utils/cn';

/**
 * Doom's Forum section powered by Supabase (`theories` + `theory_likes`),
 * supporting persistent one-time browser likes, real-time feed refresh after
 * submission, Most Liked / Newest sorting, and memory-only admin deletion via
 * the `admin-delete-theory` Edge Function.
 */
export function DoomsForumSection() {
  const [browserId] = useState(() => getOrCreateBrowserId());
  const [theories, setTheories] = useState([]);
  const [likedIds, setLikedIds] = useState(() => new Set());
  const [likingIds, setLikingIds] = useState(() => new Set());
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [actionNotice, setActionNotice] = useState(null);
  const [sortBy, setSortBy] = useState('most-liked');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showSuccessBanner, setShowSuccessBanner] = useState(false);

  // Admin state kept strictly in React memory (never persisted to storage)
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [theoryToDelete, setTheoryToDelete] = useState(null);

  const isAdminMode = Boolean(adminPassword);

  const loadTheories = useCallback(
    async ({ showSpinner = true } = {}) => {
      if (showSpinner) {
        setIsLoading(true);
      }
      setFetchError('');

      try {
        const { theories: records, likedTheoryIds } =
          await fetchTheoriesWithLikes(browserId);
        setTheories(records);
        setLikedIds(likedTheoryIds);
      } catch (err) {
        setTheories([]);
        setLikedIds(new Set());
        setFetchError(
          err instanceof Error
            ? err.message
            : 'Unable to load theories from Supabase right now.'
        );
      } finally {
        if (showSpinner) {
          setIsLoading(false);
        }
      }
    },
    [browserId]
  );

  useEffect(() => {
    loadTheories({ showSpinner: true });
  }, [loadTheories]);

  useEffect(() => {
    if (!showSuccessBanner) return undefined;
    const timer = window.setTimeout(() => {
      setShowSuccessBanner(false);
    }, 6000);
    return () => window.clearTimeout(timer);
  }, [showSuccessBanner]);

  useEffect(() => {
    if (!actionNotice) return undefined;
    const timer = window.setTimeout(() => {
      setActionNotice(null);
    }, 5500);
    return () => window.clearTimeout(timer);
  }, [actionNotice]);

  const sortedTheories = useMemo(() => {
    return [...theories].sort((a, b) => {
      if (sortBy === 'newest') {
        return Date.parse(b.created_at) - Date.parse(a.created_at);
      }
      // Default: Most Liked (tie-break by newest)
      if (b.likes_count !== a.likes_count) {
        return b.likes_count - a.likes_count;
      }
      return Date.parse(b.created_at) - Date.parse(a.created_at);
    });
  }, [theories, sortBy]);

  const handleSubmitTheory = async ({ authorName, isAnonymous, title, content }) => {
    await createTheory({ authorName, isAnonymous, title, content });
    await loadTheories({ showSpinner: false });
    setIsModalOpen(false);
    setShowSuccessBanner(true);
  };

  const handleLikeTheory = async (theoryId) => {
    if (likedIds.has(theoryId) || likingIds.has(theoryId)) {
      if (likedIds.has(theoryId)) {
        setActionNotice({
          type: 'info',
          message: 'You have already liked this theory.',
        });
      }
      return;
    }

    setActionNotice(null);
    setLikingIds((prev) => {
      const next = new Set(prev);
      next.add(theoryId);
      return next;
    });

    try {
      const result = await likeTheory({ theoryId, browserId });

      setLikedIds((prev) => {
        const next = new Set(prev);
        next.add(theoryId);
        return next;
      });

      if (result.status === 'inserted') {
        setTheories((prev) =>
          prev.map((item) =>
            item.id === theoryId
              ? { ...item, likes_count: item.likes_count + 1 }
              : item
          )
        );
      } else if (result.status === 'duplicate') {
        setActionNotice({
          type: 'info',
          message: 'You have already liked this theory.',
        });
        await loadTheories({ showSpinner: false });
      }
    } catch (err) {
      setActionNotice({
        type: 'error',
        message:
          err instanceof Error
            ? err.message
            : 'Unable to submit your like right now. Please try again.',
      });
    } finally {
      setLikingIds((prev) => {
        const next = new Set(prev);
        next.delete(theoryId);
        return next;
      });
    }
  };

  const handleVerifyAdmin = async (enteredPassword) => {
    await verifyAdminPassword(enteredPassword);
    setAdminPassword(enteredPassword);
    setIsAdminModalOpen(false);
    setActionNotice({
      type: 'success',
      message: 'ADMIN MODE ACTIVE — Theory moderation unlocked for this session.',
    });
  };

  const handleConfirmDelete = async (theory) => {
    try {
      await deleteTheoryAsAdmin({
        theoryId: theory.id,
        adminPassword,
      });

      setTheories((prev) => prev.filter((item) => item.id !== theory.id));
      setLikedIds((prev) => {
        if (!prev.has(theory.id)) return prev;
        const next = new Set(prev);
        next.delete(theory.id);
        return next;
      });
      setTheoryToDelete(null);
      setActionNotice({
        type: 'success',
        message: 'THEORY DELETED SUCCESSFULLY.',
      });
    } catch (err) {
      if (err?.status === 401 || err?.status === 403) {
        setAdminPassword('');
        setTheoryToDelete(null);
        setActionNotice({
          type: 'error',
          message:
            err.message || 'Admin authorization failed. Admin mode reset.',
        });
        return;
      }
      throw err;
    }
  };

  return (
    <section
      id="dooms-forum"
      aria-label="Doom's Forum"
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
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-12"
        >
          <span className="inline-flex items-center rounded-full border border-emerald-400/30 bg-emerald-950/60 px-3.5 py-1 font-mono text-[10px] tracking-[0.26em] text-emerald-300 uppercase sm:text-[11px]">
            {FORUM_CONFIG.eyebrow}
          </span>
          <h2 className="mt-4 bg-gradient-to-b from-white via-slate-200 to-emerald-400 bg-clip-text font-display text-3xl font-extrabold tracking-[0.16em] text-transparent uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-4xl lg:text-5xl">
            {FORUM_CONFIG.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-300/85 sm:text-base">
            {FORUM_CONFIG.subtitle}
          </p>
        </motion.header>

        {/* Top Action Bar: Prominent SUBMIT YOUR THEORY + Total Count + Sorting */}
        <div className="mb-6 rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0b120e]/92 via-[#070b09]/94 to-[#050806]/96 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-white/[0.05] backdrop-blur-md sm:p-5">
          <div className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center">
            <motion.button
              type="button"
              onClick={() => setIsModalOpen(true)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-emerald-400/55 bg-gradient-to-b from-emerald-800/90 to-emerald-950 px-6 py-3 font-sans text-xs font-semibold tracking-[0.2em] text-emerald-100 uppercase shadow-[0_10px_28px_rgba(0,0,0,0.75),0_0_24px_rgba(16,185,129,0.22)] transition-colors duration-200 hover:border-emerald-300 hover:from-emerald-700/90 hover:to-emerald-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:text-sm"
            >
              <Plus className="h-4 w-4" />
              <span>SUBMIT YOUR THEORY</span>
            </motion.button>

            <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
              <span
                data-testid="forum-theory-count"
                className="font-mono text-xs tracking-[0.16em] text-emerald-300/90 uppercase"
              >
                {theories.length}{' '}
                {theories.length === 1 ? 'THEORY' : 'THEORIES'}
              </span>

              {/* Sort Selector */}
              <div
                role="group"
                aria-label="Sort theories"
                className="inline-flex rounded-lg border border-white/[0.1] bg-black/50 p-1"
              >
                {FORUM_SORT_OPTIONS.map((option) => {
                  const isActive = sortBy === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSortBy(option.id)}
                      className={cn(
                        'cursor-pointer rounded-md px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.12em] uppercase transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-emerald-400',
                        isActive
                          ? 'bg-emerald-500/20 text-emerald-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                          : 'text-slate-400 hover:text-slate-200'
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Submission Success Notification */}
        <AnimatePresence>
          {showSuccessBanner && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-emerald-400/45 bg-emerald-950/80 px-4 py-3 text-emerald-100 shadow-[0_0_24px_rgba(16,185,129,0.18)] backdrop-blur-md"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                <span className="font-mono text-xs font-semibold tracking-[0.16em] uppercase sm:text-sm">
                  {FORUM_CONFIG.successMessage}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowSuccessBanner(false)}
                aria-label="Dismiss notification"
                className="cursor-pointer rounded p-1 text-emerald-300/80 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Action Notice / Error Feedback (Likes & Admin Moderation) */}
        <AnimatePresence>
          {actionNotice && (
            <motion.div
              role={actionNotice.type === 'error' ? 'alert' : 'status'}
              aria-live="polite"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className={cn(
                'mb-6 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs backdrop-blur-md sm:text-sm',
                actionNotice.type === 'error'
                  ? 'border-red-400/45 bg-red-950/60 text-red-100'
                  : 'border-emerald-400/40 bg-emerald-950/70 text-emerald-100'
              )}
            >
              <div className="flex items-center gap-2.5">
                {actionNotice.type === 'success' ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                ) : (
                  <AlertCircle
                    className={cn(
                      'h-4 w-4 shrink-0',
                      actionNotice.type === 'error'
                        ? 'text-red-300'
                        : 'text-emerald-300'
                    )}
                  />
                )}
                <span>{actionNotice.message}</span>
              </div>
              <button
                type="button"
                onClick={() => setActionNotice(null)}
                aria-label="Dismiss notice"
                className="cursor-pointer rounded p-1 opacity-75 transition-opacity hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading, Error, Empty, or Database Theory Feed */}
        {isLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/[0.08] bg-black/55 px-6 py-14 text-center backdrop-blur-md"
          >
            <Loader2 className="h-7 w-7 animate-spin text-emerald-400" />
            <p className="font-mono text-xs tracking-[0.18em] text-emerald-200/90 uppercase">
              Loading community theories...
            </p>
          </div>
        ) : fetchError ? (
          <div
            role="alert"
            className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-red-400/35 bg-red-950/35 px-6 py-12 text-center backdrop-blur-md"
          >
            <AlertTriangle className="h-7 w-7 text-red-400" />
            <div className="max-w-md space-y-1.5">
              <p className="font-display text-base font-bold tracking-[0.08em] text-red-100 uppercase">
                Unable to Reach Doom&apos;s Forum
              </p>
              <p className="text-xs leading-relaxed text-red-200/85 sm:text-sm">
                {fetchError}
              </p>
            </div>
            <button
              type="button"
              onClick={() => loadTheories({ showSpinner: true })}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-emerald-400/45 bg-black/60 px-4 py-2 font-mono text-xs font-medium tracking-[0.14em] text-emerald-200 uppercase transition-colors hover:border-emerald-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : sortedTheories.length > 0 ? (
          <div className="grid grid-cols-1 gap-5">
            {sortedTheories.map((theory) => (
              <TheoryCard
                key={theory.id}
                theory={theory}
                isLiked={likedIds.has(theory.id)}
                isLiking={likingIds.has(theory.id)}
                onLike={handleLikeTheory}
                isAdminMode={isAdminMode}
                onRequestDelete={(selected) => setTheoryToDelete(selected)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/[0.08] bg-black/55 px-6 py-12 text-center backdrop-blur-md">
            <p className="font-display text-base font-bold tracking-[0.08em] text-slate-100 uppercase">
              No Transmissions Yet
            </p>
            <p className="mt-2 text-sm text-slate-300/85">
              Be the first to share your theory about Avengers: Doomsday.
            </p>
          </div>
        )}

        {/* Discreet Admin Access Footer Link / Active Indicator */}
        <div className="mt-10 flex items-center justify-center border-t border-white/[0.06] pt-6">
          {isAdminMode ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-950/70 px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-emerald-300 uppercase shadow-[0_0_16px_rgba(16,185,129,0.16)]">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                <span>ADMIN MODE ACTIVE</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setAdminPassword('');
                  setTheoryToDelete(null);
                }}
                className="cursor-pointer font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase underline-offset-4 transition-colors hover:text-slate-200 hover:underline"
              >
                LOCK ADMIN
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setIsAdminModalOpen(true)}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-[11px] tracking-[0.18em] text-slate-500 uppercase transition-colors hover:text-emerald-300/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
            >
              <Lock className="h-3 w-3" />
              <span>ADMIN ACCESS</span>
            </button>
          )}
        </div>
      </div>

      {/* Submit Theory Modal */}
      <SubmitTheoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitTheory={handleSubmitTheory}
      />

      {/* Admin Access Modal */}
      <AdminAccessModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onVerifyPassword={handleVerifyAdmin}
      />

      {/* Delete Confirmation Modal */}
      <DeleteTheoryModal
        theory={theoryToDelete}
        onClose={() => setTheoryToDelete(null)}
        onConfirmDelete={handleConfirmDelete}
      />
    </section>
  );
}
