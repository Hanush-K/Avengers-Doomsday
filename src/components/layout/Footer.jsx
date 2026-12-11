import { Link } from 'react-router-dom';
import { NAV_LINKS, SITE_CONFIG } from '../../config/site';
import { Container } from '../common/Container';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-surface/70 py-10">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-base font-bold tracking-[0.16em] text-text-primary">
              {SITE_CONFIG.name}
            </p>
            <p className="mt-1 font-mono text-xs text-text-muted">
              {SITE_CONFIG.classificationCode}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm text-text-muted transition-colors hover:text-doom-300"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-border-subtle pt-6 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} {SITE_CONFIG.name}. Project Scaffold.</p>
          <p className="font-mono text-[11px] text-text-muted/80">
            React + Vite + Tailwind CSS + Motion
          </p>
        </div>
      </Container>
    </footer>
  );
}
