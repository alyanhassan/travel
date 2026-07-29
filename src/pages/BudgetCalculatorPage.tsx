import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinationsData';
import { formatCurrency } from '../utils/currency';
import { Calculator, DollarSign, Hotel, Utensils, Compass, Car, PieChart } from 'lucide-react';

export const BudgetCalculatorPage: React.FC = () => {
  const { currency } = useApp();

  const [selectedDestId, setSelectedDestId] = useState<string>(DESTINATIONS[0].id);
  const [durationDays, setDurationDays] = useState<number>(7);
  const [travelStyle, setTravelStyle] = useState<'Backpacker' | 'Balanced' | 'Luxury'>('Balanced');
  const [accommodationType, setAccommodationType] = useState<'Hostel/Stay' | 'Boutique Hotel' | 'Luxury Resort'>('Boutique Hotel');
  const [transportType, setTransportType] = useState<'Public Transit' | 'Rental Scooter/Car' | 'Private Taxi/Drivers'>('Rental Scooter/Car');

  const selectedDest = DESTINATIONS.find((d) => d.id === selectedDestId) || DESTINATIONS[0];

  // Base daily rates multiplier
  const styleMultiplier = travelStyle === 'Backpacker' ? 0.6 : travelStyle === 'Balanced' ? 1.0 : 2.2;
  const accomMultiplier = accommodationType === 'Hostel/Stay' ? 0.35 : accommodationType === 'Boutique Hotel' ? 0.45 : 1.2;
  const transportMultiplier = transportType === 'Public Transit' ? 0.1 : transportType === 'Rental Scooter/Car' ? 0.2 : 0.45;

  const baseCost = selectedDest.avgDailyCost;
  const dailyAccom = Math.round(baseCost * accomMultiplier * styleMultiplier);
  const dailyFood = Math.round(baseCost * 0.3 * styleMultiplier);
  const dailyActivities = Math.round(baseCost * 0.2 * styleMultiplier);
  const dailyTransit = Math.round(baseCost * transportMultiplier * styleMultiplier);

  const totalAccom = dailyAccom * durationDays;
  const totalFood = dailyFood * durationDays;
  const totalActivities = dailyActivities * durationDays;
  const totalTransit = dailyTransit * durationDays;
  const totalEstimatedCost = totalAccom + totalFood + totalActivities + totalTransit;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Banner */}
      <div className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3 py-1 rounded-full">
            Financial Transparency
          </span>
          <h1 className="text-3xl md:text-5xl font-black mt-2">Travel Budget Calculator</h1>
          <p className="text-sm text-slate-300 max-w-lg mt-1">
            Estimate real-world trip costs down to accommodation, street food, activities, and local transit.
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-3xl border border-slate-700 text-center min-w-[220px]">
          <span className="text-[10px] font-bold text-slate-400 uppercase block">Total Estimated Trip Cost</span>
          <span className="text-3xl font-black text-[#FF7A59]">
            {formatCurrency(totalEstimatedCost, currency)}
          </span>
          <span className="text-xs text-slate-400 block mt-1">for {durationDays} Days in {selectedDest.name}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Controls */}
        <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col gap-6">
          <h3 className="text-lg font-black text-slate-900">Trip Parameters</h3>

          {/* 1. Destination */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Destination</label>
            <select
              value={selectedDestId}
              onChange={(e) => setSelectedDestId(e.target.value)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-bold text-slate-900"
            >
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}, {d.country} ({formatCurrency(d.avgDailyCost, currency)}/day)
                </option>
              ))}
            </select>
          </div>

          {/* 2. Duration */}
          <div>
            <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
              <span>Trip Duration</span>
              <span className="text-[#2563EB] font-black">{durationDays} Days</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              value={durationDays}
              onChange={(e) => setDurationDays(Number(e.target.value))}
              className="w-full accent-[#2563EB] cursor-pointer"
            />
          </div>

          {/* 3. Travel Style */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">Travel Style</label>
            <div className="grid grid-cols-3 gap-3">
              {(['Backpacker', 'Balanced', 'Luxury'] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => setTravelStyle(style)}
                  className={`py-3 rounded-2xl text-xs font-bold border transition-colors ${
                    travelStyle === style
                      ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Accommodation */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">Accommodation Type</label>
            <div className="grid grid-cols-3 gap-3">
              {(['Hostel/Stay', 'Boutique Hotel', 'Luxury Resort'] as const).map((acc) => (
                <button
                  key={acc}
                  onClick={() => setAccommodationType(acc)}
                  className={`py-3 rounded-2xl text-xs font-bold border transition-colors ${
                    accommodationType === acc
                      ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {acc}
                </button>
              ))}
            </div>
          </div>

          {/* 5. Transportation */}
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-2">Transportation Mode</label>
            <div className="grid grid-cols-3 gap-3">
              {(['Public Transit', 'Rental Scooter/Car', 'Private Taxi/Drivers'] as const).map((tr) => (
                <button
                  key={tr}
                  onClick={() => setTransportType(tr)}
                  className={`py-3 rounded-2xl text-xs font-bold border transition-colors ${
                    transportType === tr
                      ? 'bg-[#2563EB] text-white border-[#2563EB] shadow-md'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {tr}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Output Visual Breakdown */}
        <div className="bg-slate-50 p-6 md:p-8 rounded-3xl border border-slate-200/80 shadow-sm flex flex-col gap-6 h-fit">
          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
            <PieChart className="w-5 h-5 text-[#FF7A59]" />
            <span>Cost Visual Breakdown</span>
          </h3>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span className="flex items-center gap-1.5"><Hotel className="w-4 h-4 text-[#2563EB]" /> Accommodation</span>
                <span>{formatCurrency(totalAccom, currency)}</span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div style={{ width: `${(totalAccom / totalEstimatedCost) * 100}%` }} className="h-full bg-[#2563EB]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span className="flex items-center gap-1.5"><Utensils className="w-4 h-4 text-[#FF7A59]" /> Food & Dining</span>
                <span>{formatCurrency(totalFood, currency)}</span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div style={{ width: `${(totalFood / totalEstimatedCost) * 100}%` }} className="h-full bg-[#FF7A59]" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span className="flex items-center gap-1.5"><Compass className="w-4 h-4 text-emerald-500" /> Tours & Activities</span>
                <span>{formatCurrency(totalActivities, currency)}</span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div style={{ width: `${(totalActivities / totalEstimatedCost) * 100}%` }} className="h-full bg-emerald-500" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                <span className="flex items-center gap-1.5"><Car className="w-4 h-4 text-purple-500" /> Transit & Local Transport</span>
                <span>{formatCurrency(totalTransit, currency)}</span>
              </div>
              <div className="w-full h-3 bg-slate-200 rounded-full overflow-hidden">
                <div style={{ width: `${(totalTransit / totalEstimatedCost) * 100}%` }} className="h-full bg-purple-500" />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 text-xs text-slate-600 space-y-2">
            <p className="font-bold text-slate-900">💡 Local Money Saving Tip:</p>
            <p>
              In {selectedDest.name}, eating at neighborhood night markets rather than resort restaurants reduces daily food expenses by up to 60%!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
