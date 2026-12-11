import { motion } from 'motion/react';
import { ArrowLeft, Construction } from 'lucide-react';
import { ROUTES } from '../config/site';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';

/**
 * Reusable placeholder view for upcoming routes wired into AppRouter.
 */
export function PlaceholderPage({ title, code, description }) {
  return (
    <Container className="py-20 sm:py-28">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mx-auto max-w-2xl rounded-2xl border border-border-subtle bg-surface/90 p-8 text-center sm:p-12"
      >
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-doom-500/35 bg-doom-900/50 text-doom-400">
          <Construction className="h-6 w-6" />
        </div>
        <p className="mt-5 font-mono text-xs tracking-[0.2em] text-doom-400 uppercase">
          {code} // Route Ready
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-wider text-text-primary uppercase sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-text-muted sm:text-base">
          {description}
        </p>
        <div className="mt-8 flex justify-center">
          <Button to={ROUTES.HOME} variant="secondary">
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Home</span>
          </Button>
        </div>
      </motion.div>
    </Container>
  );
}
