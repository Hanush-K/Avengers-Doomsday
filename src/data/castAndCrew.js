function wikiSearchUrl(name) {
  return `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(name)}`;
}

function googleSearchUrl(query) {
  return `https://www.google.com/search?q=${encodeURIComponent(query)}`;
}

export const CAST_CATEGORIES = [
  {
    id: 'VILLAINS',
    label: 'VILLAINS',
    description: 'Victor von Doom — the central antagonist of Avengers: Doomsday.',
  },
  {
    id: 'AVENGERS & MCU',
    label: 'AVENGERS & MCU',
    description: 'Core Earth-616 Avengers and allied MCU heroes.',
  },
  {
    id: 'X-MEN',
    label: 'X-MEN',
    description: 'Mutant icons from the classic X-Men cinematic lineage.',
  },
  {
    id: 'FANTASTIC FOUR',
    label: 'FANTASTIC FOUR',
    description: "Marvel's First Family joining the ensemble.",
  },
  {
    id: 'THUNDERBOLTS',
    label: 'THUNDERBOLTS',
    description: 'Members of the Thunderbolts* tactical roster.',
  },
  {
    id: 'MULTIVERSE',
    label: 'MULTIVERSE',
    description: 'Multiversal and realm-spanning MCU figures.',
  },
];

/**
 * Established Marvel Comics dossier & confirmed casting details for Doctor Doom
 * (strictly separated from unconfirmed Avengers: Doomsday plot speculation).
 */
export const VICTOR_VON_DOOM_DOSSIER = {
  heading: 'VICTOR VON DOOM',
  fullName: 'Victor von Doom',
  alias: 'Doctor Doom',
  portrayedBy: 'Robert Downey Jr.',
  affiliation: 'Fantastic Four / Marvel Comics antagonist',
  comicsOverview:
    'In established Marvel Comics canon, Victor von Doom is the sovereign ruler of Latveria and one of the most formidable adversaries in the Marvel Universe. Driven by peerless intellect, a scarred visage concealed behind an iconic iron mask, and unyielding ambition, he pairs a powered titanium-grade battle armour and advanced robotics with deep mastery of both cutting-edge science and dark sorcery.',
  filmStatusNote:
    'Confirmed for Avengers: Doomsday: Robert Downey Jr. portrays Victor von Doom / Doctor Doom. Specific film storyline details remain unannounced.',
};

/**
 * Single source of truth for cast records.
 * Every actor appears in exactly ONE category (strict no-duplicate rule).
 */
