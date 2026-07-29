import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EXPERIENCES } from '../data/experiencesData';
import { ExperienceCategory } from '../types';
import { formatCurrency } from '../utils/currency';
import { QuickBookingModal } from '../components/QuickBookingModal';
import { Star, Clock, User, Sparkles, MapPin } from 'lucide-react';

const CATEGORIES: ExperienceCategory[] = [
  'Food Tours',
  'Adventure Activities',
  'Local Workshops',
  'Private Experiences',
  'Nightlife',
  'Nature Excursions'
];

export const ExperiencesPage: React.FC = () => {
  const { navigateTo, currency } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<ExperienceCategory | 'All'>('All');
  const [selectedExpForModal, setSelectedExpForModal] = useState<any | null>(null);

  const filtered = selectedCategory === 'All'
    ? EXPERIENCES
    : EXPERIENCES.filter((e) => e.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-rose-600 text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col gap-3">
        <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full w-fit">
          50 Local Hosted Experiences
        </span>
        <h1 className="text-3xl md:text-5xl font-black">Immerse with Local Masters</h1>
        <p className="text-sm text-slate-100 max-w-xl">
          From secret street food safari crawls to bioluminescent kayak dives, experience cities through the eyes of passion-driven local hosts.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedCategory('All')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-colors ${
            selectedCategory === 'All'
              ? 'bg-[#2563EB] text-white'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          All Experiences ({EXPERIENCES.length})
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-[#2563EB] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.map((exp) => (
          <div
            key={exp.id}
            className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-lg transition-all p-4 flex flex-col justify-between"
          >
            <div className="relative h-44 rounded-2xl overflow-hidden mb-3">
              <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
              <span className="absolute bottom-2 left-2 bg-white/90 text-slate-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                {exp.durationHours} Hours
              </span>
            </div>

            <div className="flex flex-col gap-2 flex-1 justify-between">
              <div>
                <span className="text-[10px] font-bold text-[#2563EB] uppercase">
                  {exp.category}
                </span>
                <h3 className="font-bold text-slate-900 text-xs line-clamp-2 mt-0.5">
                  {exp.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                <img src={exp.hostAvatar} alt={exp.hostName} className="w-6 h-6 rounded-full object-cover" />
                <span className="text-[11px] text-slate-600 font-semibold truncate">
                  {exp.hostName} ({exp.hostRole})
                </span>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-black text-slate-900">
                  {formatCurrency(exp.priceUSD, currency)}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => navigateTo('experience-details', exp.id)}
                    className="px-2.5 py-1 bg-slate-100 text-slate-700 text-[10px] font-bold rounded-lg"
                  >
                    View
                  </button>
                  <button
                    onClick={() => setSelectedExpForModal(exp)}
                    className="px-3 py-1 bg-[#2563EB] text-white text-[11px] font-bold rounded-xl"
                  >
                    Book
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedExpForModal && (
        <QuickBookingModal
          isOpen={!!selectedExpForModal}
          onClose={() => setSelectedExpForModal(null)}
          item={{
            id: selectedExpForModal.id,
            title: selectedExpForModal.title,
            priceUSD: selectedExpForModal.priceUSD,
            type: 'experience',
            destinationName: selectedExpForModal.destinationName
          }}
        />
      )}
    </div>
  );
};
