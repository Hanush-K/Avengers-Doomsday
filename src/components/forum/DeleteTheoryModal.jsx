import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, AlertTriangle, Loader2, Trash2, X } from 'lucide-react';

/**
 * Confirmation modal before invoking the `admin-delete-theory` Edge Function.
 */
export function DeleteTheoryModal({ theory, onClose, onConfirmDelete }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState('');

  const isOpen = Boolean(theory);

  const handleClose = () => {
    if (isDeleting) return;
    setError('');
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isDeleting) {
        setError('');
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
  }, [isOpen, isDeleting, onClose]);

  const handleConfirm = async () => {
    if (!theory || isDeleting) return;
    setError('');
    setIsDeleting(true);

    try {
      await onConfirmDelete(theory);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to delete this theory right now.'
      );
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-theory-title"
          aria-describedby="delete-theory-desc"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-red-400/35 bg-gradient-to-b from-[#140d0e]/98 via-[#0a0707]/98 to-[#050505]/99 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.95),0_0_36px_rgba(239,68,68,0.14)] ring-1 ring-inset ring-white/[0.08] sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-400/35 bg-red-950/60 text-red-300">
                  <AlertTriangle className="h-4 w-4" />
                </span>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-red-300/85 uppercase">
                    Admin Moderation
                  </span>
                  <h3
                    id="delete-theory-title"
                    className="font-display text-lg font-bold tracking-[0.1em] text-slate-50 uppercase"
                  >
                    DELETE THEORY
                  </h3>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                disabled={isDeleting}
                aria-label="Close delete confirmation"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-slate-400 transition-colors hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <p
                id="delete-theory-desc"
                className="text-sm leading-relaxed text-slate-300"
              >
                Are you sure you want to permanently delete this theory and its
                associated likes?
              </p>

              <div className="rounded-xl border border-white/[0.08] bg-black/50 px-3.5 py-2.5">
                <p className="font-display text-sm font-semibold text-slate-100">
                  {theory.title}
                </p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/60 px-3.5 py-2.5 text-xs text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-col-reverse gap-2.5 border-t border-white/[0.08] pt-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleClose}
                disabled={isDeleting}
                className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/[0.12] bg-black/50 px-4 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] text-slate-300 uppercase transition-colors hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
              >
                CANCEL
              </button>

              <button
                type="button"
                onClick={handleConfirm}
                disabled={isDeleting}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-red-400/55 bg-gradient-to-b from-red-800/90 to-red-950 px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] text-red-100 uppercase shadow-[0_8px_22px_rgba(0,0,0,0.75)] transition-colors hover:border-red-300 hover:from-red-700/90 hover:to-red-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isDeleting ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>DELETING...</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>CONFIRM DELETE</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
