import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ROUTES } from '../config/site';
import { ScrollToTop } from '../components/common/ScrollToTop';
import { Layout } from '../components/layout/Layout';
import { HomePage } from '../pages/HomePage';
import { PlaceholderPage } from '../pages/PlaceholderPage';
import { NotFoundPage } from '../pages/NotFoundPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Full-screen cinematic landing page without extra navbar clutter */}
        <Route path={ROUTES.HOME} element={<HomePage />} />

        {/* Future sub-pages */}
        <Route element={<Layout />}>
          <Route
            path={ROUTES.CHARACTERS}
            element={
              <PlaceholderPage
                code="MOD-01"
                title="Characters"
                description="Placeholder route for the Avengers: Doomsday character roster, dossiers, and actor credits."
              />
            }
          />
          <Route
            path={ROUTES.CHRONICLE}
            element={
              <PlaceholderPage
                code="MOD-02"
                title="Chronicle"
                description="Placeholder route for the Multiverse Saga lore, incursion timeline, and story chapters."
              />
            }
          />
          <Route
            path={ROUTES.MEDIA}
            element={
              <PlaceholderPage
                code="MOD-03"
                title="Media Vault"
                description="Placeholder route for official trailers, teasers, posters, and concept gallery."
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
