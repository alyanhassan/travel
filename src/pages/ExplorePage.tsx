import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinationsData';
import { CategoryType, RegionType } from '../types';
import { formatCurrency } from '../utils/currency';
import { InteractiveMap } from '../components/InteractiveMap';
import {
  Search,
  SlidersHorizontal,
  Map,
  Grid,
  Star,
  MapPin,
  Heart,
  ArrowRight,
  X,
  Compass,
  DollarSign
} from 'lucide-react';

export const ExplorePage: React.FC = () => {
  const { navigateTo, currency, toggleSaveItem, isSaved, searchFilters, setSearchFilters } = useApp();

  const [keyword, setKeyword] = useState<string>(searchFilters.keyword || '');
  const [selectedRegion, setSelectedRegion] = useState<string>(searchFilters.region || 'All');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchFilters.category || 'All');
  const [maxPrice, setMaxPrice] = useState<number>(searchFilters.maxPrice || 500);
  const [sortBy, setSortBy] = useState<'popular' | 'rating' | 'price-asc' | 'price-desc'>('popular');
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');

  const REGIONS: Array<RegionType | 'All'> = ['All', 'Europe', 'Asia', 'Middle East', 'North America', 'South America', 'Africa', 'Oceania'];
  const CATEGORIES: Array<CategoryType | 'All'> = ['All', 'Beach', 'Adventure', 'Luxury', 'Nature', 'Cultural', 'Road Trips', 'Family', 'Solo Travel'];

  // Filter logic
  let filtered = DESTINATIONS.filter((dest) => {
    const matchesKeyword =
      !keyword ||
      dest.name.toLowerCase().includes(keyword.toLowerCase()) ||
      dest.country.toLowerCase().includes(keyword.toLowerCase()) ||
      dest.description.toLowerCase().includes(keyword.toLowerCase());

    const matchesRegion = selectedRegion === 'All' || dest.region === selectedRegion;
    const matchesCategory = selectedCategory === 'All' || dest.category === selectedCategory;
    const matchesPrice = dest.avgDailyCost <= maxPrice;

    return matchesKeyword && matchesRegion && matchesCategory && matchesPrice;
  });

  // Sorting
  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price-asc') return a.avgDailyCost - b.avgDailyCost;
    if (sortBy === 'price-desc') return b.avgDailyCost - a.avgDailyCost;
    return b.reviewCount - a.reviewCount; // popular
  });

  const handleResetFilters = () => {
    setKeyword('');
    setSelectedRegion('All');
    setSelectedCategory('All');
    setMaxPrice(500);
    setSortBy('popular');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 flex flex-col gap-8">
      {/* Search Header Banner */}
      <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl border border-slate-800 shadow-xl flex flex-col gap-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3 py-1 rounded-full">
              Explore Engine
            </span>
            <h1 className="text-2xl md:text-3xl font-black mt-2">
              Discover Destinations Worldwide
            </h1>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center bg-slate-800 p-1 rounded-2xl border border-slate-700 w-fit">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
                viewMode === 'grid' ? 'bg-[#2563EB] text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Grid className="w-4 h-4" />
              <span>Grid List</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors ${
                viewMode === 'map' ? 'bg-[#2563EB] text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Map className="w-4 h-4" />
              <span>Interactive Map</span>
            </button>
          </div>
        </div>

        {/* Search Bar Input */}
        <div className="flex flex-col md:flex-row items-center gap-3">
          <div className="flex-1 w-full relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by destination name, country, experience..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-slate-800/80 border border-slate-700 rounded-2xl text-xs font-semibold text-white focus:outline-none focus:border-[#2563EB]"
            />
            {keyword && (
              <button
                onClick={() => setKeyword('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-4 py-3.5 bg-slate-800 border border-slate-700 rounded-2xl text-xs font-bold text-white focus:outline-none"
            >
              <option value="popular">Most Popular</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Filter & Content Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Filter Sidebar */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col gap-6 h-fit">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2 font-black text-slate-900 text-sm">
              <SlidersHorizontal className="w-4 h-4 text-[#2563EB]" />
              <span>Advanced Filters</span>
            </div>
            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-[#FF7A59] hover:underline"
            >
              Reset All
            </button>
          </div>

          {/* Region Selector */}
          <div>
            <label className="text-xs font-extrabold text-slate-700 block mb-2">Region / Continent</label>
            <div className="flex flex-wrap gap-1.5">
              {REGIONS.map((reg) => (
                <button
                  key={reg}
                  onClick={() => setSelectedRegion(reg)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    selectedRegion === reg
                      ? 'bg-[#2563EB] text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>

          {/* Category Selector */}
          <div>
            <label className="text-xs font-extrabold text-slate-700 block mb-2">Travel Category</label>
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#FF7A59] text-white font-bold'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <div className="flex justify-between items-center mb-2 text-xs">
              <span className="font-extrabold text-slate-700">Max Est. Daily Cost</span>
              <span className="font-black text-[#2563EB]">{formatCurrency(maxPrice, currency)}/day</span>
            </div>
            <input
              type="range"
              min="50"
              max="600"
              step="25"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#2563EB] cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-bold mt-1">
              <span>$50</span>
              <span>$600+</span>
            </div>
          </div>
        </div>

        {/* Right Content View */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <p className="text-xs font-extrabold text-slate-600">
              Showing <span className="text-[#2563EB]">{filtered.length}</span> destinations matching your criteria
            </p>
          </div>

          {viewMode === 'map' ? (
            <InteractiveMap destinations={filtered} />
          ) : filtered.length === 0 ? (
            <div className="bg-slate-50 p-12 rounded-3xl text-center flex flex-col items-center gap-3 border border-slate-200">
              <Compass className="w-12 h-12 text-slate-400" />
              <h3 className="text-base font-bold text-slate-800">No destinations match your exact filters</h3>
              <p className="text-xs text-slate-500 max-w-sm">Try broadening your search or resetting filters to see more results.</p>
              <button
                onClick={handleResetFilters}
                className="mt-2 px-4 py-2 bg-[#2563EB] text-white text-xs font-bold rounded-xl"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((dest) => {
                const saved = isSaved(dest.id);
                return (
                  <div
                    key={dest.id}
                    className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all flex flex-col justify-between"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={dest.image}
                        alt={dest.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-md text-slate-900 text-[10px] font-black px-2.5 py-1 rounded-full uppercase shadow-sm">
                        {dest.category}
                      </span>
                      <button
                        onClick={() => toggleSaveItem('destination', dest)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-slate-700 shadow-md transition-transform active:scale-90"
                      >
                        <Heart className={`w-4 h-4 ${saved ? 'fill-[#FF7A59] text-[#FF7A59]' : 'text-slate-600'}`} />
                      </button>
                      <div className="absolute bottom-3 left-3 right-3 text-white">
                        <span className="text-[10px] font-semibold text-slate-200 uppercase">{dest.country}</span>
                        <h4 className="text-base font-bold leading-snug">{dest.name}</h4>
                      </div>
                    </div>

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
                          <span className="text-[10px] text-slate-400 font-bold block uppercase">Est. Daily</span>
                          <span className="text-sm font-black text-[#2563EB]">
                            {formatCurrency(dest.avgDailyCost, currency)}
                          </span>
                        </div>
                        <button
                          onClick={() => navigateTo('destination-details', dest.id)}
                          className="px-3 py-1.5 bg-slate-900 hover:bg-[#2563EB] text-white text-xs font-bold rounded-xl transition-colors flex items-center gap-1"
                        >
                          <span>Explore</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
