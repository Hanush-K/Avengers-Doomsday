import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

/**
 * Shared application shell wrapping all routed pages with Navbar and Footer.
 */
export function Layout() {
  return (
    <div className="relative flex min-h-dvh flex-col bg-tactical-grid">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
