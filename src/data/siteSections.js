import { ROUTES } from '../config/site';

export const PLANNED_SECTIONS = [
  {
    code: 'MOD-01',
    title: 'Characters & Dossiers',
    description:
      'Interactive roster profiles, multiversal variants, and Victor von Doom dossier placeholder.',
    path: ROUTES.CHARACTERS,
  },
  {
    code: 'MOD-02',
    title: 'Multiverse Chronicle',
    description:
      'Incursion timeline, narrative chapters, and saga connections leading into Doomsday.',
    path: ROUTES.CHRONICLE,
  },
  {
    code: 'MOD-03',
    title: 'Trailers & Media Vault',
    description:
      'High-resolution stills, teaser breakdowns, concept art, and theatrical release intel.',
    path: ROUTES.MEDIA,
  },
];
