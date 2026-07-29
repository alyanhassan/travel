import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Compass, Send, CheckCircle2, Heart, Globe, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo, showToast } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      showToast('Subscribed! Your $50 travel voucher code: NOMAD50 🎉');
    }
  };

  return (
    <footer className="w-full bg-slate-900 text-white pt-16 pb-12 px-4 md:px-8 mt-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        {/* Top Travel Discovery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 border-b border-slate-800">
          {/* Brand Intro */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-[#2563EB] flex items-center justify-center text-white">
                <Compass className="w-5 h-5 animate-spin-slow" />
              </div>
              <span className="text-xl font-black tracking-tight text-white">NOMADLY</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              The next-generation travel discovery and booking platform built for modern explorers, digital nomads, and curious travelers worldwide.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#FF7A59] bg-[#FF7A59]/10 px-3 py-1.5 rounded-full w-fit">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Over 1,200,000+ Adventures Discovered</span>
            </div>
          </div>

          {/* Featured Destinations */}
          <div>
            <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider mb-4">
              Featured Destinations
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
              {['Ubud & Seminyak, Bali', 'Kyoto Cultural Trail, Japan', 'Amalfi Coast, Italy', 'Reykjavik Arctic, Iceland', 'Cape Town, South Africa', 'Banff Alpine, Canada'].map((dest) => (
                <li key={dest}>
                  <button
                    onClick={() => navigateTo('explore')}
                    className="hover:text-white transition-colors text-left"
                  >
                    {dest}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Trending Guides */}
          <div>
            <h4 className="text-xs font-extrabold text-slate-300 uppercase tracking-wider mb-4">
              Trending Guides
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-medium">
              {[
                'First-Timer\'s Guide to Japan',
                'Packing Hacks for Long-Term Nomads',
                'Exploring Hidden Coastal Villages',
                'Top Budget Destinations 2026',
                'Solo Travel Safety Playbook'
              ].map((guide) => (
                <li key={guide}>
                  <button
                    onClick={() => navigateTo('guides')}
                    className="hover:text-white transition-colors text-left"
                  >
                    {guide}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Newsletter Box */}
          <div className="bg-slate-800/80 p-6 rounded-3xl border border-slate-700/60 flex flex-col gap-3">
            <h4 className="text-sm font-black text-white">Get $50 Off Your Next Trip</h4>
            <p className="text-xs text-slate-400">
              Subscribe to Nomadly weekly secret drop. Unlocked flight deals, hidden itineraries, and zero spam.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl flex items-center gap-2 text-emerald-400 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>Secret voucher code: <strong className="text-white">NOMAD50</strong></span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs font-medium text-white focus:outline-none focus:border-[#2563EB]"
                  required
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#FF7A59] hover:bg-[#e06849] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Unlock Voucher</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Travel Inspiration Tag Cloud */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-400 mr-2">Inspiration:</span>
          {[
            'Island Hopping', 'Glacier Hiking', 'Ancient Temples', 'Foodie Safaris',
            'Bioluminescent Kayaking', 'Volcano Boarding', 'Alps Rail Journeys',
            'Digital Nomad Hubs', 'Van Life Routes', 'Star Gazing Reserves'
          ].map((tag) => (
            <button
              key={tag}
              onClick={() => navigateTo('explore')}
              className="px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-[11px] font-semibold text-slate-300 transition-colors"
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 NOMADLY Travel Tech Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => navigateTo('about')} className="hover:text-slate-300">About</button>
            <button onClick={() => navigateTo('contact')} className="hover:text-slate-300">Contact</button>
            <button onClick={() => navigateTo('faq')} className="hover:text-slate-300">FAQ</button>
            <button onClick={() => navigateTo('privacy')} className="hover:text-slate-300">Privacy Policy</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
