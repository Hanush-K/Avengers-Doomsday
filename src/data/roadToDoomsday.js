/**
 * Official Road to Doomsday viewing-order dataset.
 *
 * Poster paths reference the exact local files in `public/asserts/posters/`.
 * Official India OTT availability and direct title URLs are stored per entry
 * for easy maintenance.
 */
export const ROAD_TO_DOOMSDAY_ITEMS = [
  {
    id: 'x-men',
    order: 1,
    type: 'film',
    title: 'X-Men',
    year: 2000,
    contentType: 'Feature Film',
    poster: '/asserts/posters/x-men.jpg',
    overview:
      'In a world where humans fear genetic mutation, Professor Charles Xavier leads a school of gifted mutants striving for peaceful coexistence. When Magneto launches a radical plan to force humanity into submission, Logan and Rogue are drawn into the conflict.',
    whyWatch:
      'Introduces the foundational mutant universe, Professor X, Magneto, and Wolverine across legacy Marvel cinema.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/x-men/1770000943',
    },
  },
  {
    id: 'x2',
    order: 2,
    type: 'film',
    title: 'X2',
    year: 2003,
    contentType: 'Feature Film',
    poster: '/asserts/posters/x2.jpg',
    overview:
      'After an attack on the White House triggers anti-mutant paranoia, military scientist William Stryker targets Xavier’s mansion and Cerebro. To survive, the X-Men are forced into an uneasy alliance with Magneto while Logan uncovers clues about his past.',
    whyWatch:
      'Deepens the mutant roster and Wolverine’s Weapon X origins that echo across later multiversal stories.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/x-men-united/1770000775',
    },
  },
  {
    id: 'captain-america-first-avenger',
    order: 3,
    type: 'film',
    title: 'Captain America: The First Avenger',
    year: 2011,
    contentType: 'Feature Film',
    poster: '/asserts/posters/cap ame first ave.jpg',
    overview:
      'During World War II, determined volunteer Steve Rogers undergoes an experimental Super Soldier program to become Captain America. Alongside Peggy Carter and Bucky Barnes, he confronts Johann Schmidt and Hydra’s pursuit of the cosmic Tesseract.',
    whyWatch:
      'Establishes the Super Soldier legacy, the Tesseract (Space Stone), and Steve Rogers’ enduring moral anchor in the MCU.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/captain-america-the-first-avenger/1660000034',
    },
  },
  {
    id: 'the-avengers',
    order: 4,
    type: 'film',
    title: 'The Avengers',
    year: 2012,
    contentType: 'Feature Film',
    poster: '/asserts/posters/The avengers.jpg',
    overview:
      'When Loki steals the Tesseract and threatens Earth with an alien invasion, S.H.I.E.L.D. Director Nick Fury activates the Avengers Initiative. Iron Man, Captain America, Thor, Hulk, Black Widow, and Hawkeye must overcome clashing egos to defend New York.',
    whyWatch:
      'Unites Earth’s Mightiest Heroes for the first time and sets the Battle of New York in motion, directly shaping future timeline branches.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/marvels-the-avengers/1660000015',
    },
  },
  {
    id: 'avengers-infinity-war',
    order: 5,
    type: 'film',
    title: 'Avengers: Infinity War',
    year: 2018,
    contentType: 'Feature Film',
    poster: '/asserts/posters/infinity war.jpg',
    overview:
      'With Earth’s heroes fractured after Civil War, the cosmic warlord Thanos begins a relentless hunt for all six Infinity Stones. From New York to Wakanda and distant alien worlds, the Avengers and Guardians fight to stop half the universe from vanishing.',
    whyWatch:
      'Delivers the MCU’s defining cosmic turning point and reveals the devastating stakes of unchecked power.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/avengers-infinity-war/1660010677',
    },
  },
  {
    id: 'avengers-endgame',
    order: 6,
    type: 'film',
    title: 'Avengers: Endgame',
    year: 2019,
    contentType: 'Feature Film',
    poster: '/asserts/posters/end game.jpg',
    overview:
      'Five years after the Snap, the surviving Avengers discover a risky Quantum Realm pathway to retrieve the Infinity Stones from the past. Executing the Time Heist tests every bond while bringing an unexpected threat into the present.',
    whyWatch:
      'Concludes the Infinity Saga while inadvertently creating the branched timeline incident that launches the Multiverse Saga.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/avengers-endgame/1260013556',
    },
  },
  {
    id: 'loki-saga',
    order: 7,
    type: 'loki-saga',
    title: 'Loki',
    intro:
      'Occupying the seventh chapter of the watchlist, Loki traces how a single branched escape during the Time Heist unravels the Sacred Timeline into an infinite multiverse.',
    seasons: [
      {
        id: 'loki-season-1',
        title: 'Loki – Season 1',
        year: 2021,
        contentType: 'Series – Season 1',
        poster: '/asserts/posters/loki s1.jpg',
        overview:
          'After escaping with the Tesseract in 2012, a Loki variant is apprehended by the bureaucratic Time Variance Authority for stepping off the Sacred Timeline. Partnering with Agent Mobius to track a dangerous fugitive, Loki uncovers startling truths about who really controls time.',
        whyWatch:
          'Introduces the TVA, temporal variants, and the fracturing of the Sacred Timeline that unlocks the MCU multiverse.',
        ott: {
          provider: 'JioHotstar',
          available: true,
          url: 'https://www.hotstar.com/in/shows/loki/1260063451',
        },
      },
      {
        id: 'loki-season-2',
        title: 'Loki – Season 2',
        year: 2023,
        contentType: 'Series – Season 2',
        poster: '/asserts/posters/loki s2.jpg',
        overview:
          'Plagued by uncontrollable time-slipping across past and future, Loki races alongside Mobius, Hunter B-15, and technician Ouroboros to stabilize the overloaded Temporal Loom. With countless branching realities on the brink of collapse, Loki confronts what it truly means to bear a glorious purpose.',
        whyWatch:
          'Redefines the structure of the multiverse and establishes the TVA’s new mission watching over branching timelines.',
        ott: {
          provider: 'JioHotstar',
          available: true,
          url: 'https://www.hotstar.com/in/shows/loki/1260063451',
        },
      },
    ],
  },
  {
    id: 'shang-chi',
    order: 8,
    type: 'film',
    title: 'Shang-Chi and the Legend of the Ten Rings',
    year: 2021,
    contentType: 'Feature Film',
    poster: '/asserts/posters/shang chi.jpg',
    overview:
      'Having built a quiet life in San Francisco, martial artist Shaun is forced to confront his past when the shadowy Ten Rings organization targets his family. Alongside his friend Katy and estranged sister Xialing, he journeys toward the hidden realm of Ta Lo.',
    whyWatch:
      'Introduces Shang-Chi and the mysterious cosmic signal emanating from the ancient Ten Rings.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/shang-chi-and-the-legend-of-the-ten-rings/1260072682',
    },
  },
  {
    id: 'spider-man-no-way-home',
    order: 9,
    type: 'film',
    title: 'Spider-Man: No Way Home',
    year: 2021,
    contentType: 'Feature Film',
    poster: '/asserts/posters/spider man.jpg',
    overview:
      'When Peter Parker’s secret identity is exposed to the world, he turns to Doctor Strange for a spell to restore anonymity. A mid-cast disruption cracks open the borders between realities, pulling formidable foes from alternate universes into Earth-616.',
    whyWatch:
      'Demonstrates the fragile boundaries between cinematic realities and the steep personal cost of tampering with the multiverse.',
    ott: {
      provider: 'SonyLIV',
      available: true,
      url: 'https://www.sonyliv.com/movies/spider-man-no-way-home-1500004790',
    },
  },
  {
    id: 'black-panther-wakanda-forever',
    order: 10,
    type: 'film',
    title: 'Black Panther: Wakanda Forever',
    year: 2022,
    contentType: 'Feature Film',
    poster: '/asserts/posters/black panther.jpg',
    overview:
      'Grieving the loss of King T’Challa, Queen Ramonda, Shuri, and Wakanda’s leaders fend off global powers vying for vibranium. Their struggle escalates when Namor, ruler of the hidden undersea kingdom of Talokan, emerges to protect his own nation.',
    whyWatch:
      'Establishes Shuri as Wakanda’s protector alongside Talokan’s emergence on the global stage.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/black-panther-wakanda-forever/1260118821',
    },
  },
  {
    id: 'captain-america-brave-new-world',
    order: 11,
    type: 'film',
    title: 'Captain America: Brave New World',
    year: 2025,
    contentType: 'Feature Film',
    poster: '/asserts/posters/cap ame brave new world.jpg',
    overview:
      'Now carrying the Captain America shield, Sam Wilson steps into an international diplomatic crisis after meeting newly elected President Thaddeus Ross. Racing to expose a covert global conspiracy, Sam must forge allies before rival nations spark an all-out conflict.',
    whyWatch:
      'Charts Sam Wilson’s leadership as Captain America and the geopolitical push to rebuild the Avengers.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/captain-america-brave-new-world/1271337438',
    },
  },
  {
    id: 'deadpool-and-wolverine',
    order: 12,
    type: 'film',
    title: 'Deadpool & Wolverine',
    year: 2024,
    contentType: 'Feature Film',
    poster: '/asserts/posters/deadpool and wolverine.jpg',
    overview:
      'Pulled out of a quiet life by a rogue TVA faction, Wade Wilson learns his home timeline faces erasure following the loss of its Anchor Being. Desperate to save everyone he loves, he teams up with a reluctant Wolverine variant inside the Void.',
    whyWatch:
      'Bridges the legacy Fox X-Men universe directly with the TVA and introduces the concept of Anchor Beings.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/deadpool-wolverine/1271305185',
    },
  },
  {
    id: 'doctor-strange-multiverse-of-madness',
    order: 13,
    type: 'film',
    title: 'Doctor Strange in the Multiverse of Madness',
    year: 2022,
    contentType: 'Feature Film',
    poster: '/asserts/posters/doc strange.jpg',
    overview:
      'Crossing paths with America Chavez, a teenager capable of punching portals between universes, Stephen Strange confronts a relentless mystic pursuit across alternate Earths. His journey reveals the forbidden Darkhold and the catastrophic danger of reality-colliding incursions.',
    whyWatch:
      'Introduces multiverse incursions and alternate-Earth councils, laying key groundwork for reality-level threats.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/doctor-strange-in-the-multiverse-of-madness/1260103761',
    },
  },
  {
    id: 'thunderbolts',
    order: 14,
    type: 'film',
    title: 'Thunderbolts*',
    year: 2025,
    contentType: 'Feature Film',
    poster: '/asserts/posters/thunderbolts.jpg',
    overview:
      'Caught in a deadly covert setup orchestrated by Valentina Allegra de Fontaine, a volatile crew of antiheroes—including Yelena Belova, Bucky Barnes, Red Guardian, Ghost, and U.S. Agent—are forced to cooperate to survive.',
    whyWatch:
      'Assembles an unconventional tactical team operating on Earth in the absence of a unified Avengers roster.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/thunderbolts/1271337437',
    },
  },
  {
    id: 'fantastic-four-first-steps',
    order: 15,
    type: 'film',
    title: 'The Fantastic Four: First Steps',
    year: 2025,
    contentType: 'Feature Film',
    poster: '/asserts/posters/fantastic 4.jpg',
    overview:
      'Set in a vibrant retro-futuristic 1960s-inspired world, Reed Richards, Sue Storm, Johnny Storm, and Ben Grimm balance family bonds with their celebrity as Marvel’s First Family. Their resolve is tested when the Silver Surfer heralds the planet-devouring Galactus.',
    whyWatch:
      'Introduces Marvel’s First Family and their distinct reality just as the Multiverse Saga builds toward Doomsday.',
    ott: {
      provider: 'JioHotstar',
      available: true,
      url: 'https://www.hotstar.com/in/movies/the-fantastic-four-first-steps/1271406275',
    },
  },
];
