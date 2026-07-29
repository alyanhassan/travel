import { Experience, ExperienceCategory } from '../types';
import { DESTINATIONS } from './destinationsData';

const EXP_CATEGORIES: ExperienceCategory[] = [
  'Food Tours',
  'Adventure Activities',
  'Local Workshops',
  'Private Experiences',
  'Nightlife',
  'Nature Excursions'
];

const HOST_NAMES = [
  { name: 'Elena Rostova', role: 'Local Culinary Historian', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80' },
  { name: 'Kenji Takahashi', role: 'Master Craftsman & Guide', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80' },
  { name: 'Aria Thorne', role: 'Wilderness & Marine Biologist', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80' },
  { name: 'Mateo Rossi', role: 'Sommelier & Olive Oil Producer', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80' },
  { name: 'Sophie Laurent', role: 'Artisan Potter & Sculptor', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80' }
];

const TITLES = [
  'Authentic Secret Street Food Crawl',
  'Sunset Catamaran & Bioluminescent Swim',
  'Artisan Pottery & Heritage Craft Workshop',
  'Private Sommelier Wine Tasting & Cellar Tour',
  'Nighttime Stargazing & Outdoor Campfire',
  'Sunrise Yoga & Mindful Forest Bathing',
  'Masterclass Cooking Session with Local Chef',
  'Volcanic Off-Road Buggy & Cave Exploration',
  'Traditional Tea Ceremony & Organic Garden Tour',
  'Underwater Snorkel & Marine Sanctuary Walk'
];

export const EXPERIENCES: Experience[] = Array.from({ length: 50 }).map((_, idx) => {
  const dest = DESTINATIONS[idx % DESTINATIONS.length];
  const category = EXP_CATEGORIES[idx % EXP_CATEGORIES.length];
  const host = HOST_NAMES[idx % HOST_NAMES.length];
  const titleText = TITLES[idx % TITLES.length];
  const priceUSD = Math.round(35 + (idx % 15) * 18);
  const rating = Number((4.8 + (idx % 2) * 0.1).toFixed(1));

  return {
    id: `exp-${idx + 1}`,
    destinationId: dest.id,
    destinationName: dest.name,
    title: `${dest.name}: ${titleText}`,
    category,
    durationHours: 2 + (idx % 4),
    priceUSD,
    rating,
    reviewCount: 30 + (idx * 17) % 350,
    image: dest.gallery[idx % dest.gallery.length] || dest.image,
    hostName: host.name,
    hostAvatar: host.avatar,
    hostRole: host.role,
    highlights: [
      'Small group capacity for intimate interaction',
      'All ingredients or equipment provided',
      'Behind-the-scenes access to local spots',
      'Photo opportunities with host support'
    ],
    locationName: `${dest.name} Central Meeting Point`,
    coordinates: dest.coordinates,
    availableTimes: ['09:00 AM', '01:30 PM', '05:00 PM', '07:30 PM'],
    includedGear: [
      'Safety gear / Apron / Tools',
      'Complimentary refreshments & snacks',
      'Digital souvenir photo pack'
    ]
  };
});
