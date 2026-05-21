import type { Post } from '@/types';

export const seedPosts: Post[] = [
  {
    id: '1',
    slug: 'first-steps-on-the-moon',
    title: 'First Steps on the Moon: A Quiet Revolution',
    excerpt:
      'Revisiting the silent grandeur of the lunar surface and what it taught a generation about possibility.',
    content:
      "## A Small Step\n\nThere is a particular kind of silence that lives only on the Moon. No air, no wind, no rustling. Just dust, light, and the muted thump of boots on regolith.\n\nWhen we look back at that first walk, what strikes us most is not the spectacle but the stillness. A camera, a flag, a footprint — frozen in a place where time barely moves.\n\n## Why It Still Matters\n\nDecades later, the Moon remains the most accessible frontier we have. It is close enough to reach, far enough to humble us. Every new mission writes another chapter on the same gray page.\n\n> The Moon is not a destination. It is a mirror.\n\n## What Comes Next\n\nAs new programs aim to return humans to the lunar surface, we get a chance to ask better questions: Why go? What do we owe the places we touch? And what do we bring back, beyond rocks?",
    author: 'Ada Reyes',
    date: '2025-01-12T10:00:00.000Z',
    tags: ['space', 'history', 'exploration'],
    cover:
      'https://images.unsplash.com/photo-1532693322450-2cb5c511067d?w=1600&q=80',
    readingMinutes: 5,
  },
  {
    id: '2',
    slug: 'designing-for-zero-gravity',
    title: 'Designing for Zero Gravity',
    excerpt:
      'What product designers can learn from spacecraft interiors and the constraints of weightlessness.',
    content:
      "## Constraints Are Gifts\n\nIn microgravity, nothing stays where you put it. Pens float, crumbs become projectiles, and \"down\" stops being a useful direction. Designers working on spacecraft interiors have spent decades learning how to make objects that behave in this strange context.\n\n## Lessons for Earth\n\n- **Anchor everything.** Velcro, magnets, and tethers are not afterthoughts; they are the design.\n- **Reduce parts.** Every screw is a future floating screw.\n- **Label generously.** When orientation is ambiguous, language is the compass.\n\n## A Quiet Discipline\n\nGood design on the ground often hides its constraints. Good design in orbit makes them visible — and beautiful.",
    author: 'Mateo Khan',
    date: '2025-02-03T14:30:00.000Z',
    tags: ['design', 'space', 'product'],
    cover:
      'https://images.unsplash.com/photo-1454789548928-9efd52dc4031?w=1600&q=80',
    readingMinutes: 4,
  },
  {
    id: '3',
    slug: 'the-long-quiet-of-deep-space',
    title: 'The Long Quiet of Deep Space',
    excerpt:
      'Voyager is still talking to us. What does that tell us about persistence, engineering, and time?',
    content:
      "## A Whisper from the Edge\n\nVoyager 1 launched in 1977 and is now more than 24 billion kilometers away. Its signal, when it reaches Earth, is fainter than a refrigerator magnet's hum.\n\nAnd yet — it still talks.\n\n## Built to Outlast Us\n\nThe engineers who built Voyager did not optimize for next quarter. They optimized for decades. Redundancy, simplicity, and conservatism in design have kept the spacecraft alive through cosmic ray storms and software bit flips.\n\n## Patience as a Feature\n\nIn an industry obsessed with speed, Voyager is a reminder that some of the best work is slow, quiet, and built to be heard long after we have stopped listening.",
    author: 'Ada Reyes',
    date: '2025-03-21T09:15:00.000Z',
    tags: ['space', 'engineering', 'essays'],
    cover:
      'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1600&q=80',
    readingMinutes: 6,
  },
  {
    id: '4',
    slug: 'notes-on-night-skies',
    title: 'Notes on Night Skies',
    excerpt:
      'A short field guide to looking up — without a telescope, without an app, without an agenda.',
    content:
      "## Start with the Dark\n\nThe first ingredient for stargazing is not equipment. It is darkness. Drive twenty minutes away from city lights and you will see more in ten minutes than a year of urban skies.\n\n## Three Easy Targets\n\n1. **The Moon's terminator** — the line between light and shadow. Craters look sharpest there.\n2. **Orion's belt** — three stars in a row, almost insultingly easy to find in winter.\n3. **The Milky Way** — a faint smear of light that resolves, slowly, into a galaxy.\n\n## Why Bother\n\nLooking up is one of the cheapest ways to feel small in a good way. Highly recommended.",
    author: 'Lin Park',
    date: '2025-04-08T20:00:00.000Z',
    tags: ['stargazing', 'essays'],
    cover:
      'https://images.unsplash.com/photo-1502134249126-9f3755a50d78?w=1600&q=80',
    readingMinutes: 3,
  },
];