export const CAST_MEMBERS = [
  // 1. VILLAINS
  {
    id: 'robert-downey-jr',
    actorName: 'Robert Downey Jr.',
    characterName: 'Victor von Doom / Doctor Doom',
    category: 'VILLAINS',
    affiliationLabel: 'Primary Antagonist',
    searchUrl: wikiSearchUrl('Robert Downey Jr.'),
  },

  // 2. AVENGERS & MCU
  {
    id: 'chris-hemsworth',
    actorName: 'Chris Hemsworth',
    characterName: 'Thor',
    category: 'AVENGERS & MCU',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Chris Hemsworth'),
  },
  {
    id: 'anthony-mackie',
    actorName: 'Anthony Mackie',
    characterName: 'Sam Wilson / Captain America',
    category: 'AVENGERS & MCU',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Anthony Mackie'),
  },
  {
    id: 'simu-liu',
    actorName: 'Simu Liu',
    characterName: 'Shang-Chi',
    category: 'AVENGERS & MCU',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Simu Liu'),
  },
  {
    id: 'winston-duke',
    actorName: 'Winston Duke',
    characterName: "M'Baku",
    category: 'AVENGERS & MCU',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Winston Duke'),
  },
  {
    id: 'chris-evans',
    actorName: 'Chris Evans',
    characterName: 'Steve Rogers / Captain America',
    category: 'AVENGERS & MCU',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Chris Evans'),
  },
  {
    id: 'danny-ramirez',
    actorName: 'Danny Ramirez',
    characterName: 'Joaquin Torres / Falcon',
    category: 'AVENGERS & MCU',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Danny Ramirez'),
  },
  {
    id: 'paul-rudd',
    actorName: 'Paul Rudd',
    characterName: 'Scott Lang / Ant-Man',
    category: 'AVENGERS & MCU',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Paul Rudd'),
  },
  {
    id: 'letitia-wright',
    actorName: 'Letitia Wright',
    characterName: 'Shuri',
    category: 'AVENGERS & MCU',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Letitia Wright'),
  },

  // 3. X-MEN
  {
    id: 'patrick-stewart',
    actorName: 'Patrick Stewart',
    characterName: 'Professor Charles Xavier',
    category: 'X-MEN',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Patrick Stewart'),
  },
  {
    id: 'rebecca-romijn',
    actorName: 'Rebecca Romijn',
    characterName: 'Raven Darkholme / Mystique',
    category: 'X-MEN',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Rebecca Romijn'),
  },
  {
    id: 'alan-cumming',
    actorName: 'Alan Cumming',
    characterName: 'Kurt Wagner / Nightcrawler',
    category: 'X-MEN',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Alan Cumming'),
  },
  {
    id: 'james-marsden',
    actorName: 'James Marsden',
    characterName: 'Scott Summers / Cyclops',
    category: 'X-MEN',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('James Marsden'),
  },
  {
    id: 'kelsey-grammer',
    actorName: 'Kelsey Grammer',
    characterName: "Dr. Henry 'Hank' McCoy / Beast",
    category: 'X-MEN',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Kelsey Grammer'),
  },
  {
    id: 'ian-mckellen',
    actorName: 'Ian McKellen',
    characterName: 'Erik Lehnsherr / Magneto',
    category: 'X-MEN',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Ian McKellen'),
  },
  {
    id: 'channing-tatum',
    actorName: 'Channing Tatum',
    characterName: 'Remy Étienne LeBeau / Gambit',
    category: 'X-MEN',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Channing Tatum'),
  },

  // 4. FANTASTIC FOUR
  {
    id: 'pedro-pascal',
    actorName: 'Pedro Pascal',
    characterName: 'Reed Richards / Mister Fantastic',
    category: 'FANTASTIC FOUR',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Pedro Pascal'),
  },
  {
    id: 'vanessa-kirby',
    actorName: 'Vanessa Kirby',
    characterName: 'Sue Storm / Invisible Woman',
    category: 'FANTASTIC FOUR',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Vanessa Kirby'),
  },
  {
    id: 'ebon-moss-bachrach',
    actorName: 'Ebon Moss-Bachrach',
    characterName: 'Ben Grimm / Thing',
    category: 'FANTASTIC FOUR',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Ebon Moss-Bachrach'),
  },
  {
    id: 'joseph-quinn',
    actorName: 'Joseph Quinn',
    characterName: 'Johnny Storm / Human Torch',
    category: 'FANTASTIC FOUR',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Joseph Quinn'),
  },

  // 5. THUNDERBOLTS
  {
    id: 'sebastian-stan',
    actorName: 'Sebastian Stan',
    characterName: 'Bucky Barnes',
    category: 'THUNDERBOLTS',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Sebastian Stan'),
  },
  {
    id: 'florence-pugh',
    actorName: 'Florence Pugh',
    characterName: 'Yelena Belova',
    category: 'THUNDERBOLTS',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Florence Pugh'),
  },
  {
    id: 'lewis-pullman',
    actorName: 'Lewis Pullman',
    characterName: 'Bob',
    category: 'THUNDERBOLTS',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Lewis Pullman'),
  },
  {
    id: 'david-harbour',
    actorName: 'David Harbour',
    characterName: 'Alexei Shostakov / Red Guardian',
    category: 'THUNDERBOLTS',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('David Harbour'),
  },
  {
    id: 'hannah-john-kamen',
    actorName: 'Hannah John-Kamen',
    characterName: 'Ghost',
    category: 'THUNDERBOLTS',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Hannah John-Kamen'),
  },
  {
    id: 'wyatt-russell',
    actorName: 'Wyatt Russell',
    characterName: 'John Walker / U.S. Agent',
    category: 'THUNDERBOLTS',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Wyatt Russell'),
  },

  // 6. MULTIVERSE
  {
    id: 'tom-hiddleston',
    actorName: 'Tom Hiddleston',
    characterName: 'Loki',
    category: 'MULTIVERSE',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Tom Hiddleston'),
  },
  {
    id: 'tenoch-huerta-mejia',
    actorName: 'Tenoch Huerta Mejía',
    characterName: 'Namor',
    category: 'MULTIVERSE',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Tenoch Huerta'),
  },
  {
    id: 'mabel-cadena',
    actorName: 'Mabel Cadena',
    characterName: 'Namora',
    category: 'MULTIVERSE',
    affiliationLabel: null,
    searchUrl: wikiSearchUrl('Mabel Cadena'),
  },
];

export const CREW_MEMBERS = [
  {
    id: 'anthony-russo',
    name: 'Anthony Russo',
    role: 'Director, Producer',
    searchUrl: wikiSearchUrl('Anthony Russo'),
  },
  {
    id: 'joe-russo',
    name: 'Joe Russo',
    role: 'Director, Producer',
    searchUrl: wikiSearchUrl('Joe Russo'),
  },
  {
    id: 'stephen-mcfeely',
    name: 'Stephen McFeely',
    role: 'Screenwriter',
    searchUrl: wikiSearchUrl('Stephen McFeely'),
  },
  {
    id: 'kevin-feige',
    name: 'Kevin Feige',
    role: 'Producer',
    searchUrl: wikiSearchUrl('Kevin Feige'),
  },
  {
    id: 'jonathan-schwartz',
    name: 'Jonathan Schwartz',
    role: 'Producer',
    searchUrl: wikiSearchUrl('Jonathan Schwartz film producer'),
  },
  {
    id: 'louis-desposito',
    name: "Louis D'Esposito",
    role: 'Producer',
    searchUrl: wikiSearchUrl("Louis D'Esposito"),
  },
  {
    id: 'callum-mcdougall',
    name: 'Callum McDougall',
    role: 'Producer',
    searchUrl: googleSearchUrl('Callum McDougall film producer'),
  },
  {
    id: 'chris-castaldi',
    name: 'Chris Castaldi',
    role: 'Producer',
    searchUrl: googleSearchUrl('Chris Castaldi film producer'),
  },
  {
    id: 'alan-silvestri',
    name: 'Alan Silvestri',
    role: 'Original Music',
    searchUrl: wikiSearchUrl('Alan Silvestri'),
  },
];
