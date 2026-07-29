import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinationsData';
import { TOURS } from '../data/toursData';
import { EXPERIENCES } from '../data/experiencesData';
import { formatCurrency } from '../utils/currency';
import {
  Star,
  Heart,
  MapPin,
  Calendar,
  CloudSun,
  Utensils,
  Landmark,
  Compass,
  ArrowRight,
  CheckCircle2,
  DollarSign,
  PlusCircle,
  Share2
} from 'lucide-react';

export const DestinationDetailPage: React.FC = () => {
  const { selectedId, navigateTo, currency, toggleSaveItem, isSaved, showToast, addPlannedTrip } = useApp();

  const dest = DESTINATIONS.find((d) => d.id === selectedId) || DESTINATIONS[0];
  const [activePhoto, setActivePhoto] = useState<string>(dest.image);

  const saved = isSaved(dest.id);
  const relatedTours = TOURS.filter((t) => t.destinationId === dest.id || t.country === dest.country).slice(0, 3);
  const relatedExp = EXPERIENCES.filter((e) => e.destinationId === dest.id || e.destinationName === dest.name).slice(0, 3);
  const relatedDest = DESTINATIONS.filter((d) => d.id !== dest.id && (d.category === dest.category || d.region === dest.region)).slice(0, 4);

  const handleAddToPlanner = () => {
    addPlannedTrip({
      id: `trip-${Date.now()}`,
      title: `Custom ${dest.name} Discovery`,
      destinationIds: [dest.id],
      startDate: '2026-09-01',
      endDate: '2026-09-07',
      durationDays: 7,
      travelStyle: 'Balanced',
      accommodationType: 'Boutique Hotels',
      transportType: 'Public Transit',
      groupSize: 2,
      estimatedTotalUSD: dest.avgDailyCost * 7,
      notes: `Added from ${dest.name} page.`,
      days: [
        {
          day: 1,
          title: `Arrival & Exploration in ${dest.name}`,
          items: [
            { id: `item-1`, type: 'destination', title: `Check-in & Walk through ${dest.name}`, location: dest.name, costEstimate: dest.avgDailyCost }
          ]
        }
      ]
    });
    navigateTo('trip-planner');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Top Header & Save Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-1">
            <span className="text-[#2563EB] cursor-pointer" onClick={() => navigateTo('destinations')}>Destinations</span>
            <span>/</span>
            <span>{dest.region}</span>
            <span>/</span>
            <span className="text-slate-900">{dest.country}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900">{dest.name}</h1>
          <div className="flex items-center gap-3 mt-2 text-xs font-semibold text-slate-600">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-bold text-slate-900">{dest.rating}</span>
              <span>({dest.reviewCount} traveler reviews)</span>
            </div>
            <span>•</span>
            <span className="bg-blue-50 text-[#2563EB] px-2.5 py-0.5 rounded-full font-bold uppercase">{dest.category}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => toggleSaveItem('destination', dest)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 border transition-all ${
              saved
                ? 'bg-orange-50 text-[#FF7A59] border-orange-200'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-[#FF7A59]' : ''}`} />
            <span>{saved ? 'Saved to Wishlist' : 'Save Destination'}</span>
          </button>

          <button
            onClick={handleAddToPlanner}
            className="px-5 py-2.5 bg-[#FF7A59] hover:bg-[#e06849] text-white text-xs font-bold rounded-2xl shadow-lg shadow-orange-500/20 flex items-center gap-2 transition-all hover:scale-105"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add to Trip Planner</span>
          </button>
        </div>
      </div>

      {/* Large Photography Gallery */}
      <div className="flex flex-col gap-3">
        <div className="relative w-full h-[450px] md:h-[550px] rounded-3xl overflow-hidden shadow-xl">
          <img
            src={activePhoto}
            alt={dest.name}
            className="w-full h-full object-cover transition-all duration-500"
          />
        </div>
        <div className="grid grid-cols-4 gap-3">
          {dest.gallery.map((imgUrl, idx) => (
            <button
              key={idx}
              onClick={() => setActivePhoto(imgUrl)}
              className={`h-24 rounded-2xl overflow-hidden border-2 transition-all ${
                activePhoto === imgUrl ? 'border-[#2563EB] scale-95 shadow-md' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img src={imgUrl} alt={`${dest.name} thumbnail ${idx}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Overview & Weather & Budget Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Left Details */}
        <div className="lg:col-span-2 flex flex-col gap-8">
          {/* About Overview */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-4">
            <h3 className="text-xl font-black text-slate-900">About {dest.name}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{dest.description}</p>
          </div>

          {/* Highlights & Top Activities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-3">
              <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#2563EB]" />
                <span>Destination Highlights</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-700 font-medium">
                {dest.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-3">
              <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#FF7A59]" />
                <span>Top Recommended Activities</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-700 font-medium">
                {dest.topActivities.map((act, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-orange-100 text-[#FF7A59] font-bold text-[10px] flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Local Recommendations (Restaurants & Attractions) */}
          <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xl font-black text-slate-900">Local insider Curations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[#FF7A59]" />
                  <span>Top Dining & Food Spots</span>
                </h4>
                <div className="space-y-2">
                  {dest.localRecommendations.restaurants.map((r, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-2xl text-xs font-bold text-slate-800">
                      {r}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <Landmark className="w-4 h-4 text-[#2563EB]" />
                  <span>Must-Visit Landmarks</span>
                </h4>
                <div className="space-y-2">
                  {dest.localRecommendations.attractions.map((a, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-2xl text-xs font-bold text-slate-800">
                      {a}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sticky Sidebar: Weather & Budget Preview */}
        <div className="flex flex-col gap-6">
          {/* Weather Preview Card */}
          <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white p-6 rounded-3xl shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase text-[#FF7A59]">Live Weather Forecast</span>
              <CloudSun className="w-6 h-6 text-amber-300" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black">{dest.weatherPreview.temp}</span>
              <span className="text-sm font-semibold text-slate-300">{dest.weatherPreview.condition}</span>
            </div>
            <div className="pt-3 border-t border-slate-800 text-xs text-slate-300 space-y-1">
              <p><span className="font-bold text-white">Best Season:</span> {dest.bestTimeToVisit}</p>
              <p><span className="font-bold text-white">Ideal Months:</span> {dest.weatherPreview.bestMonths}</p>
            </div>
          </div>

          {/* Budget Breakdown Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md space-y-4">
            <h4 className="text-base font-black text-slate-900">Estimated Daily Expenses</h4>
            <div className="text-2xl font-black text-[#2563EB]">
              {formatCurrency(dest.avgDailyCost, currency)} <span className="text-xs font-medium text-slate-500">/ day / person</span>
            </div>

            <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex justify-between">
                <span>Accommodation:</span>
                <span className="font-bold text-slate-900">{formatCurrency(Math.round(dest.avgDailyCost * 0.45), currency)}</span>
              </div>
              <div className="flex justify-between">
                <span>Meals & Dining:</span>
                <span className="font-bold text-slate-900">{formatCurrency(Math.round(dest.avgDailyCost * 0.3), currency)}</span>
              </div>
              <div className="flex justify-between">
                <span>Activities & Entry:</span>
                <span className="font-bold text-slate-900">{formatCurrency(Math.round(dest.avgDailyCost * 0.2), currency)}</span>
              </div>
            </div>

            <button
              onClick={() => navigateTo('budget-calculator')}
              className="w-full py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 text-xs font-bold rounded-xl transition-colors"
            >
              Open Full Budget Calculator
            </button>
          </div>
        </div>
      </div>

      {/* Related Destinations */}
      <div className="pt-8 border-t border-slate-200">
        <h3 className="text-xl font-black text-slate-900 mb-6">Related Destinations You Might Like</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedDest.map((rel) => (
            <div
              key={rel.id}
              onClick={() => navigateTo('destination-details', rel.id)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-md cursor-pointer transition-all p-3"
            >
              <img src={rel.image} alt={rel.name} className="w-full h-36 rounded-xl object-cover mb-2 group-hover:scale-105 transition-transform" />
              <p className="text-[10px] font-bold text-slate-400 uppercase">{rel.country}</p>
              <h4 className="text-sm font-bold text-slate-900">{rel.name}</h4>
              <p className="text-xs font-black text-[#2563EB] mt-1">{formatCurrency(rel.avgDailyCost, currency)}/day</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
