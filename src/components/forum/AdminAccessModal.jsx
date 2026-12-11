import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AlertCircle, Eye, EyeOff, KeyRound, Loader2, Lock, X } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * Centered modal for verifying the admin password server-side via the Edge Function.
 * Never persists the entered password to localStorage or sessionStorage.
 */
export function AdminAccessModal({ isOpen, onClose, onVerifyPassword }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);

  const handleClose = () => {
    if (isVerifying) return;
    setPassword('');
    setShowPassword(false);
    setError('');
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !isVerifying) {
        setPassword('');
        setShowPassword(false);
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
  }, [isOpen, isVerifying, onClose]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isVerifying) return;

    if (!password.trim()) {
      setError('Please enter the admin password.');
      return;
    }

    setError('');
    setIsVerifying(true);

    try {
      await onVerifyPassword(password);
      setPassword('');
      setShowPassword(false);
      setError('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Incorrect admin password. Please try again.'
      );
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-access-title"
          aria-describedby="admin-access-desc"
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
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-emerald-400/35 bg-gradient-to-b from-[#0d1510]/98 via-[#070b09]/98 to-[#050706]/99 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.95),0_0_40px_rgba(16,185,129,0.16)] ring-1 ring-inset ring-white/[0.08] sm:p-6"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-300/60 to-transparent"
            />

            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-emerald-300/85 uppercase">
                  <Lock className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Restricted Authorization</span>
                </div>
                <h3
                  id="admin-access-title"
                  className="mt-1.5 bg-gradient-to-r from-white via-emerald-100 to-emerald-400 bg-clip-text font-display text-xl font-extrabold tracking-[0.14em] text-transparent uppercase"
                >
                  ADMIN ACCESS
                </h3>
                <p
                  id="admin-access-desc"
                  className="mt-1 text-xs text-slate-300/85"
                >
                  Enter the admin password to unlock theory moderation for this
                  session.
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                disabled={isVerifying}
                aria-label="Close admin access modal"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-black/50 text-slate-400 transition-colors hover:border-emerald-400/40 hover:text-emerald-200 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-400/40 bg-red-950/60 px-3.5 py-2.5 text-xs text-red-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="admin-password-input"
                  className="block font-mono text-[11px] font-semibold tracking-[0.18em] text-slate-300 uppercase"
                >
                  ADMIN PASSWORD
                </label>
                <div className="relative mt-2">
                  <input
                    id="admin-password-input"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    disabled={isVerifying}
                    autoComplete="current-password"
                    placeholder="Enter admin password..."
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError('');
                    }}
                    className={cn(
                      'w-full rounded-lg border bg-black/55 py-2.5 pr-10 pl-3.5 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-400/50 disabled:opacity-60',
                      error
                        ? 'border-red-400/60'
                        : 'border-white/[0.12] focus:border-emerald-400/60'
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 flex cursor-pointer items-center px-3 text-slate-400 hover:text-emerald-200"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-2.5 border-t border-white/[0.08] pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isVerifying}
                  className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-white/[0.12] bg-black/50 px-4 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] text-slate-300 uppercase transition-colors hover:border-white/25 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  CANCEL
                </button>

                <motion.button
                  type="submit"
                  disabled={isVerifying}
                  whileHover={isVerifying ? undefined : { y: -1 }}
                  whileTap={isVerifying ? undefined : { scale: 0.98 }}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-emerald-400/55 bg-gradient-to-b from-emerald-800/90 to-emerald-950 px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] text-emerald-100 uppercase shadow-[0_8px_24px_rgba(0,0,0,0.75),0_0_20px_rgba(16,185,129,0.22)] transition-colors hover:border-emerald-300 hover:from-emerald-700/90 hover:to-emerald-900 hover:text-white disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isVerifying ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>VERIFYING...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="h-3.5 w-3.5" />
                      <span>UNLOCK ADMIN ACCESS</span>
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
