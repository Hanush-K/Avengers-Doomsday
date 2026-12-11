import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Loader2, Send, Shield, X } from 'lucide-react';
import { FORUM_CONFIG } from '../../data/doomsForum';
import { cn } from '../../utils/cn';

const INITIAL_FORM = {
  authorName: '',
  postAnonymously: false,
  title: '',
  content: '',
};

/**
 * Centered Doctor Doom-themed modal for submitting a new fan theory to Supabase.
 * Contains strictly the 3 required field groups (POST AS, THEORY TITLE, YOUR THEORY)
 * with validation, submission loading state, and error handling.
 */
export function SubmitTheoryModal({ isOpen, onClose, onSubmitTheory }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const resetAndClose = () => {
    if (isSubmitting) return;
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmitError('');
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isSubmitting) {
        setForm(INITIAL_FORM);
        setErrors({});
        setSubmitError('');
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, isSubmitting, onClose]);

  const validate = () => {
    const nextErrors = {};
    const trimmedName = form.authorName.trim();
    const trimmedTitle = form.title.trim();
    const trimmedContent = form.content.trim();

    if (!form.postAnonymously) {
      if (!trimmedName) {
        nextErrors.authorName = 'Please enter your name or choose Post Anonymously.';
      } else if (trimmedName.length > FORUM_CONFIG.limits.nameMax) {
        nextErrors.authorName = `Name cannot exceed ${FORUM_CONFIG.limits.nameMax} characters.`;
      }
    }

    if (!trimmedTitle) {
      nextErrors.title = 'Please enter a theory title.';
    } else if (trimmedTitle.length > FORUM_CONFIG.limits.titleMax) {
      nextErrors.title = `Title cannot exceed ${FORUM_CONFIG.limits.titleMax} characters.`;
    }

    if (!trimmedContent) {
      nextErrors.content = 'Please write your theory before submitting.';
    } else if (trimmedContent.length > FORUM_CONFIG.limits.contentMax) {
      nextErrors.content = `Theory cannot exceed ${FORUM_CONFIG.limits.contentMax} characters.`;
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSubmitting || !validate()) return;

    setSubmitError('');
    setIsSubmitting(true);

    try {
      await onSubmitTheory({
        authorName: form.postAnonymously ? null : form.authorName.trim(),
        isAnonymous: form.postAnonymously,
        title: form.title.trim(),
        content: form.content.trim(),
      });

      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your theory right now. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-theory-modal-title"
          aria-describedby="submit-theory-modal-subtitle"
        >
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={resetAndClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-emerald-400/35 bg-gradient-to-b from-[#0d1510]/98 via-[#070b09]/98 to-[#050706]/99 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.95),0_0_40px_rgba(16,185,129,0.16)] ring-1 ring-inset ring-white/[0.08] sm:p-7"
          >
            {/* Top metallic emerald highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"
            />

            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-emerald-300/85 uppercase">
                  <Shield className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Doom&apos;s Forum Transmission</span>
                </div>
                <h3
                  id="submit-theory-modal-title"
                  className="mt-1.5 bg-gradient-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text font-display text-xl font-extrabold tracking-[0.14em] text-transparent uppercase sm:text-2xl"
                >
                  SUBMIT YOUR THEORY
                </h3>
                <p
                  id="submit-theory-modal-subtitle"
                  className="mt-1 text-xs text-slate-300/85 sm:text-sm"
                >
                  Share your vision of what lies ahead.
                </p>
              </div>

              <button
                type="button"
                onClick={resetAndClose}
                disabled={isSubmitting}
                aria-label="Close submission modal"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-slate-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-200 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Submission Error Alert */}
            {submitError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/60 px-3.5 py-2.5 text-xs text-red-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
              {/* FORM FIELD 1 – POST AS */}
              <div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
                  <div>
                    <label
                      htmlFor="theory-author-name"
                      className="block font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-300 uppercase"
                    >
                      YOUR NAME
                    </label>
                    <input
                      id="theory-author-name"
                      type="text"
                      value={form.authorName}
                      disabled={form.postAnonymously || isSubmitting}
                      maxLength={FORUM_CONFIG.limits.nameMax}
                      placeholder={
                        form.postAnonymously
                          ? 'Posting as Anonymous'
                          : 'Enter your name...'
                      }
                      onChange={(e) => {
                        setForm((prev) => ({
                          ...prev,
                          authorName: e.target.value,
                        }));
                        if (errors.authorName) {
                          setErrors((prev) => ({ ...prev, authorName: undefined }));
                        }
                      }}
                      className={cn(
                        'mt-2 w-full rounded-lg border bg-black/55 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400/50',
                        form.postAnonymously || isSubmitting
                          ? 'cursor-not-allowed border-white/[0.06] opacity-50'
                          : errors.authorName
                            ? 'border-red-400/60'
                            : 'border-white/[0.12] focus:border-emerald-400/60'
                      )}
                    />
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2.5 rounded-lg border border-white/[0.1] bg-black/45 px-3.5 py-2.5 select-none transition-colors hover:border-emerald-400/35 sm:h-[42px]">
                    <input
                      type="checkbox"
                      checked={form.postAnonymously}
                      disabled={isSubmitting}
                      onChange={(e) => {
                        const checked = e.target.checked;
                        setForm((prev) => ({
                          ...prev,
                          postAnonymously: checked,
                        }));
                        if (checked && errors.authorName) {
                          setErrors((prev) => ({ ...prev, authorName: undefined }));
                        }
                      }}
                      className="h-4 w-4 cursor-pointer accent-emerald-500"
                    />
                    <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-emerald-200/90 uppercase">
                      POST ANONYMOUSLY
                    </span>
                  </label>
                </div>

                {errors.authorName && (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.authorName}
                  </p>
                )}
              </div>

              {/* FORM FIELD 2 – THEORY TITLE */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="theory-title"
                    className="block font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-300 uppercase"
                  >
                    THEORY TITLE
                  </label>
                  <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                    {form.title.length} / {FORUM_CONFIG.limits.titleMax}
                  </span>
                </div>
                <input
                  id="theory-title"
                  type="text"
                  required
                  disabled={isSubmitting}
                  value={form.title}
                  maxLength={FORUM_CONFIG.limits.titleMax}
                  placeholder="Give your theory a short, interesting title..."
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, title: e.target.value }));
                    if (errors.title) {
                      setErrors((prev) => ({ ...prev, title: undefined }));
                    }
                  }}
                  className={cn(
                    'mt-2 w-full rounded-lg border bg-black/55 px-3.5 py-2.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400/50 disabled:opacity-60',
                    errors.title
                      ? 'border-red-400/60'
                      : 'border-white/[0.12] focus:border-emerald-400/60'
                  )}
                />
                {errors.title && (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.title}
                  </p>
                )}
              </div>

              {/* FORM FIELD 3 – YOUR THEORY */}
              <div>
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="theory-content"
                    className="block font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-300 uppercase"
                  >
                    YOUR THEORY
                  </label>
                  <span className="font-mono text-[10px] text-slate-400 tabular-nums">
                    {form.content.length} / {FORUM_CONFIG.limits.contentMax}
                  </span>
                </div>
                <textarea
                  id="theory-content"
                  required
                  disabled={isSubmitting}
                  rows={5}
                  value={form.content}
                  maxLength={FORUM_CONFIG.limits.contentMax}
                  placeholder="Share your thoughts, predictions and theories about Doctor Doom, the Avengers, the X-Men and the Multiverse..."
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, content: e.target.value }));
                    if (errors.content) {
                      setErrors((prev) => ({ ...prev, content: undefined }));
                    }
                  }}
                  className={cn(
                    'mt-2 w-full resize-y rounded-lg border bg-black/55 px-3.5 py-3 text-sm leading-relaxed text-slate-100 placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400/50 disabled:opacity-60',
                    errors.content
                      ? 'border-red-400/60'
                      : 'border-white/[0.12] focus:border-emerald-400/60'
                  )}
                />
                {errors.content && (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {errors.content}
                  </p>
                )}
              </div>

              {/* Modal Action Buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={resetAndClose}
                  disabled={isSubmitting}
                  className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/[0.12] bg-black/50 px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] text-slate-300 uppercase transition-colors hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  CANCEL
                </button>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileHover={isSubmitting ? undefined : { y: -1 }}
                  whileTap={isSubmitting ? undefined : { scale: 0.98 }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-emerald-400/55 bg-gradient-to-b from-emerald-800/90 to-emerald-950 px-6 py-2.5 font-sans text-xs font-semibold tracking-[0.18em] text-emerald-100 uppercase shadow-[0_8px_24px_rgba(0,0,0,0.75),0_0_20px_rgba(16,185,129,0.22)] transition-colors hover:border-emerald-300 hover:from-emerald-700/90 hover:to-emerald-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>SUBMITTING...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>SUBMIT THEORY</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
