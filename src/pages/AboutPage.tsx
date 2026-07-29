import React from 'react';
import { useApp } from '../context/AppContext';
import { Compass, Globe, Sparkles, Users, Award, ShieldCheck } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { navigateTo } = useApp();

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-12">
      {/* Banner */}
      <div className="bg-slate-900 text-white p-8 md:p-16 rounded-3xl shadow-xl flex flex-col items-center text-center gap-4 relative overflow-hidden">
        <div className="w-16 h-16 rounded-3xl bg-[#2563EB] flex items-center justify-center text-white shadow-lg">
          <Compass className="w-8 h-8 animate-spin-slow" />
        </div>
        <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3.5 py-1 rounded-full">
          About NOMADLY
        </span>
        <h1 className="text-3xl md:text-5xl font-black max-w-2xl leading-tight">
          Redefining How the World Discovers Travel
        </h1>
        <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
          We are a modern travel discovery and trip architecture platform built for curious explorers, digital nomads, and global wanderers.
        </p>
      </div>

      {/* Live Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: 'Destinations Curated', value: '100' },
          { label: 'Guided Expeditions', value: '60+' },
          { label: 'Local Experiences', value: '50+' },
          { label: 'Global Community', value: '1.2M+' }
        ].map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
            <span className="text-3xl font-black text-[#2563EB] block">{s.value}</span>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1 block">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Product Mission Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-3">
          <Globe className="w-8 h-8 text-[#2563EB]" />
          <h3 className="text-base font-black text-slate-900">Discovery-First Architecture</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Unlike traditional travel agency sites, Nomadly places interactive search, real local advice, and authentic budget calculations at your fingertips instantly.
          </p>
        </div>

        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-3">
          <Sparkles className="w-8 h-8 text-[#FF7A59]" />
          <h3 className="text-base font-black text-slate-900">Verified Local Masters</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Every experience and tour in our marketplace is hosted by verified local historians, chefs, marine biologists, and outdoor leaders.
          </p>
        </div>

        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-3">
          <ShieldCheck className="w-8 h-8 text-emerald-500" />
          <h3 className="text-base font-black text-slate-900">Financial Transparency</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            No hidden fees or unexpected surge pricing. Our travel budget engine breaks down real accommodation, dining, and transit expenses per destination.
          </p>
        </div>
      </div>
    </div>
  );
};
