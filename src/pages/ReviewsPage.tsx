import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { REVIEWS } from '../data/reviewsData';
import { TravelerType } from '../types';
import { WriteReviewModal } from '../components/WriteReviewModal';
import { Star, ShieldCheck, ThumbsUp, MessageSquarePlus } from 'lucide-react';

export const ReviewsPage: React.FC = () => {
  const { showToast } = useApp();
  const [reviewsList, setReviewsList] = useState(REVIEWS);
  const [selectedType, setSelectedType] = useState<TravelerType | 'All'>('All');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const filtered = selectedType === 'All'
    ? reviewsList
    : reviewsList.filter((r) => r.travelerType === selectedType);

  const handleAddNewReview = (newRev: any) => {
    setReviewsList([newRev, ...reviewsList]);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Banner */}
      <div className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3 py-1 rounded-full">
            Verified Community Feedback
          </span>
          <h1 className="text-3xl md:text-5xl font-black mt-2">75+ Authentic Reviews</h1>
          <p className="text-sm text-slate-300 max-w-lg mt-1">
            Real experiences rated by solo travelers, couples, digital nomads, and families.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3.5 bg-[#FF7A59] hover:bg-[#e06849] text-white text-xs font-bold rounded-2xl shadow-lg flex items-center gap-2"
        >
          <MessageSquarePlus className="w-4 h-4" />
          <span>Write a Review</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {['All', 'Solo', 'Couple', 'Family', 'Friends', 'Digital Nomad'].map((t) => (
          <button
            key={t}
            onClick={() => setSelectedType(t as any)}
            className={`px-4 py-2 rounded-2xl text-xs font-bold transition-colors ${
              selectedType === t
                ? 'bg-[#2563EB] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Reviews Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((rev) => (
          <div
            key={rev.id}
            className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3" />
                  Verified
                </span>
              </div>

              <h3 className="font-bold text-slate-900 text-sm leading-snug">{rev.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed mt-2">{rev.content}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <img src={rev.authorAvatar} alt={rev.authorName} className="w-7 h-7 rounded-full object-cover" />
                <div>
                  <p className="font-bold text-slate-900 text-[11px]">{rev.authorName}</p>
                  <p className="text-[10px] text-slate-400">{rev.travelerType} • {rev.location}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <WriteReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onReviewSubmitted={handleAddNewReview}
      />
    </div>
  );
};
