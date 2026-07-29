export type CategoryType = 
  | 'Beach'
  | 'Adventure'
  | 'Luxury'
  | 'Nature'
  | 'Cultural'
  | 'Road Trips'
  | 'Family'
  | 'Solo Travel';

export type ExperienceCategory = 
  | 'Food Tours'
  | 'Adventure Activities'
  | 'Local Workshops'
  | 'Private Experiences'
  | 'Nightlife'
  | 'Nature Excursions';

export type RegionType = 
  | 'Europe'
  | 'Asia'
  | 'Middle East'
  | 'North America'
  | 'South America'
  | 'Africa'
  | 'Oceania'
  | 'Travel Tips';

export type TravelerType = 'Solo' | 'Couple' | 'Family' | 'Friends' | 'Digital Nomad';

export interface WeatherInfo {
  temp: string;
  condition: string;
  season: string;
  bestMonths: string;
}

export interface LocationCoordinates {
  lat: number;
  lng: number;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  region: RegionType;
  category: CategoryType;
  rating: number;
  reviewCount: number;
  image: string;
  gallery: string[];
  description: string;
  bestTimeToVisit: string;
  avgDailyCost: number;
  weatherPreview: WeatherInfo;
  highlights: string[];
  topActivities: string[];
  localRecommendations: {
    restaurants: string[];
    attractions: string[];
  };
  coordinates: LocationCoordinates;
  trending: boolean;
  seasonalPick: boolean;
  popularFor: string[];
}

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
  activities: string[];
}

export interface Tour {
  id: string;
  destinationId: string;
  destinationName: string;
  country: string;
  title: string;
  durationDays: number;
  groupSize: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | 'Expert';
  priceUSD: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: CategoryType;
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  nextDepartures: string[];
  featured?: boolean;
}

export interface Experience {
  id: string;
  destinationId: string;
  destinationName: string;
  title: string;
  category: ExperienceCategory;
  durationHours: number;
  priceUSD: number;
  rating: number;
  reviewCount: number;
  image: string;
  hostName: string;
  hostAvatar: string;
  hostRole: string;
  highlights: string[];
  locationName: string;
  coordinates: LocationCoordinates;
  availableTimes: string[];
  includedGear: string[];
}

export interface TravelGuide {
  id: string;
  title: string;
  slug: string;
  region: RegionType;
  readTime: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  publishDate: string;
  image: string;
  snippet: string;
  contentBlocks: {
    heading: string;
    body: string;
    image?: string;
  }[];
  packingChecklist: string[];
  bestSeason: string;
  featured?: boolean;
}

export interface Review {
  id: string;
  authorName: string;
  authorAvatar: string;
  location: string;
  travelerType: TravelerType;
  rating: number;
  title: string;
  content: string;
  date: string;
  targetType: 'destination' | 'tour' | 'experience';
  targetId: string;
  targetTitle: string;
  verified: boolean;
  likesCount: number;
}

export interface CommunityStory {
  id: string;
  authorName: string;
  authorAvatar: string;
  locationName: string;
  country: string;
  image: string;
  title: string;
  storySnippet: string;
  fullStory: string;
  tags: string[];
  likes: number;
  saves: number;
  publishDate: string;
  userType: string;
}

export interface SavedItem {
  id: string;
  type: 'destination' | 'tour' | 'experience' | 'guide';
  item: Destination | Tour | Experience | TravelGuide;
  savedAt: string;
}

export interface PlannedItem {
  id: string;
  type: 'destination' | 'tour' | 'experience' | 'custom';
  title: string;
  location: string;
  costEstimate: number;
  notes?: string;
}

export interface PlannedDay {
  day: number;
  dateStr?: string;
  title: string;
  items: PlannedItem[];
}

export interface PlannedTrip {
  id: string;
  title: string;
  destinationIds: string[];
  startDate: string;
  endDate: string;
  durationDays: number;
  travelStyle: 'Backpacker' | 'Balanced' | 'Premium';
  accommodationType: 'Hostels & Stays' | 'Boutique Hotels' | 'Luxury Resorts';
  transportType: 'Public Transit' | 'Rental Car' | 'Private Transfers';
  groupSize: number;
  days: PlannedDay[];
  estimatedTotalUSD: number;
  notes: string;
}

export type Currency = 'USD' | 'EUR' | 'GBP' | 'JPY' | 'AUD';

export interface CurrencyConfig {
  code: Currency;
  symbol: string;
  rateToUSD: number;
}

export interface ActiveFilters {
  keyword: string;
  region: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  maxDurationDays: number;
  sortBy: 'popular' | 'rating' | 'price-asc' | 'price-desc' | 'newest';
  travelerType: string;
  viewMode: 'grid' | 'map';
}
