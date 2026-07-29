import { Tour, CategoryType } from '../types';
import { DESTINATIONS } from './destinationsData';

const TOUR_TEMPLATES = [
  { titleSuffix: 'Grand Cultural Explorer & Heritage Trail', days: 7, diff: 'Easy' as const, category: 'Cultural' as CategoryType },
  { titleSuffix: 'Ultimate Wilderness Expedition & Photo Trek', days: 5, diff: 'Moderate' as const, category: 'Adventure' as CategoryType },
  { titleSuffix: 'Highlights & Hidden Gem Day Tour', days: 1, diff: 'Easy' as const, category: 'Solo Travel' as CategoryType },
  { titleSuffix: 'Luxury Coastal Escape & Private Boat Charter', days: 4, diff: 'Easy' as const, category: 'Luxury' as CategoryType },
  { titleSuffix: '3-Day Alpine Scenic Road Trip & Hike', days: 3, diff: 'Moderate' as const, category: 'Road Trips' as CategoryType },
  { titleSuffix: 'Family Nature Safari & Wildlife Trail', days: 6, diff: 'Easy' as const, category: 'Family' as CategoryType },
  { titleSuffix: 'Sunrise Summit Trek & Hot Springs', days: 2, diff: 'Challenging' as const, category: 'Adventure' as CategoryType },
  { titleSuffix: 'Authentic Foodie & Vineyard Road Journey', days: 5, diff: 'Easy' as const, category: 'Cultural' as CategoryType },
  { titleSuffix: 'Secret Island Hopping & Snorkel Safari', days: 4, diff: 'Easy' as const, category: 'Beach' as CategoryType },
  { titleSuffix: 'Photographer\'s Golden Hour & Stargazing Express', days: 2, diff: 'Easy' as const, category: 'Nature' as CategoryType }
];

export const TOURS: Tour[] = Array.from({ length: 60 }).map((_, idx) => {
  const dest = DESTINATIONS[idx % DESTINATIONS.length];
  const template = TOUR_TEMPLATES[idx % TOUR_TEMPLATES.length];
  const priceUSD = Math.round(dest.avgDailyCost * template.days * 1.2 + (idx % 5) * 45);
  const rating = Number((4.7 + (idx % 3) * 0.1).toFixed(1));

  const itinerary = Array.from({ length: Math.min(template.days, 5) }).map((__, dayIdx) => ({
    day: dayIdx + 1,
    title: dayIdx === 0 ? 'Arrival, Welcome Reception & Briefing' : dayIdx === template.days - 1 ? 'Final Highlights & Transfer' : `Exploration of ${dest.name} Highlights - Part ${dayIdx}`,
    description: `Immerse yourself in carefully guided experiences, local tastings, and breathtaking vistas in ${dest.name}.`,
    activities: [
      `Morning orientation & guided tour around ${dest.name}`,
      `Authentic regional lunch at local partner venue`,
      `Afternoon free exploration or photo session`
    ]
  }));

  return {
    id: `tour-${idx + 1}`,
    destinationId: dest.id,
    destinationName: dest.name,
    country: dest.country,
    title: `${dest.name} ${template.titleSuffix}`,
    durationDays: template.days,
    groupSize: idx % 3 === 0 ? 'Small Group (Max 8)' : idx % 3 === 1 ? 'Medium Group (Max 14)' : 'Private Group Only',
    difficulty: template.diff,
    priceUSD,
    rating,
    reviewCount: 45 + (idx * 13) % 280,
    image: dest.image,
    category: template.category,
    itinerary,
    included: [
      'Professional Certified English-Speaking Guide',
      'All Ground Transportation & Transfers',
      'Daily Authentic Breakfast & Welcome Dinner',
      'All National Park & Heritage Entry Tickets',
      'Small Group Comfort Guarantee'
    ],
    excluded: [
      'International Airfare',
      'Personal Travel Insurance',
      'Optional Gratuities for Local Guides',
      'Alcoholic Beverages Outside Included Dinners'
    ],
    nextDepartures: [
      '2026-08-15',
      '2026-09-02',
      '2026-09-20',
      '2026-10-10'
    ],
    featured: idx < 8
  };
});
