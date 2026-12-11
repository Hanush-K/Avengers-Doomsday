import { useEffect, useState } from 'react';

/**
 * Tracks which section ID is currently active in the viewport based on scroll position.
 *
 * @param {string[]} sectionIds
 * @param {string} defaultId
 */
export function useActiveSection(sectionIds, defaultId = 'hero') {
  const [activeId, setActiveId] = useState(defaultId);

  useEffect(() => {
    const updateActive = () => {
      if (window.scrollY < 80) {
        setActiveId(defaultId);
        return;
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom && sectionIds.length > 0) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const threshold = window.innerHeight * 0.38;
      let current = defaultId;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id;
        }
      }

      setActiveId(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [sectionIds, defaultId]);

  return [activeId, setActiveId];
}
