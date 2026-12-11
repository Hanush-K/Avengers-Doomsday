import { AlertTriangle, ArrowLeft } from 'lucide-react';
import { ROUTES } from '../config/site';
import { Container } from '../components/common/Container';
import { Button } from '../components/common/Button';

export function NotFoundPage() {
  return (
    <Container className="py-24 sm:py-32">
      <div className="mx-auto max-w-lg text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-gold-accent/40 bg-gold-accent/10 text-gold-accent">
          <AlertTriangle className="h-7 w-7" />
        </div>
        <p className="mt-6 font-mono text-xs tracking-[0.22em] text-gold-accent uppercase">
          Error 404 // Timeline Not Found
        </p>
        <h1 className="mt-2 text-3xl font-bold text-text-primary sm:text-4xl">
          Reality Branch Missing
        </h1>
        <p className="mt-3 text-sm text-text-muted sm:text-base">
          The requested sector does not exist on this timeline. Return to the main
          command center.
        </p>
        <div className="mt-8 flex justify-center">
          <Button to={ROUTES.HOME}>
            <ArrowLeft className="h-4 w-4" />
            <span>Return Home</span>
          </Button>
        </div>
      </div>
    </Container>
  );
}
