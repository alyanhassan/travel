import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TOURS } from '../data/toursData';
import { formatCurrency } from '../utils/currency';
import { QuickBookingModal } from '../components/QuickBookingModal';
import {
  Search,
  Star,
  Clock,
  Users,
  ShieldCheck,
  ArrowRight,
  SlidersHorizontal,
  Calendar
} from 'lucide-react';

export const ToursPage: React.FC = () => {
  const { navigateTo, currency } = useApp();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(2000);
  const [selectedTourForModal, setSelectedTourForModal] = useState<any | null>(null);

  const filteredTours = TOURS.filter((tour) => {
    const matchesQuery =
      !searchQuery ||
      tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.destinationName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.country.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesDiff = selectedDifficulty === 'All' || tour.difficulty === selectedDifficulty;
    const matchesPrice = tour.priceUSD <= maxPrice;

    return matchesQuery && matchesDiff && matchesPrice;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Banner */}
      <div className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col gap-4">
        <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3 py-1 rounded-full w-fit">
          Curated Expeditions
        </span>
        <h1 className="text-3xl md:text-5xl font-black">Guided Tours Marketplace</h1>
        <p className="text-sm text-slate-300 max-w-xl">
          Browse 60 expertly guided group itineraries, private road trips, and multi-day trekking expeditions with guaranteed departures.
        </p>

        {/* Search Bar */}
        <div className="flex flex-col md:flex-row gap-3 mt-2">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filter tours by title, region, or country..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-2xl text-xs font-bold text-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            {['All', 'Easy', 'Moderate', 'Challenging'].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3.5 py-3 rounded-2xl text-xs font-bold transition-colors ${
                  selectedDifficulty === diff
                    ? 'bg-[#2563EB] text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Tours */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredTours.map((tour) => (
          <div
            key={tour.id}
            className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative h-56 overflow-hidden">
              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-4 left-4 bg-slate-900/90 text-white text-[11px] font-bold px-3 py-1 rounded-full backdrop-blur-md">
                {tour.durationDays} Days • {tour.difficulty}
              </span>
            </div>

            <div className="p-6 flex flex-col gap-4 flex-1 justify-between">
              <div>
                <span className="text-[10px] font-black text-[#2563EB] uppercase tracking-wider">
                  {tour.destinationName}, {tour.country}
                </span>
                <h3 className="text-lg font-black text-slate-900 leading-snug mt-1">
                  {tour.title}
                </h3>
              </div>

              <div className="flex items-center gap-4 text-xs font-semibold text-slate-600 bg-slate-50 p-3 rounded-2xl">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-slate-900">{tour.rating}</span>
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>{tour.groupSize}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block uppercase">Total Price</span>
                  <span className="text-lg font-black text-[#FF7A59]">
                    {formatCurrency(tour.priceUSD, currency)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => navigateTo('tour-details', tour.id)}
                    className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl"
                  >
                    Itinerary
                  </button>
                  <button
                    onClick={() => setSelectedTourForModal(tour)}
                    className="px-4 py-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-xl shadow-md"
                  >
                    Quick Book
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Booking Modal Component */}
      {selectedTourForModal && (
        <QuickBookingModal
          isOpen={!!selectedTourForModal}
          onClose={() => setSelectedTourForModal(null)}
          item={{
            id: selectedTourForModal.id,
            title: selectedTourForModal.title,
            priceUSD: selectedTourForModal.priceUSD,
            type: 'tour',
            destinationName: selectedTourForModal.destinationName
          }}
        />
      )}
    </div>
  );
};
