import { Review, TravelerType } from '../types';

const TRAVELER_TYPES: TravelerType[] = ['Solo', 'Couple', 'Family', 'Friends', 'Digital Nomad'];

const NAMES_AVATARS = [
  { name: 'Sarah Jenkins', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80', loc: 'San Francisco, USA' },
  { name: 'Marco Vane', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80', loc: 'Milan, Italy' },
  { name: 'Hannah Schmidt', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80', loc: 'Berlin, Germany' },
  { name: 'Liam O\'Connor', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80', loc: 'Sydney, Australia' },
  { name: 'Yuki Tanaka', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&q=80', loc: 'Tokyo, Japan' },
  { name: 'Chloe Vance', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=120&q=80', loc: 'London, UK' },
  { name: 'Carlos Mendez', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=120&q=80', loc: 'Barcelona, Spain' }
];

const REVIEW_TITLES = [
  'Absolutely breathtaking experience from start to finish!',
  'Nomadly made planning effortless. Best trip of our lives.',
  'Exceeded all expectations. The local guide was world-class.',
  'Great value for money, incredible views and seamless booking.',
  'Unforgettable memories. Highly recommend to all travelers!',
  'The budget estimates were spot-on. Super smooth app experience.',
  'Authentic local flavor without the typical tourist traps.'
];

export const REVIEWS: Review[] = Array.from({ length: 75 }).map((_, idx) => {
  const user = NAMES_AVATARS[idx % NAMES_AVATARS.length];
  const type = TRAVELER_TYPES[idx % TRAVELER_TYPES.length];
  const title = REVIEW_TITLES[idx % REVIEW_TITLES.length];
  const rating = idx % 8 === 0 ? 4 : 5;

  return {
    id: `rev-${idx + 1}`,
    authorName: `${user.name}${idx > 6 ? ` ${idx}` : ''}`,
    authorAvatar: user.avatar,
    location: user.loc,
    travelerType: type,
    rating,
    title,
    content: `Booking through Nomadly transformed our journey. Every detail—from local recommendations to seamless itinerary syncing—worked flawlessly. We discovered hidden spots we never would have found in standard travel guides.`,
    date: `2026-0${1 + (idx % 6)}-${10 + (idx % 18)}`,
    targetType: idx % 3 === 0 ? 'destination' : idx % 3 === 1 ? 'tour' : 'experience',
    targetId: idx % 3 === 0 ? `dest-${1 + (idx % 12)}` : idx % 3 === 1 ? `tour-${1 + (idx % 15)}` : `exp-${1 + (idx % 15)}`,
    targetTitle: idx % 3 === 0 ? 'Ubud & Bali Cultural Experience' : idx % 3 === 1 ? 'Kyoto Heritage Trail Tour' : 'Sunset Catamaran Cruise',
    verified: true,
    likesCount: 12 + (idx * 5) % 80
  };
});
