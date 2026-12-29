import { BETTER_CALL_CHINMAY_EPISODES } from './better-call-chinmay-episodes';
import { FRIENDS_EPISODES } from './friends-episodes';
import { YOU_EPISODES } from './you-episodes';
import { BIG_BOSS_EPISODES } from './big-boss-episodes';
import { LETTER_FROM_HUE_EPISODES } from './letter-from-hue-episodes';
import { MemoryShow } from './show-types';

export const FRIENDSHIP_SHOWS: MemoryShow[] = [
  {
    id: 'friends',
    title: 'Friends',
    subtitle: '7 YEARS OF US',
    description: 'A friendship told through firsts, trips, festive days, late-night study sessions, and the little moments that stayed.',
    heroImage: FRIENDS_EPISODES[0].image!,
    episodes: FRIENDS_EPISODES,
  },
  {
    id: 'better-call-chinmay',
    title: 'Better Call Chinmay',
    subtitle: 'THE BLOOPERS & BEHIND THE SCENES',
    description: 'The memes, dramatic looks, comfort calls, silly fights, and snapshots that are too us to script.',
    heroImage: BETTER_CALL_CHINMAY_EPISODES[0].image!,
    episodes: BETTER_CALL_CHINMAY_EPISODES,
  },
  {
    id: 'you',
    title: 'You',
    subtitle: 'EVERY VERSION OF SOUKHYA',
    description: 'A love letter to every version of you: the silly, the thoughtful, the camera-ready, and the perfectly candid.',
    heroImage: YOU_EPISODES[0].image!,
    episodes: YOU_EPISODES,
  },
  {
    id: 'big-boss',
    title: 'Big Boss',
    subtitle: 'THE UNSCRIPTED ARCHIVE',
    description: 'The dramatic entries, funny reactions, candid chaos, and reels that were always too us to delete.',
    heroImage: YOU_EPISODES[0].image!,
    episodes: BIG_BOSS_EPISODES,
  },
  {
    id: 'letter-from-hue',
    title: 'Letter From Hue',
    subtitle: 'WORDS YOU KEPT CLOSE',
    description: 'Handwritten notes, candid Polaroids, kisses, motivation, and words that stayed with me.',
    heroImage: LETTER_FROM_HUE_EPISODES[0].image!,
    episodes: LETTER_FROM_HUE_EPISODES,
  },
];
