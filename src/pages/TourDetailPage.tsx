import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TOURS } from '../data/toursData';
import { formatCurrency } from '../utils/currency';
import { QuickBookingModal } from '../components/QuickBookingModal';
import {
  Star,
  Clock,
  Users,
  CheckCircle2,
  XCircle,
  Calendar,
  ShieldCheck,
  ArrowRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const TourDetailPage: React.FC = () => {
  const { selectedId, navigateTo, currency, toggleSaveItem, isSaved } = useApp();
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);

  const tour = TOURS.find((t) => t.id === selectedId) || TOURS[0];
  const saved = isSaved(tour.id);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
            {tour.durationDays}-Day Expedition • {tour.difficulty}
          </span>
          <h1 className="text-2xl md:text-4xl font-black text-slate-900 mt-2">{tour.title}</h1>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Destination: {tour.destinationName}, {tour.country}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => toggleSaveItem('tour', tour)}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-2xl"
          >
            {saved ? 'Saved' : 'Save Tour'}
          </button>
          <button
            onClick={() => setIsBookingModalOpen(true)}
            className="px-6 py-3 bg-[#FF7A59] hover:bg-[#e06849] text-white text-xs font-bold rounded-2xl shadow-lg shadow-orange-500/20"
          >
            Book Tour Now ({formatCurrency(tour.priceUSD, currency)})
          </button>
        </div>
      </div>

      {/* Main Image Banner */}
      <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl">
        <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
      </div>

      {/* Grid: Itinerary & Inclusions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Day by Day Itinerary */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-black text-slate-900">Day-by-Day Itinerary</h3>
          <div className="space-y-4">
            {tour.itinerary.map((item) => {
              const isExpanded = expandedDay === item.day;
              return (
                <div
                  key={item.day}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setExpandedDay(isExpanded ? null : item.day)}
                    className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-xl bg-blue-50 text-[#2563EB] font-black text-xs flex items-center justify-center">
                        D{item.day}
                      </span>
                      <span className="font-bold text-slate-900 text-sm">{item.title}</span>
                    </div>
                    {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                  </button>

                  {isExpanded && (
                    <div className="p-4 pt-0 border-t border-slate-100 space-y-3 text-xs text-slate-600">
                      <p>{item.description}</p>
                      <ul className="space-y-1.5 pt-1 font-medium">
                        {item.activities.map((act, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A59]" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* What's Included & Excluded */}
        <div className="space-y-6">
          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-4">
            <h4 className="text-base font-black text-slate-900">What's Included</h4>
            <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
              {tour.included.map((inc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-4">
            <h4 className="text-base font-black text-slate-900">What's Excluded</h4>
            <ul className="space-y-2.5 text-xs text-slate-500 font-medium">
              {tour.excluded.map((exc, i) => (
                <li key={i} className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                  <span>{exc}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <QuickBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        item={{
          id: tour.id,
          title: tour.title,
          priceUSD: tour.priceUSD,
          type: 'tour',
          destinationName: tour.destinationName
        }}
      />
    </div>
  );
};
