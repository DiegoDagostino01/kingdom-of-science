export type EraId =
  | 'stone'
  | 'agriculture'
  | 'chemistry'
  | 'metallurgy'
  | 'optics'
  | 'electricity'
  | 'medicine'
  | 'communication'
  | 'industry'
  | 'transport'
  | 'computing'
  | 'aerospace'
  | 'endgame';

export interface Era {
  id: EraId;
  name: string;
  color: string;
  /** One line for the "new era" celebration. */
  tagline: string;
}

/** In progression order. Colours are bright enough for dark (#0b0f14) text on top. */
export const ERAS: readonly Era[] = [
  {
    id: 'stone',
    name: 'Stone',
    color: '#a8a29e',
    tagline: 'Bare hands, sharp rocks and the first spark.',
  },
  {
    id: 'agriculture',
    name: 'Agriculture & Food',
    color: '#a3e635',
    tagline: 'Fields, ferments and full bellies.',
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    color: '#facc15',
    tagline: 'Matter can be taken apart — and rebuilt.',
  },
  {
    id: 'metallurgy',
    name: 'Metallurgy',
    color: '#fb923c',
    tagline: 'Rock goes in, metal pours out.',
  },
  {
    id: 'optics',
    name: 'Optics',
    color: '#22d3ee',
    tagline: 'Bend light, and the tiny and the distant come into view.',
  },
  {
    id: 'electricity',
    name: 'Electricity',
    color: '#3b82f6',
    tagline: 'An invisible river of charge, on tap.',
  },
  { id: 'medicine', name: 'Medicine', color: '#4ade80', tagline: 'Science turns to healing.' },
  {
    id: 'communication',
    name: 'Communication',
    color: '#c084fc',
    tagline: 'Voices cross rivers, mountains and oceans.',
  },
  {
    id: 'industry',
    name: 'Industry',
    color: '#f87171',
    tagline: 'Machines that work while people think.',
  },
  {
    id: 'transport',
    name: 'Transport & Navigation',
    color: '#2dd4bf',
    tagline: 'The world gets smaller.',
  },
  { id: 'computing', name: 'Computing', color: '#818cf8', tagline: 'Thinking, done by machines.' },
  { id: 'aerospace', name: 'Aerospace', color: '#f472b6', tagline: 'Up, and then further up.' },
  { id: 'endgame', name: 'Endgame', color: '#34d399', tagline: 'The mystery that started it all.' },
];

export const ERA_BY_ID = Object.fromEntries(ERAS.map((e) => [e.id, e])) as Record<EraId, Era>;
