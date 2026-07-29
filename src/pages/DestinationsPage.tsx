import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinationsData';
import { CategoryType } from '../types';
import { formatCurrency } from '../utils/currency';
import { Star, Heart, ArrowRight, Compass, Sparkles } from 'lucide-react';

const CATEGORIES: CategoryType[] = [
  'Beach',
  'Adventure',
  'Luxury',
  'Nature',
  'Cultural',
  'Road Trips',
  'Family',
  'Solo Travel'
];

export const DestinationsPage: React.FC = () => {
  const { navigateTo, currency, toggleSaveItem, isSaved } = useApp();
  const [activeCat, setActiveCat] = useState<CategoryType | 'All'>('All');

  const filtered = activeCat === 'All'
    ? DESTINATIONS
    : DESTINATIONS.filter((d) => d.category === activeCat);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Banner */}
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col gap-4 relative overflow-hidden">
        <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3 py-1 rounded-full w-fit">
          100 World Destinations
        </span>
        <h1 className="text-3xl md:text-5xl font-black max-w-xl leading-tight">
          Find Your Ideal Travel Vibe
        </h1>
        <p className="text-sm text-slate-300 max-w-lg">
          Filter our curated index of 100 global destinations by travel style, daily budget, and weather conditions.
        </p>
      </div>

      {/* Categories Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setActiveCat('All')}
          className={`px-5 py-3 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all border ${
            activeCat === 'All'
              ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-lg shadow-blue-500/20'
              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
          }`}
        >
          All (100)
        </button>
        {CATEGORIES.map((cat) => {
          const count = DESTINATIONS.filter((d) => d.category === cat).length;
          return (
            <button
              key={cat}
              onClick={() => setActiveCat(cat)}
              className={`px-5 py-3 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-all border flex items-center gap-2 ${
                activeCat === cat
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-lg shadow-blue-500/20'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span>{cat}</span>
              <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                activeCat === cat ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Grid of Large Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((dest) => {
          const saved = isSaved(dest.id);
          return (
            <div
              key={dest.id}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />

                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-slate-900 text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider">
                  {dest.category}
                </span>

                <button
                  onClick={() => toggleSaveItem('destination', dest)}
                  className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-slate-700 shadow-md transition-transform active:scale-90"
                >
                  <Heart className={`w-5 h-5 ${saved ? 'fill-[#FF7A59] text-[#FF7A59]' : 'text-slate-600'}`} />
                </button>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                    {dest.country}
                  </span>
                  <h3 className="text-xl font-bold leading-tight">{dest.name}</h3>
                </div>
              </div>

              <div className="p-6 flex flex-col gap-4">
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {dest.description}
                </p>

                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 pt-2 border-t border-slate-100">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-bold">{dest.rating}</span>
                    <span className="text-slate-400 font-normal">({dest.reviewCount} reviews)</span>
                  </div>
                  <span className="text-[#FF7A59] font-bold">{dest.weatherPreview.temp}</span>
                </div>

                <div className="flex items-center justify-between pt-2">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase">Est. Daily Budget</span>
                    <span className="text-base font-black text-[#2563EB]">
                      {formatCurrency(dest.avgDailyCost, currency)}
                    </span>
                  </div>

                  <button
                    onClick={() => navigateTo('destination-details', dest.id)}
                    className="px-5 py-2.5 bg-slate-900 hover:bg-[#2563EB] text-white text-xs font-bold rounded-2xl transition-colors flex items-center gap-2"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
