import { TravelGuide, RegionType } from '../types';

const REGIONS: RegionType[] = [
  'Europe',
  'Asia',
  'Middle East',
  'North America',
  'South America',
  'Africa',
  'Oceania',
  'Travel Tips'
];

const AUTHORS = [
  { name: 'Maya Lin', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80', role: 'Nomadly Senior Travel Editor' },
  { name: 'David Miller', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80', role: 'Outdoor Expedition Specialist' },
  { name: 'Amara Okafor', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80', role: 'Cultural Anthropologist & Writer' },
  { name: 'Lucas Silva', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80', role: 'Digital Nomad & Budget Specialist' }
];

const GUIDE_TITLES = [
  'The Ultimate First-Timer\'s Guide to Unlocked Horizons',
  '10 Essential Packing Hacks for Long-Term Nomadic Travel',
  'How to Explore Hidden Coastal Villages Without the Crowds',
  'Top Budget Destinations Where Your Money Goes 3x Further',
  'Solo Travel Safety: Everything You Need to Know Before Departure',
  'A Foodie\'s Journey Through Street Markets & Michelin Stars',
  'Off-Grid Adventure Trails for Thrill Seekers in 2026',
  'Digital Nomad Paradise: Finding High-Speed WiFi & Community',
  'Eco-Friendly Travel: How to Reduce Your Carbon Footprint',
  'Train Travel Renaissance: The Best Scenic Rail Routes World'
];

const GUIDE_IMAGES = [
  'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1503220317375-aaad61436b1b?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1527631746610-bca00a040d60?auto=format&fit=crop&w=1000&q=80'
];

export const TRAVEL_GUIDES: TravelGuide[] = Array.from({ length: 40 }).map((_, idx) => {
  const region = REGIONS[idx % REGIONS.length];
  const author = AUTHORS[idx % AUTHORS.length];
  const baseTitle = GUIDE_TITLES[idx % GUIDE_TITLES.length];
  const title = `${baseTitle} (${region} Edition)`;
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

  return {
    id: `guide-${idx + 1}`,
    title,
    slug,
    region,
    readTime: `${6 + (idx % 8)} min read`,
    author,
    publishDate: `2026-0${1 + (idx % 6)}-${10 + (idx % 18)}`,
    image: GUIDE_IMAGES[idx % GUIDE_IMAGES.length],
    snippet: `In-depth research, local insights, budget secrets, and itinerary maps for travelers exploring ${region}.`,
    contentBlocks: [
      {
        heading: '1. Laying the Groundwork for Your Trip',
        body: 'Success in travel begins long before boarding. Timing your journey to avoid shoulder seasons while keeping logistics flexible is the key to discovering authentic spots without paying peak prices.'
      },
      {
        heading: '2. Local Transportation & Navigation',
        body: 'Utilize regional transit passes, micro-mobility rentals, and localized navigation apps to move around like a resident. Always carry a small amount of local physical currency for neighborhood markets.'
      },
      {
        heading: '3. Cultural Etiquette & Local Respect',
        body: 'Understanding basic local greetings, tipping practices, and dress norms unlocks warm interactions and genuine hospitality wherever you roam.'
      }
    ],
    packingChecklist: [
      'Universal Power Adapter with Type-C Fast Charging',
      'Compact Microfiber Towel & Water Filter Bottle',
      'Lightweight Rain Shell Jacket',
      'Noise-Canceling Wireless Earbuds',
      'RFID-Blocking Slim Passport Wallet'
    ],
    bestSeason: idx % 2 === 0 ? 'Spring & Autumn Shoulder Months' : 'Dry Season Peak',
    featured: idx < 6
  };
});
