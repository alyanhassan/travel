import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { EXPERIENCES } from '../data/experiencesData';
import { formatCurrency } from '../utils/currency';
import { QuickBookingModal } from '../components/QuickBookingModal';
import { Star, Clock, MapPin, CheckCircle2, User, ShieldCheck } from 'lucide-react';

export const ExperienceDetailPage: React.FC = () => {
  const { selectedId, navigateTo, currency } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const exp = EXPERIENCES.find((e) => e.id === selectedId) || EXPERIENCES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-8">
      <div>
        <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
          {exp.category}
        </span>
        <h1 className="text-2xl md:text-4xl font-black text-slate-900 mt-2">{exp.title}</h1>
        <p className="text-xs text-slate-500 font-semibold mt-1">Location: {exp.locationName}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="h-[400px] rounded-3xl overflow-hidden shadow-lg">
            <img src={exp.image} alt={exp.title} className="w-full h-full object-cover" />
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-black text-slate-900">What You'll Do</h3>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              {exp.highlights.map((h, i) => (
                <li key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-6 h-fit">
          <div className="flex items-center gap-3">
            <img src={exp.hostAvatar} alt={exp.hostName} className="w-12 h-12 rounded-full object-cover" />
            <div>
              <p className="text-sm font-black text-slate-900">{exp.hostName}</p>
              <p className="text-xs text-slate-500">{exp.hostRole}</p>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-slate-200 text-xs">
            <div className="flex justify-between font-medium">
              <span>Duration:</span>
              <span className="font-bold text-slate-900">{exp.durationHours} Hours</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Rating:</span>
              <span className="font-bold text-slate-900">{exp.rating} ★ ({exp.reviewCount})</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Price:</span>
              <span className="font-bold text-[#FF7A59]">{formatCurrency(exp.priceUSD, currency)}</span>
            </div>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="w-full py-3 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-2xl shadow-md transition-all"
          >
            Book Time Slot
          </button>
        </div>
      </div>

      <QuickBookingModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        item={{
          id: exp.id,
          title: exp.title,
          priceUSD: exp.priceUSD,
          type: 'experience',
          destinationName: exp.destinationName
        }}
      />
    </div>
  );
};
