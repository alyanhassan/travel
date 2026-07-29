import React from 'react';
import { useApp } from '../context/AppContext';
import { TRAVEL_GUIDES } from '../data/guidesData';
import { Clock, CheckCircle2, Bookmark, ArrowRight, BookOpen } from 'lucide-react';

export const GuideDetailPage: React.FC = () => {
  const { selectedId, navigateTo, showToast } = useApp();

  const guide = TRAVEL_GUIDES.find((g) => g.id === selectedId) || TRAVEL_GUIDES[0];

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-8">
      <div>
        <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
          {guide.region} • {guide.readTime}
        </span>
        <h1 className="text-2xl md:text-4xl font-black text-slate-900 mt-2 leading-tight">{guide.title}</h1>

        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-slate-100">
          <img src={guide.author.avatar} alt={guide.author.name} className="w-10 h-10 rounded-full object-cover" />
          <div>
            <p className="text-xs font-bold text-slate-900">{guide.author.name}</p>
            <p className="text-[10px] text-slate-400">{guide.author.role} • Published {guide.publishDate}</p>
          </div>
        </div>
      </div>

      <div className="h-[400px] rounded-3xl overflow-hidden shadow-lg">
        <img src={guide.image} alt={guide.title} className="w-full h-full object-cover" />
      </div>

      {/* Content Blocks */}
      <div className="space-y-6">
        {guide.contentBlocks.map((block, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 space-y-2">
            <h3 className="text-lg font-black text-slate-900">{block.heading}</h3>
            <p className="text-xs text-slate-700 leading-relaxed">{block.body}</p>
          </div>
        ))}
      </div>

      {/* Packing Checklist */}
      <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-3">
        <h4 className="text-base font-black text-slate-900">Essential Packing Checklist for {guide.region}</h4>
        <ul className="space-y-2 text-xs text-slate-700 font-medium">
          {guide.packingChecklist.map((item, i) => (
            <li key={i} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
