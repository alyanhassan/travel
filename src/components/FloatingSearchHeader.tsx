import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Currency } from '../types';
import { CURRENCIES } from '../utils/currency';
import {
  Compass,
  Search,
  Calendar,
  Users,
  Sparkles,
  Heart,
  Globe,
  User,
  SlidersHorizontal,
  ChevronDown,
  MapPin,
  Bookmark,
  Check,
  Menu,
  X,
  Plus
} from 'lucide-react';

export const FloatingSearchHeader: React.FC = () => {
  const {
    activePage,
    navigateTo,
    savedItems,
    currency,
    setCurrency,
    searchFilters,
    setSearchFilters
  } = useApp();

  const [destQuery, setDestQuery] = useState<string>('');
  const [showDestDropdown, setShowDestDropdown] = useState<boolean>(false);
  const [showDateDropdown, setShowDateDropdown] = useState<boolean>(false);
  const [showTravelersDropdown, setShowTravelersDropdown] = useState<boolean>(false);
  const [showTypeDropdown, setShowTypeDropdown] = useState<boolean>(false);
  const [showProfileMenu, setShowProfileMenu] = useState<boolean>(false);
  const [showCurrencyMenu, setShowCurrencyMenu] = useState<boolean>(false);
  const [showMobileNav, setShowMobileNav] = useState<boolean>(false);

  const [selectedDates, setSelectedDates] = useState<string>('Anytime');
  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [selectedType, setSelectedType] = useState<string>('All Experiences');

  const popularDestinations = ['Bali, Indonesia', 'Kyoto, Japan', 'Amalfi, Italy', 'Reykjavik, Iceland', 'Cape Town, SA'];
  const experienceTypes = ['All Experiences', 'Beach & Water', 'Culture & Heritage', 'Nature & Wildlife', 'Road Trips', 'Food & Culinary'];

  const handleExecuteSearch = () => {
    setSearchFilters((prev) => ({
      ...prev,
      keyword: destQuery,
      category: selectedType === 'All Experiences' ? 'All' : selectedType
    }));
    setShowDestDropdown(false);
    setShowDateDropdown(false);
    setShowTravelersDropdown(false);
    setShowTypeDropdown(false);
    navigateTo('explore');
  };

  return (
    <header className="sticky top-0 z-40 w-full pt-3 pb-2 px-4 md:px-8 bg-white/80 backdrop-blur-md transition-all border-b border-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col gap-3">
        {/* Main Floating Bar Row */}
        <div className="flex items-center justify-between gap-3">
          {/* Brand Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 group text-left cursor-pointer flex-shrink-0"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#2563EB] to-[#FF7A59] p-0.5 shadow-md shadow-blue-500/10 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-white rounded-[14px] flex items-center justify-center">
                <Compass className="w-6 h-6 text-[#2563EB] group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
            <div>
              <span className="text-xl font-black tracking-tight text-slate-900 block leading-none">
                NOMADLY
              </span>
              <span className="text-[10px] font-bold text-[#FF7A59] tracking-wider uppercase">
                Adventure awaits
              </span>
            </div>
          </button>

          {/* FLOATING SEARCH NAVIGATION SYSTEM (Desktop & Tablet) */}
          <div className="hidden lg:flex items-center bg-white rounded-full p-1.5 shadow-lg shadow-slate-200/80 border border-slate-200/80 relative flex-1 max-w-2xl">
            {/* 1. Destination Search */}
            <div className="relative flex-1 px-4 border-r border-slate-200/80">
              <label className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                Where to
              </label>
              <input
                type="text"
                placeholder="Search destinations, cities..."
                value={destQuery}
                onFocus={() => setShowDestDropdown(true)}
                onChange={(e) => setDestQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleExecuteSearch()}
                className="w-full text-xs font-bold text-slate-800 bg-transparent focus:outline-none placeholder:text-slate-400 placeholder:font-normal"
              />
              {/* Autocomplete Dropdown */}
              {showDestDropdown && (
                <div className="absolute top-14 left-0 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2 px-2">
                    Popular Right Now
                  </span>
                  <div className="flex flex-col gap-1">
                    {popularDestinations.map((dest) => (
                      <button
                        key={dest}
                        onClick={() => {
                          setDestQuery(dest);
                          setShowDestDropdown(false);
                        }}
                        className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-slate-50 text-xs text-slate-700 font-medium text-left transition-colors"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>{dest}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 2. Dates Picker */}
            <div className="relative px-4 border-r border-slate-200/80 cursor-pointer">
              <button
                onClick={() => setShowDateDropdown(!showDateDropdown)}
                className="text-left w-full focus:outline-none"
              >
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                  When
                </span>
                <span className="text-xs font-bold text-slate-800 block truncate">
                  {selectedDates}
                </span>
              </button>
              {showDateDropdown && (
                <div className="absolute top-14 left-0 w-52 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 z-50">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2 px-1">
                    Select Dates
                  </span>
                  {['Anytime', 'This Weekend', 'Next Month', 'Autumn 2026', 'Winter Holidays'].map((d) => (
                    <button
                      key={d}
                      onClick={() => {
                        setSelectedDates(d);
                        setShowDateDropdown(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 text-xs font-medium hover:bg-blue-50 rounded-xl text-slate-700"
                    >
                      {d}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 3. Travelers Counter */}
            <div className="relative px-4 border-r border-slate-200/80 cursor-pointer">
              <button
                onClick={() => setShowTravelersDropdown(!showTravelersDropdown)}
                className="text-left w-full focus:outline-none"
              >
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                  Who
                </span>
                <span className="text-xs font-bold text-slate-800 block whitespace-nowrap">
                  {travelersCount} Traveler{travelersCount > 1 ? 's' : ''}
                </span>
              </button>
              {showTravelersDropdown && (
                <div className="absolute top-14 left-0 w-48 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Guests</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setTravelersCount((c) => Math.max(1, c - 1))}
                        className="w-6 h-6 rounded-md bg-slate-100 text-xs font-bold"
                      >
                        -
                      </button>
                      <span className="text-xs font-black">{travelersCount}</span>
                      <button
                        onClick={() => setTravelersCount((c) => Math.min(10, c + 1))}
                        className="w-6 h-6 rounded-md bg-slate-100 text-xs font-bold"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* 4. Experience Type */}
            <div className="relative px-4 cursor-pointer">
              <button
                onClick={() => setShowTypeDropdown(!showTypeDropdown)}
                className="text-left w-full focus:outline-none"
              >
                <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                  Experience
                </span>
                <span className="text-xs font-bold text-slate-800 block truncate max-w-[100px]">
                  {selectedType}
                </span>
              </button>
              {showTypeDropdown && (
                <div className="absolute top-14 right-0 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 z-50">
                  {experienceTypes.map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setSelectedType(t);
                        setShowTypeDropdown(false);
                      }}
                      className="w-full text-left px-2.5 py-1.5 text-xs font-medium hover:bg-orange-50 rounded-xl text-slate-700"
                    >
                      {t}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Execute Button */}
            <button
              onClick={handleExecuteSearch}
              className="w-10 h-10 rounded-full bg-[#FF7A59] hover:bg-[#e06849] text-white flex items-center justify-center shadow-md flex-shrink-0 transition-transform active:scale-95"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Right Action Icons & Menus */}
          <div className="flex items-center gap-2">
            {/* Currency Switcher */}
            <div className="relative">
              <button
                onClick={() => setShowCurrencyMenu(!showCurrencyMenu)}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{currency}</span>
              </button>
              {showCurrencyMenu && (
                <div className="absolute top-11 right-0 w-36 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50">
                  {Object.keys(CURRENCIES).map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCurrency(c as Currency);
                        setShowCurrencyMenu(false);
                      }}
                      className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      <span>{c}</span>
                      {currency === c && <Check className="w-3.5 h-3.5 text-[#2563EB]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Saved Trips Counter */}
            <button
              onClick={() => navigateTo('saved-trips')}
              className="relative px-3.5 py-2 bg-orange-50 hover:bg-orange-100 text-[#FF7A59] rounded-full text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Heart className="w-4 h-4 fill-[#FF7A59]" />
              <span className="hidden sm:inline">Saved</span>
              <span className="w-5 h-5 rounded-full bg-[#FF7A59] text-white text-[10px] font-black flex items-center justify-center">
                {savedItems.length}
              </span>
            </button>

            {/* Profile Drawer Menu Button */}
            <div className="relative">
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="p-2.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 transition-colors flex items-center gap-1"
              >
                <User className="w-4 h-4 text-[#4F8EF7]" />
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>
              {showProfileMenu && (
                <div className="absolute top-12 right-0 w-60 bg-white rounded-2xl shadow-2xl border border-slate-100 p-3 z-50 text-xs">
                  <div className="px-3 py-2 border-b border-slate-100 mb-2">
                    <p className="font-bold text-slate-900">Explorer Profile</p>
                    <p className="text-[10px] text-slate-400">alyn@nomadly.app</p>
                  </div>
                  <button
                    onClick={() => {
                      navigateTo('trip-planner');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 font-semibold text-slate-700"
                  >
                    🗺️ My Active Itineraries
                  </button>
                  <button
                    onClick={() => {
                      navigateTo('saved-trips');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 font-semibold text-slate-700"
                  >
                    ❤️ Wishlist ({savedItems.length})
                  </button>
                  <button
                    onClick={() => {
                      navigateTo('budget-calculator');
                      setShowProfileMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-slate-50 font-semibold text-slate-700"
                  >
                    💰 Travel Budget Calculator
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setShowMobileNav(!showMobileNav)}
              className="lg:hidden p-2 rounded-full bg-slate-100 text-slate-800 hover:bg-slate-200"
            >
              {showMobileNav ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Floating Search Bar (Mobile input) */}
        <div className="lg:hidden flex items-center bg-white rounded-full px-3 py-2 shadow-md border border-slate-200 gap-2">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search destinations, tours, guides..."
            value={destQuery}
            onChange={(e) => setDestQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleExecuteSearch()}
            className="w-full text-xs font-semibold focus:outline-none"
          />
          <button
            onClick={handleExecuteSearch}
            className="px-3 py-1 bg-[#2563EB] text-white rounded-full text-xs font-bold"
          >
            Go
          </button>
        </div>

        {/* Primary Sub-Navigation Bar */}
        <nav className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none text-xs font-bold text-slate-600 border-t border-slate-100 pt-2">
          {[
            { id: 'home', label: 'Explore All' },
            { id: 'destinations', label: 'Destinations' },
            { id: 'tours', label: 'Tours Marketplace' },
            { id: 'experiences', label: 'Local Experiences' },
            { id: 'trip-planner', label: 'Trip Planner' },
            { id: 'budget-calculator', label: 'Budget Calculator' },
            { id: 'community', label: 'Community Stories' },
            { id: 'reviews', label: 'Traveler Reviews' },
            { id: 'guides', label: 'Travel Guides' },
            { id: 'about', label: 'About Nomadly' },
            { id: 'contact', label: 'Support & Help' }
          ].map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => navigateTo(tab.id)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2563EB] text-white shadow-sm font-extrabold'
                    : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer Menu Overlay */}
      {showMobileNav && (
        <div className="lg:hidden fixed inset-x-0 top-[110px] bg-white border-b border-slate-200 shadow-2xl p-5 z-50 flex flex-col gap-2">
          {[
            { id: 'home', label: 'Home Discovery' },
            { id: 'explore', label: 'Explore & Search' },
            { id: 'destinations', label: '100 Destinations' },
            { id: 'tours', label: 'Tours Marketplace' },
            { id: 'experiences', label: 'Local Experiences' },
            { id: 'trip-planner', label: 'Interactive Trip Planner' },
            { id: 'budget-calculator', label: 'Budget Calculator' },
            { id: 'saved-trips', label: `Saved Wishlist (${savedItems.length})` },
            { id: 'community', label: 'Community Stories' },
            { id: 'guides', label: 'Travel Guides' },
            { id: 'faq', label: 'FAQ & Help' }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                navigateTo(item.id);
                setShowMobileNav(false);
              }}
              className="text-left py-2 px-3 rounded-xl hover:bg-slate-50 text-sm font-bold text-slate-800"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
