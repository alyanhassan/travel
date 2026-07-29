import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  SavedItem,
  PlannedTrip,
  Currency,
  ActiveFilters
} from '../types';
import { DESTINATIONS } from '../data/destinationsData';
import { TOURS } from '../data/toursData';
import { EXPERIENCES } from '../data/experiencesData';

interface AppContextType {
  activePage: string;
  selectedId: string | null;
  currency: Currency;
  savedItems: SavedItem[];
  plannedTrips: PlannedTrip[];
  toastMessage: string | null;
  searchFilters: ActiveFilters;
  setCurrency: (c: Currency) => void;
  setSearchFilters: React.Dispatch<React.SetStateAction<ActiveFilters>>;
  navigateTo: (page: string, id?: string | null) => void;
  toggleSaveItem: (type: 'destination' | 'tour' | 'experience' | 'guide', item: any) => void;
  isSaved: (id: string) => boolean;
  showToast: (message: string) => void;
  addPlannedTrip: (trip: PlannedTrip) => void;
  updatePlannedTrip: (trip: PlannedTrip) => void;
  deletePlannedTrip: (id: string) => void;
}

const DEFAULT_FILTERS: ActiveFilters = {
  keyword: '',
  region: 'All',
  category: 'All',
  minPrice: 0,
  maxPrice: 600,
  maxDurationDays: 14,
  sortBy: 'popular',
  travelerType: 'All',
  viewMode: 'grid'
};

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_SAVED: SavedItem[] = [
  {
    id: 'saved-1',
    type: 'destination',
    item: DESTINATIONS[0], // Bali
    savedAt: '2026-07-20'
  },
  {
    id: 'saved-2',
    type: 'tour',
    item: TOURS[1], // Kyoto tour
    savedAt: '2026-07-22'
  },
  {
    id: 'saved-3',
    type: 'experience',
    item: EXPERIENCES[0],
    savedAt: '2026-07-24'
  }
];

const INITIAL_TRIP: PlannedTrip = {
  id: 'trip-demo-1',
  title: 'My Dream Island & Cultural Trail 2026',
  destinationIds: ['dest-1', 'dest-2'],
  startDate: '2026-09-10',
  endDate: '2026-09-20',
  durationDays: 10,
  travelStyle: 'Balanced',
  accommodationType: 'Boutique Hotels',
  transportType: 'Public Transit',
  groupSize: 2,
  estimatedTotalUSD: 1850,
  notes: 'Focus on authentic local street food, photography at golden hour, and peaceful temple walks.',
  days: [
    {
      day: 1,
      title: 'Arrival in Bali & Ubud Exploration',
      items: [
        { id: 'item-1', type: 'destination', title: 'Check in at Ubud Boutique Stay', location: 'Ubud, Bali', costEstimate: 90 },
        { id: 'item-2', type: 'experience', title: 'Sunset Sacred Monkey Forest Walk', location: 'Ubud', costEstimate: 25 }
      ]
    },
    {
      day: 2,
      title: 'Rice Terraces & Cooking Masterclass',
      items: [
        { id: 'item-3', type: 'experience', title: 'Tegallalang Rice Terrace Sunrise Hike', location: 'Tegallalang', costEstimate: 15 },
        { id: 'item-4', type: 'experience', title: 'Authentic Balinese Cooking Class', location: 'Ubud Center', costEstimate: 45 }
      ]
    }
  ]
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [currency, setCurrency] = useState<Currency>('USD');
  const [savedItems, setSavedItems] = useState<SavedItem[]>(INITIAL_SAVED);
  const [plannedTrips, setPlannedTrips] = useState<PlannedTrip[]>([INITIAL_TRIP]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [searchFilters, setSearchFilters] = useState<ActiveFilters>(DEFAULT_FILTERS);

  // Scroll to top on navigation
  const navigateTo = (page: string, id: string | null = null) => {
    setActivePage(page);
    setSelectedId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  const isSaved = (id: string) => {
    return savedItems.some((s) => s.item.id === id);
  };

  const toggleSaveItem = (type: 'destination' | 'tour' | 'experience' | 'guide', item: any) => {
    if (isSaved(item.id)) {
      setSavedItems((prev) => prev.filter((s) => s.item.id !== item.id));
      showToast(`Removed "${item.name || item.title}" from Saved Trips`);
    } else {
      const newItem: SavedItem = {
        id: `saved-${Date.now()}`,
        type,
        item,
        savedAt: new Date().toISOString().split('T')[0]
      };
      setSavedItems((prev) => [newItem, ...prev]);
      showToast(`Saved "${item.name || item.title}" to Wishlist! ❤️`);
    }
  };

  const addPlannedTrip = (trip: PlannedTrip) => {
    setPlannedTrips((prev) => [trip, ...prev]);
    showToast(`Trip "${trip.title}" created successfully! 🗺️`);
  };

  const updatePlannedTrip = (trip: PlannedTrip) => {
    setPlannedTrips((prev) => prev.map((t) => (t.id === trip.id ? trip : t)));
    showToast(`Updated "${trip.title}"`);
  };

  const deletePlannedTrip = (id: string) => {
    setPlannedTrips((prev) => prev.filter((t) => t.id !== id));
    showToast('Planned trip removed.');
  };

  return (
    <AppContext.Provider
      value={{
        activePage,
        selectedId,
        currency,
        savedItems,
        plannedTrips,
        toastMessage,
        searchFilters,
        setCurrency,
        setSearchFilters,
        navigateTo,
        toggleSaveItem,
        isSaved,
        showToast,
        addPlannedTrip,
        updatePlannedTrip,
        deletePlannedTrip
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
