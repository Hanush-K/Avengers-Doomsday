import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../../utils/cn';

const VARIANT_STYLES = {
  primary:
    'bg-doom-500 text-obsidian font-semibold hover:bg-doom-400 shadow-[0_0_24px_rgba(22,163,74,0.35)] border border-doom-400/50',
  secondary:
    'bg-surface-elevated text-text-primary border border-border-subtle hover:border-doom-500/60 hover:bg-surface',
  ghost:
    'bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/5 border border-transparent',
};

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-base',
};

/**
 * Reusable interactive button supporting both native buttons and React Router links.
 */
export function Button({
  children,
  to,
  variant = 'primary',
  size = 'md',
  className,
  ...props
}) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-lg tracking-wide transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-doom-400 cursor-pointer',
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className
  );

  if (to) {
    return (
      <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
        <Link to={to} className={classes} {...props}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.98 }}
      className={classes}
      {...props}
    >
      {children}
    </motion.button>
  );
}
