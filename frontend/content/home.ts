/**
 * Home page copy and its one primary call to action. The CTA changes with
 * the season: join the list now, buy a ticket once screenings are on sale,
 * buy a gift once there's a shop. To switch, change ACTIVE_SEASON and push.
 * See CONTENT.md.
 */

type Cta = { label: string; href: string; external?: boolean };

const CTA_BY_SEASON = {
  join: { label: 'Join the list', href: '#join' },
  tickets: { label: 'Get tickets', href: '/screenings' },
  // gifts: { label: 'Shop gifts', href: 'https://shop.daddybearfilm.com', external: true },
  // Add the gifts season once a shop link exists. The shop itself is out of
  // scope for this site.
} satisfies Record<string, Cta>;

export const ACTIVE_SEASON: keyof typeof CTA_BY_SEASON = 'join';

export const homeCta: Cta = CTA_BY_SEASON[ACTIVE_SEASON];

/**
 * The coloring books on the Home page. Both editions are sold on
 * Unwind & Doodle, so the site links out rather than selling them itself.
 */
export const coloringBooks = {
  eyebrow: 'Coloring books',
  title: 'Colour the film in.',
  paragraph:
    'The Daddy Bear coloring books bring the characters and the world of the film off the screen and onto the page. Two editions to choose from, sold by Unwind & Doodle.',
  books: [
    {
      title: 'Animate Edition',
      description: 'The characters from the film, drawn to colour in.',
      href: 'https://unwindanddoodle.com/products/daddy-bear-coloring-book-animate-edition',
    },
    {
      title: 'Inanimate Edition',
      description: 'The film\u2019s places, objects and quiet moments, drawn to colour in.',
      href: 'https://unwindanddoodle.com/products/daddy-bear-coloring-book-inanimate-edition',
    },
  ],
};

/**
 * Publications that have covered Daddy Bear, for the "Featured in" band at
 * the foot of the Home page. `name` is the text on the page; `href` is the
 * piece itself. Newest first.
 */
export const featuredIn = [
  { name: 'Nollywood.com', href: 'https://nollywood.com/movies/daddy-bear' },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/reel/DgkN4wyud_o/?avpt=MWQ5azY2ZmhiZWUwYQ==',
  },
  {
    name: 'Broadcast Media Africa',
    href: 'https://news.broadcastmediaafrica.com/2026/09/21/nigeria-daddy-bear-explores-community-cinema-as-alternative-distribution-model/',
  },
  {
    name: 'What Kept Me Up',
    href: 'https://whatkeptmeup.com/nigerian-film-news/korede-azeez-and-hajarat-allis-daddy-bear-unveils-first-look-sets-november-community-screenings-exclusive/',
  },
  {
    name: 'Nolly Critic',
    href: 'https://nollycritic.com/daddy-bear-wraps-production-a-nigerian-family-drama-led-by-three-women/',
  },
];

export const homeHero = {
  eyebrow: 'Cardinal Productions presents',
  title: 'Daddy Bear',
  tagline: 'A film about fathers who show up.',
  // The film in one paragraph, from Cardinal's information pack.
  paragraph:
    'A Nigerian family drama set in Abuja. After losing his wife during childbirth, Fahd refuses to remarry and has to learn to raise his newborn daughter and his pre-teen daughter while navigating grief, work and the everyday demands of family life.',
};
