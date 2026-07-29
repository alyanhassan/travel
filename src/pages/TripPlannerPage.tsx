import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinationsData';
import { PlannedTrip, PlannedDay } from '../types';
import { formatCurrency } from '../utils/currency';
import {
  Compass,
  Plus,
  Trash2,
  Calendar,
  Sparkles,
  DollarSign,
  Save,
  CheckCircle2,
  ArrowRight,
  ListPlus
} from 'lucide-react';

export const TripPlannerPage: React.FC = () => {
  const { plannedTrips, updatePlannedTrip, addPlannedTrip, deletePlannedTrip, currency, savedItems, showToast } = useApp();

  const [activeTrip, setActiveTrip] = useState<PlannedTrip>(plannedTrips[0] || {
    id: `trip-${Date.now()}`,
    title: 'My Custom Nomadly Itinerary',
    destinationIds: ['dest-1'],
    startDate: '2026-09-01',
    endDate: '2026-09-07',
    durationDays: 7,
    travelStyle: 'Balanced',
    accommodationType: 'Boutique Hotels',
    transportType: 'Public Transit',
    groupSize: 2,
    estimatedTotalUSD: 1400,
    notes: 'Planning my dream adventure.',
    days: [
      {
        day: 1,
        title: 'Arrival & Welcome Dinner',
        items: [{ id: 'item-1', type: 'destination', title: 'Check in & Neighborhood Walk', location: 'City Center', costEstimate: 80 }]
      }
    ]
  });

  const [newItemTitle, setNewItemTitle] = useState<string>('');
  const [newItemCost, setNewItemCost] = useState<number>(50);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  const handleAddDay = () => {
    const newDayNum = activeTrip.days.length + 1;
    const newDay: PlannedDay = {
      day: newDayNum,
      title: `Day ${newDayNum} Exploration`,
      items: []
    };
    const updated = {
      ...activeTrip,
      durationDays: activeTrip.durationDays + 1,
      days: [...activeTrip.days, newDay]
    };
    setActiveTrip(updated);
    updatePlannedTrip(updated);
  };

  const handleAddItemToDay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemTitle) return;

    const currentDays = [...activeTrip.days];
    if (!currentDays[selectedDayIndex]) return;

    const newItem = {
      id: `item-${Date.now()}`,
      type: 'custom' as const,
      title: newItemTitle,
      location: 'Custom Spot',
      costEstimate: Number(newItemCost) || 0
    };

    currentDays[selectedDayIndex].items.push(newItem);

    // Recalculate total estimated cost
    const totalCost = currentDays.reduce((acc, d) => {
      return acc + d.items.reduce((sum, item) => sum + item.costEstimate, 0);
    }, 0);

    const updated = {
      ...activeTrip,
      days: currentDays,
      estimatedTotalUSD: totalCost
    };

    setActiveTrip(updated);
    updatePlannedTrip(updated);
    setNewItemTitle('');
    showToast(`Added "${newItemTitle}" to Day ${selectedDayIndex + 1}!`);
  };

  const handleRemoveItem = (dayIdx: number, itemId: string) => {
    const currentDays = [...activeTrip.days];
    currentDays[dayIdx].items = currentDays[dayIdx].items.filter((i) => i.id !== itemId);

    const totalCost = currentDays.reduce((acc, d) => {
      return acc + d.items.reduce((sum, item) => sum + item.costEstimate, 0);
    }, 0);

    const updated = {
      ...activeTrip,
      days: currentDays,
      estimatedTotalUSD: totalCost
    };

    setActiveTrip(updated);
    updatePlannedTrip(updated);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-slate-900 text-white p-8 md:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3 py-1 rounded-full">
            Interactive Itinerary Engine
          </span>
          <h1 className="text-3xl md:text-4xl font-black mt-2">{activeTrip.title}</h1>
          <p className="text-xs text-slate-300 mt-1">
            {activeTrip.durationDays} Days • {activeTrip.travelStyle} Style • {activeTrip.groupSize} Travelers
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center">
          <span className="text-[10px] font-bold text-slate-300 uppercase block">Total Trip Estimate</span>
          <span className="text-2xl font-black text-[#FF7A59]">
            {formatCurrency(activeTrip.estimatedTotalUSD, currency)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Day-by-Day Timeline */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-slate-900">Trip Timeline</h3>
            <button
              onClick={handleAddDay}
              className="px-4 py-2 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span>Add Day {activeTrip.days.length + 1}</span>
            </button>
          </div>

          <div className="space-y-6">
            {activeTrip.days.map((day, dayIdx) => (
              <div
                key={day.day}
                className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col gap-4"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-xl bg-blue-50 text-[#2563EB] font-black text-xs flex items-center justify-center">
                      D{day.day}
                    </span>
                    <h4 className="font-bold text-slate-900 text-sm">{day.title}</h4>
                  </div>
                  <span className="text-xs font-bold text-slate-400">
                    {day.items.length} Item(s)
                  </span>
                </div>

                {/* Items List */}
                <div className="space-y-2">
                  {day.items.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No activities added to this day yet.</p>
                  ) : (
                    day.items.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 bg-slate-50 rounded-2xl flex items-center justify-between text-xs text-slate-800 border border-slate-100"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <span className="font-semibold">{item.title}</span>
                          <span className="text-[10px] text-slate-400">({item.location})</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-[#2563EB]">
                            {formatCurrency(item.costEstimate, currency)}
                          </span>
                          <button
                            onClick={() => handleRemoveItem(dayIdx, item.id)}
                            className="text-slate-400 hover:text-rose-500"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Add Activity & Quick Saved Items */}
        <div className="flex flex-col gap-6">
          {/* Form to add item */}
          <form
            onSubmit={handleAddItemToDay}
            className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col gap-4"
          >
            <h4 className="text-base font-black text-slate-900 flex items-center gap-2">
              <ListPlus className="w-5 h-5 text-[#2563EB]" />
              <span>Add Custom Activity</span>
            </h4>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Target Day</label>
              <select
                value={selectedDayIndex}
                onChange={(e) => setSelectedDayIndex(Number(e.target.value))}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              >
                {activeTrip.days.map((d, idx) => (
                  <option key={d.day} value={idx}>
                    Day {d.day}: {d.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Activity Name</label>
              <input
                type="text"
                placeholder="e.g. Sunset Boat Cruise or Temple Visit"
                value={newItemTitle}
                onChange={(e) => setNewItemTitle(e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium"
                required
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Est. Cost (USD)</label>
              <input
                type="number"
                value={newItemCost}
                onChange={(e) => setNewItemCost(Number(e.target.value))}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#FF7A59] hover:bg-[#e06849] text-white text-xs font-bold rounded-2xl shadow-md transition-all"
            >
              Add to Itinerary Timeline
            </button>
          </form>

          {/* Quick Saved Items list */}
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 flex flex-col gap-3">
            <h4 className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">
              Saved Wishlist Shortcuts ({savedItems.length})
            </h4>
            {savedItems.map((s) => (
              <div key={s.id} className="p-2.5 bg-white rounded-xl text-xs font-bold text-slate-800 border border-slate-200 flex justify-between items-center">
                <span className="truncate max-w-[180px]">{s.item.name || s.item.title}</span>
                <span className="text-[10px] text-[#2563EB] uppercase font-extrabold">{s.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
