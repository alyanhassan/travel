import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TRAVEL_GUIDES } from '../data/guidesData';
import { RegionType } from '../types';
import { BookOpen, Clock, ArrowRight, Sparkles } from 'lucide-react';

const REGIONS: RegionType[] = [
  'Europe',
  'Asia',
  'Middle East',
  'North America',
  'South America',
  'Africa',
  'Travel Tips'
];

export const GuidesPage: React.FC = () => {
  const { navigateTo } = useApp();
  const [selectedRegion, setSelectedRegion] = useState<RegionType | 'All'>('All');

  const filtered = selectedRegion === 'All'
    ? TRAVEL_GUIDES
    : TRAVEL_GUIDES.filter((g) => g.region === selectedRegion);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Banner */}
      <div className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col gap-3">
        <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3 py-1 rounded-full w-fit">
          40 Magazine Travel Guides
        </span>
        <h1 className="text-3xl md:text-5xl font-black">Nomadly Travel Intel</h1>
        <p className="text-sm text-slate-300 max-w-xl">
          Deep-dive guides written by senior travel editors, packing checklists, seasonal advice, and cultural etiquette.
        </p>
      </div>

      {/* Region Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <button
          onClick={() => setSelectedRegion('All')}
          className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-colors ${
            selectedRegion === 'All' ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          All Guides ({TRAVEL_GUIDES.length})
        </button>
        {REGIONS.map((r) => (
          <button
            key={r}
            onClick={() => setSelectedRegion(r)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-colors ${
              selectedRegion === r ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Magazine Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((guide) => (
          <div
            key={guide.id}
            className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all p-5 flex flex-col justify-between gap-4"
          >
            <div className="relative h-48 rounded-2xl overflow-hidden">
              <img src={guide.image} alt={guide.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              <span className="absolute top-3 left-3 bg-white/90 text-slate-900 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                {guide.region}
              </span>
            </div>

            <div className="flex flex-col gap-2 flex-1 justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase flex items-center gap-1">
                  <Clock className="w-3 h-3 text-[#2563EB]" />
                  <span>{guide.readTime}</span>
                </span>
                <h3 className="font-bold text-slate-900 text-sm leading-snug mt-1 group-hover:text-[#2563EB]">
                  {guide.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                  {guide.snippet}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <img src={guide.author.avatar} alt={guide.author.name} className="w-6 h-6 rounded-full object-cover" />
                  <span className="font-bold text-slate-800 text-[11px]">{guide.author.name}</span>
                </div>

                <button
                  onClick={() => navigateTo('guide-details', guide.id)}
                  className="px-3 py-1.5 bg-slate-900 hover:bg-[#2563EB] text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-colors"
                >
                  <span>Read</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
