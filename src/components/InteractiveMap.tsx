import React, { useState } from 'react';
import { Destination } from '../types';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/currency';
import { MapPin, Star, ArrowRight, X, Compass } from 'lucide-react';

interface InteractiveMapProps {
  destinations: Destination[];
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ destinations }) => {
  const { currency, navigateTo } = useApp();
  const [selectedDest, setSelectedDest] = useState<Destination | null>(destinations[0] || null);

  // Map latitude/longitude to a stylized 2D SVG canvas view
  const getMarkerCoords = (lat: number, lng: number) => {
    // Standard Mercator projection mapping
    const x = ((lng + 180) / 360) * 100;
    const y = ((90 - lat) / 180) * 100;
    return {
      x: Math.max(5, Math.min(95, x)),
      y: Math.max(10, Math.min(90, y))
    };
  };

  return (
    <div className="relative w-full h-[520px] bg-slate-900 rounded-3xl overflow-hidden shadow-xl border border-slate-800">
      {/* Canvas World Map Background Graphic */}
      <div className="absolute inset-0 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:18px_18px] opacity-25" />

      {/* Styled Continent Outlines SVG */}
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" viewBox="0 0 1000 500">
        {/* World continents simplified paths */}
        <path
          d="M150,120 Q200,80 300,100 T400,200 T250,320 T150,220 Z M550,100 Q700,80 850,120 T900,300 T750,420 T600,300 Z M350,300 Q450,280 500,380 T400,480 Z"
          fill="#4F8EF7"
        />
      </svg>

      {/* Header Overlay */}
      <div className="absolute top-4 left-4 z-20 bg-slate-900/90 backdrop-blur-md px-4 py-2.5 rounded-full border border-slate-700/60 flex items-center gap-2 text-white text-xs font-semibold">
        <Compass className="w-4 h-4 text-[#FF7A59] animate-spin-slow" />
        <span>Interactive Travel Map — {destinations.length} Pinpoints</span>
      </div>

      {/* Interactive Destination Pins */}
      <div className="absolute inset-0 z-10">
        {destinations.slice(0, 45).map((dest) => {
          const { x, y } = getMarkerCoords(dest.coordinates.lat, dest.coordinates.lng);
          const isSelected = selectedDest?.id === dest.id;

          return (
            <button
              key={dest.id}
              onClick={() => setSelectedDest(dest)}
              style={{ left: `${x}%`, top: `${y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-300 group cursor-pointer ${
                isSelected ? 'z-30 scale-125' : 'z-10 hover:scale-110'
              }`}
            >
              <div className="relative flex items-center justify-center">
                {/* Pulse halo for active or trending */}
                {dest.trending && (
                  <span className="absolute w-8 h-8 rounded-full bg-[#FF7A59] opacity-40 animate-ping" />
                )}

                {/* Pin Badge */}
                <div
                  className={`px-2.5 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1.5 border transition-colors ${
                    isSelected
                      ? 'bg-[#FF7A59] text-white border-white'
                      : 'bg-[#2563EB] text-white border-blue-400/50 hover:bg-[#FF7A59]'
                  }`}
                >
                  <MapPin className="w-3 h-3" />
                  <span className="whitespace-nowrap">{dest.name.split(' ')[0]}</span>
                  <span className="text-[10px] opacity-90">{formatCurrency(dest.avgDailyCost, currency)}/d</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Floating Selected Destination Detail Card */}
      {selectedDest && (
        <div className="absolute bottom-6 right-6 z-30 max-w-sm w-full bg-white rounded-2xl shadow-2xl p-4 border border-slate-100 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <button
            onClick={() => setSelectedDest(null)}
            className="absolute top-3 right-3 w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex gap-3">
            <img
              src={selectedDest.image}
              alt={selectedDest.name}
              className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
            />
            <div className="flex flex-col justify-between py-0.5">
              <div>
                <span className="text-[10px] font-bold text-[#2563EB] uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded-full">
                  {selectedDest.category}
                </span>
                <h4 className="font-bold text-slate-900 text-base leading-snug mt-1">
                  {selectedDest.name}
                </h4>
                <p className="text-xs text-slate-500 font-medium">{selectedDest.country}</p>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-slate-700 font-semibold mt-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                <span>{selectedDest.rating}</span>
                <span className="text-slate-400">({selectedDest.reviewCount})</span>
                <span className="mx-1 text-slate-300">•</span>
                <span className="text-[#FF7A59] font-bold">
                  {formatCurrency(selectedDest.avgDailyCost, currency)}/day
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-xs text-slate-500 font-medium">Best: {selectedDest.bestTimeToVisit}</span>
            <button
              onClick={() => navigateTo('destination-details', selectedDest.id)}
              className="px-3.5 py-1.5 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-semibold rounded-xl flex items-center gap-1.5 shadow-md transition-all hover:gap-2"
            >
              <span>Explore Destination</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
