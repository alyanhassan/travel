import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinationsData';
import { TOURS } from '../data/toursData';
import { EXPERIENCES } from '../data/experiencesData';
import { CategoryType } from '../types';
import { formatCurrency } from '../utils/currency';
import { InteractiveMap } from '../components/InteractiveMap';
import { DestinationSkeleton } from '../components/SkeletonCard';
import {
  Compass,
  Star,
  MapPin,
  Heart,
  ArrowRight,
  Sparkles,
  Flame,
  Calendar,
  Clock,
  ChevronRight,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';

const CATEGORIES: { label: CategoryType; icon: string; bg: string }[] = [
  { label: 'Beach', icon: '🏝️', bg: 'bg-amber-50 text-amber-900 border-amber-200' },
  { label: 'Adventure', icon: '🧗‍♂️', bg: 'bg-emerald-50 text-emerald-900 border-emerald-200' },
  { label: 'Luxury', icon: '✨', bg: 'bg-purple-50 text-purple-900 border-purple-200' },
  { label: 'Nature', icon: '🌲', bg: 'bg-green-50 text-green-900 border-green-200' },
  { label: 'Cultural', icon: '⛩️', bg: 'bg-rose-50 text-rose-900 border-rose-200' },
  { label: 'Road Trips', icon: '🚗', bg: 'bg-blue-50 text-blue-900 border-blue-200' },
  { label: 'Family', icon: '👨‍👩‍👧', bg: 'bg-sky-50 text-sky-900 border-sky-200' },
  { label: 'Solo Travel', icon: '🎒', bg: 'bg-orange-50 text-orange-900 border-orange-200' }
];

export const HomePage: React.FC = () => {
  const { navigateTo, currency, toggleSaveItem, isSaved } = useApp();
  const [activeCategory, setActiveCategory] = useState<CategoryType | 'All'>('All');
  const [isSimulatingLoad, setIsSimulatingLoad] = useState<boolean>(false);

  // Filtered list based on selected category
  const filteredDestinations = activeCategory === 'All'
    ? DESTINATIONS
    : DESTINATIONS.filter((d) => d.category === activeCategory);

  const trendingDestinations = DESTINATIONS.filter((d) => d.trending).slice(0, 8);
  const seasonalPicks = DESTINATIONS.filter((d) => d.seasonalPick).slice(0, 6);
  const featuredTours = TOURS.slice(0, 4);
  const popularExperiences = EXPERIENCES.slice(0, 4);

  const handleCategoryClick = (cat: CategoryType | 'All') => {
    setIsSimulatingLoad(true);
    setActiveCategory(cat);
    setTimeout(() => {
      setIsSimulatingLoad(false);
    }, 400);
  };

  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* 1. Travel Category Bar - Immediate Discovery */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8 pt-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900">
              Browse by Travel Vibe
            </h2>
            <p className="text-xs text-slate-500 font-medium">Select a category to customize your adventure feed</p>
          </div>
          <button
            onClick={() => navigateTo('destinations')}
            className="text-xs font-bold text-[#2563EB] hover:text-[#1d4ed8] flex items-center gap-1"
          >
            <span>View All 100 Destinations</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => handleCategoryClick('All')}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer border ${
              activeCategory === 'All'
                ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            🌍 All Adventures
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.label}
              onClick={() => handleCategoryClick(cat.label)}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer border flex items-center gap-2 ${
                activeCategory === cat.label
                  ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-md shadow-blue-500/20'
                  : `${cat.bg} hover:opacity-90`
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 2. Interactive Destination Grid */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-orange-100 flex items-center justify-center text-[#FF7A59]">
              <Flame className="w-5 h-5 fill-[#FF7A59]" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-black text-slate-900">Explore Destinations</h3>
              <p className="text-xs text-slate-500 font-medium">
                Showing {filteredDestinations.length} curated destinations
              </p>
            </div>
          </div>
        </div>

        {isSimulatingLoad ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <DestinationSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredDestinations.slice(0, 8).map((dest) => {
              const saved = isSaved(dest.id);
              return (
                <div
                  key={dest.id}
                  className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  {/* Image Container */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                    {/* Category Badge */}
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                      {dest.category}
                    </span>

                    {/* Wishlist Save Button */}
                    <button
                      onClick={() => toggleSaveItem('destination', dest)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 hover:bg-white backdrop-blur-md flex items-center justify-center text-slate-700 shadow-md transition-transform active:scale-90"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          saved ? 'fill-[#FF7A59] text-[#FF7A59]' : 'text-slate-600'
                        }`}
                      />
                    </button>

                    {/* Bottom overlay info */}
                    <div className="absolute bottom-3 left-3 right-3 text-white">
                      <span className="text-[10px] font-semibold text-slate-200 uppercase tracking-wider block">
                        {dest.country}
                      </span>
                      <h4 className="text-base font-bold leading-snug drop-shadow-sm">
                        {dest.name}
                      </h4>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-4 flex flex-col justify-between gap-3 flex-1">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1 font-bold text-slate-800">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span>{dest.rating}</span>
                        <span className="text-slate-400 font-normal">({dest.reviewCount})</span>
                      </div>
                      <span className="text-slate-500 font-medium">{dest.weatherPreview.temp}</span>
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-slate-400 font-bold block uppercase">
                          Est. Daily Cost
                        </span>
                        <span className="text-sm font-black text-[#2563EB]">
                          {formatCurrency(dest.avgDailyCost, currency)}
                        </span>
                      </div>

                      <button
                        onClick={() => navigateTo('destination-details', dest.id)}
                        className="px-3.5 py-1.5 bg-slate-900 hover:bg-[#2563EB] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1"
                      >
                        <span>Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 3. Interactive World Map View */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <InteractiveMap destinations={DESTINATIONS} />
      </section>

      {/* 4. Trending Trips / Tours Showcase */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-extrabold text-[#2563EB] uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded-full">
              Handcrafted Itineraries
            </span>
            <h3 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
              Trending Guided Expeditions
            </h3>
          </div>
          <button
            onClick={() => navigateTo('tours')}
            className="text-xs font-bold text-[#2563EB] hover:text-[#1d4ed8] flex items-center gap-1"
          >
            <span>Marketplace ({TOURS.length} Tours)</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredTours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-48">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 bg-slate-900/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-md">
                  {tour.durationDays} Days • {tour.difficulty}
                </span>
              </div>

              <div className="p-4 flex flex-col justify-between gap-3 flex-1">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    {tour.destinationName}, {tour.country}
                  </span>
                  <h4 className="font-bold text-slate-900 text-sm line-clamp-2 mt-0.5">
                    {tour.title}
                  </h4>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold block uppercase">
                      From
                    </span>
                    <span className="text-sm font-black text-[#FF7A59]">
                      {formatCurrency(tour.priceUSD, currency)}
                    </span>
                  </div>
                  <button
                    onClick={() => navigateTo('tour-details', tour.id)}
                    className="px-3.5 py-1.5 bg-slate-100 hover:bg-[#2563EB] hover:text-white text-slate-800 text-xs font-bold rounded-xl transition-colors"
                  >
                    View Tour
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Popular Local Experiences */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8 bg-slate-50 py-12 rounded-3xl border border-slate-200/60">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-extrabold text-[#FF7A59] uppercase tracking-wider bg-orange-100/60 px-2.5 py-1 rounded-full">
              Hosted by Locals
            </span>
            <h3 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
              Popular Immersive Experiences
            </h3>
          </div>
          <button
            onClick={() => navigateTo('experiences')}
            className="text-xs font-bold text-[#2563EB] hover:text-[#1d4ed8] flex items-center gap-1"
          >
            <span>Browse 50+ Experiences</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {popularExperiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all p-4 flex flex-col justify-between"
            >
              <div className="relative h-40 rounded-2xl overflow-hidden mb-3">
                <img
                  src={exp.image}
                  alt={exp.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 left-2 bg-white/90 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {exp.durationHours} hrs
                </span>
              </div>

              <div className="flex flex-col gap-2 flex-1 justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#2563EB] uppercase">
                    {exp.category}
                  </span>
                  <h4 className="font-bold text-slate-900 text-xs line-clamp-2 mt-0.5">
                    {exp.title}
                  </h4>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                  <img
                    src={exp.hostAvatar}
                    alt={exp.hostName}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span className="text-[11px] text-slate-600 font-semibold truncate">
                    Hosted by {exp.hostName}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs font-black text-slate-900">
                    {formatCurrency(exp.priceUSD, currency)} / person
                  </span>
                  <button
                    onClick={() => navigateTo('experience-details', exp.id)}
                    className="px-3 py-1 bg-[#2563EB] text-white text-[11px] font-bold rounded-xl"
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Seasonal Picks Banner */}
      <section className="max-w-7xl mx-auto w-full px-4 md:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="relative z-10 max-w-lg space-y-4">
            <span className="px-3 py-1 bg-[#FF7A59] text-white text-xs font-extrabold uppercase rounded-full tracking-wider">
              Seasonal Spotlight 2026
            </span>
            <h3 className="text-2xl md:text-4xl font-black leading-tight">
              Autumn Peak: Uncrowded Wonders
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Discover destinations enjoying golden hours, cool temperatures, and 40% lower accommodation rates this season.
            </p>
            <button
              onClick={() => navigateTo('explore')}
              className="px-6 py-3 bg-white text-slate-900 text-xs font-extrabold rounded-2xl hover:bg-slate-100 transition-colors inline-flex items-center gap-2 shadow-lg"
            >
              <span>Explore Seasonal List</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="relative z-10 grid grid-cols-2 gap-3 max-w-sm">
            {seasonalPicks.slice(0, 4).map((pick) => (
              <div
                key={pick.id}
                onClick={() => navigateTo('destination-details', pick.id)}
                className="group relative h-32 rounded-2xl overflow-hidden cursor-pointer border border-white/20 shadow-md"
              >
                <img
                  src={pick.image}
                  alt={pick.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 right-2 text-white">
                  <p className="text-[10px] font-bold uppercase opacity-80">{pick.country}</p>
                  <p className="text-xs font-black truncate">{pick.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
