import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinationsData';
import { formatCurrency } from '../utils/currency';
import {
  Heart,
  Trash2,
  ArrowRight,
  Compass,
  Star,
  SlidersHorizontal,
  CheckCircle2
} from 'lucide-react';

export const SavedTripsPage: React.FC = () => {
  const { savedItems, toggleSaveItem, navigateTo, currency } = useApp();
  const [showComparison, setShowComparison] = useState<boolean>(false);

  // Saved destinations specifically for comparison
  const savedDests = savedItems.filter((s) => s.type === 'destination').map((s) => s.item as any);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
            Your Personal Wishlist
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-slate-900 mt-2">Saved Trips & Wishlist</h1>
          <p className="text-xs text-slate-500 font-medium">You have saved {savedItems.length} adventures</p>
        </div>

        {savedDests.length >= 2 && (
          <button
            onClick={() => setShowComparison(!showComparison)}
            className="px-5 py-2.5 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-2xl shadow-md flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>{showComparison ? 'Hide Comparison' : `Compare ${savedDests.length} Saved Destinations`}</span>
          </button>
        )}
      </div>

      {/* Destination Side-by-Side Comparison Matrix */}
      {showComparison && savedDests.length >= 2 && (
        <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl overflow-x-auto border border-slate-800 space-y-4">
          <h3 className="text-lg font-black text-white">Side-by-Side Destination Comparison</h3>
          <table className="w-full text-left text-xs text-slate-300 min-w-[600px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 font-bold uppercase">
                <th className="py-3 px-2">Attribute</th>
                {savedDests.slice(0, 3).map((d) => (
                  <th key={d.id} className="py-3 px-2 text-white font-black text-sm">{d.name}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              <tr>
                <td className="py-3 px-2 font-bold text-slate-400">Country</td>
                {savedDests.slice(0, 3).map((d) => <td key={d.id} className="py-3 px-2">{d.country}</td>)}
              </tr>
              <tr>
                <td className="py-3 px-2 font-bold text-slate-400">Rating</td>
                {savedDests.slice(0, 3).map((d) => <td key={d.id} className="py-3 px-2 font-bold text-amber-400">★ {d.rating}</td>)}
              </tr>
              <tr>
                <td className="py-3 px-2 font-bold text-slate-400">Daily Est. Cost</td>
                {savedDests.slice(0, 3).map((d) => <td key={d.id} className="py-3 px-2 font-black text-[#FF7A59]">{formatCurrency(d.avgDailyCost, currency)}</td>)}
              </tr>
              <tr>
                <td className="py-3 px-2 font-bold text-slate-400">Best Season</td>
                {savedDests.slice(0, 3).map((d) => <td key={d.id} className="py-3 px-2">{d.bestTimeToVisit}</td>)}
              </tr>
              <tr>
                <td className="py-3 px-2 font-bold text-slate-400">Category</td>
                {savedDests.slice(0, 3).map((d) => <td key={d.id} className="py-3 px-2">{d.category}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Main Saved List */}
      {savedItems.length === 0 ? (
        <div className="bg-slate-50 p-12 rounded-3xl text-center flex flex-col items-center gap-4 border border-slate-200 my-8">
          <Heart className="w-16 h-16 text-slate-300" />
          <h3 className="text-xl font-black text-slate-800">Your wishlist is empty!</h3>
          <p className="text-xs text-slate-500 max-w-sm">
            Explore our 100 destinations, tours, and experiences and tap the heart icon to save your favorites here.
          </p>
          <button
            onClick={() => navigateTo('destinations')}
            className="px-6 py-3 bg-[#2563EB] text-white text-xs font-bold rounded-2xl shadow-md"
          >
            Explore Destinations
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedItems.map((saved) => {
            const item = saved.item as any;
            return (
              <div
                key={saved.id}
                className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md p-4 flex flex-col justify-between"
              >
                <div className="relative h-44 rounded-2xl overflow-hidden mb-3">
                  <img src={item.image} alt={item.name || item.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                    {saved.type}
                  </span>
                  <button
                    onClick={() => toggleSaveItem(saved.type, item)}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 text-rose-500 flex items-center justify-center shadow-md"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-col gap-2 flex-1 justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                      {item.country || item.destinationName || 'Nomadly Item'}
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm line-clamp-2 mt-0.5">
                      {item.name || item.title}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-black text-[#2563EB]">
                      {item.avgDailyCost
                        ? `${formatCurrency(item.avgDailyCost, currency)}/day`
                        : formatCurrency(item.priceUSD || 100, currency)}
                    </span>

                    <button
                      onClick={() => navigateTo(saved.type === 'destination' ? 'destination-details' : 'tour-details', item.id)}
                      className="px-3 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-xl flex items-center gap-1"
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
  );
};
