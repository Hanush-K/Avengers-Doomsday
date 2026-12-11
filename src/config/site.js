export const ROUTES = {
  HOME: '/',
  CHARACTERS: '/characters',
  CHRONICLE: '/chronicle',
  MEDIA: '/media',
};

export const SITE_CONFIG = {
  name: 'Avengers: Doomsday',
  shortTitle: 'DOOMSDAY',
  tagline: 'The Multiverse Converges',
  classificationCode: 'EARTH-199999 // INCURSION WATCH',
};

/**
 * Exact primary navigation items in required display order.
 */
export const NAV_ITEMS = [
  { label: 'HOME', sectionId: 'hero' },
  { label: 'ROAD TO DOOMSDAY', sectionId: 'road-to-doomsday' },
  { label: 'CAST & CREW', sectionId: 'cast-crew' },
  { label: 'OFFICIAL LINKS', sectionId: 'official-links' },
  { label: "DOOM'S FORUM", sectionId: 'dooms-forum' },
];

// Kept for existing placeholder sub-route compatibility
export const NAV_LINKS = NAV_ITEMS.map((item) => ({
  label: item.label,
  path: item.sectionId === 'hero' ? ROUTES.HOME : `/#${item.sectionId}`,
}));
