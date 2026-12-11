import { motion } from 'motion/react';
import { Calendar, Heart, Loader2, Trash2, User } from 'lucide-react';
import { cn } from '../../utils/cn';

function formatTheoryDate(isoString) {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return 'Just now';
  }
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Individual fan-theory card displaying title, content, author or Anonymous,
 * date posted, one-time Supabase like button, and admin-only DELETE button
 * when admin mode is unlocked.
 */
export function TheoryCard({
  theory,
  isLiked = false,
  isLiking = false,
  onLike,
  isAdminMode = false,
  onRequestDelete,
}) {
  const displayAuthor =
    theory.is_anonymous || !theory.author_name?.trim()
      ? 'Anonymous'
      : theory.author_name;

  const isDisabled = isLiked || isLiking;

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-gradient-to-b from-[#0b120e]/92 via-[#070b09]/94 to-[#050806]/96 p-5 shadow-[0_18px_46px_rgba(0,0,0,0.84),inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-md transition-colors duration-250 hover:border-emerald-400/30 sm:p-6"
    >
      <div>
        {/* Metadata Row: Author & Date */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-300">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300/95">
              <User className="h-3.5 w-3.5 text-emerald-400/80" />
              <span>{displayAuthor}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <Calendar className="h-3 w-3 text-slate-500" />
              <time dateTime={theory.created_at}>
                {formatTheoryDate(theory.created_at)}
              </time>
            </span>
          </div>
        </div>

        {/* Theory Title */}
        <h3 className="mt-4 font-display text-lg leading-snug font-bold tracking-[0.05em] text-slate-50 sm:text-xl">
          {theory.title}
        </h3>

        {/* Theory Content */}
        <p className="mt-3 text-sm leading-relaxed whitespace-pre-line text-slate-300/90 sm:text-[15px]">
          {theory.content}
        </p>
      </div>

      {/* Action Footer: Like Button (+ Admin-Only Delete) */}
      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.07] pt-3.5">
        <motion.button
          type="button"
          onClick={!isDisabled && onLike ? () => onLike(theory.id) : undefined}
          disabled={isDisabled}
          whileTap={!isDisabled ? { scale: 0.94 } : undefined}
          aria-pressed={isLiked}
          title={
            isLiked
              ? 'You have already liked this theory'
              : 'Like this theory'
          }
          aria-label={
            isLiked
              ? `Already liked "${theory.title}". Total likes: ${theory.likes_count}`
              : `Like "${theory.title}". Current likes: ${theory.likes_count}`
          }
          className={cn(
            'inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400',
            isLiked
              ? 'cursor-default border-emerald-400/55 bg-emerald-500/[0.18] text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.2)]'
              : isLiking
                ? 'cursor-wait border-emerald-400/35 bg-emerald-950/50 text-emerald-200/80'
                : 'cursor-pointer border-white/[0.1] bg-black/45 text-slate-300 hover:border-emerald-400/40 hover:text-emerald-200'
          )}
        >
          {isLiking ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-300" />
          ) : (
            <Heart
              className={cn(
                'h-3.5 w-3.5 transition-transform duration-200',
                isLiked ? 'scale-110 fill-emerald-300 text-emerald-300' : 'text-slate-400'
              )}
            />
          )}
          <span className="tabular-nums">{theory.likes_count}</span>
          {isLiked && (
            <span className="text-[10px] tracking-[0.14em] text-emerald-300/90 uppercase">
              Liked
            </span>
          )}
        </motion.button>

        {isAdminMode && onRequestDelete && (
          <button
            type="button"
            onClick={() => onRequestDelete(theory)}
            aria-label={`Delete theory "${theory.title}"`}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-400/35 bg-red-950/45 px-3 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-red-200 uppercase transition-colors duration-150 hover:border-red-300/75 hover:bg-red-900/65 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>DELETE</span>
          </button>
        )}
      </div>
    </motion.article>
  );
}
