import React from 'react';
import { useApp } from '../context/AppContext';
import { DESTINATIONS } from '../data/destinationsData';
import { Compass, Sparkles, ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const { navigateTo } = useApp();

  const handleRandomDestination = () => {
    const randomDest = DESTINATIONS[Math.floor(Math.random() * DESTINATIONS.length)];
    navigateTo('destination-details', randomDest.id);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 md:px-8 py-16 text-center flex flex-col items-center gap-6">
      <div className="w-20 h-20 rounded-full bg-orange-100 flex items-center justify-center text-[#FF7A59]">
        <Compass className="w-10 h-10 animate-spin-slow" />
      </div>
      <span className="text-4xl font-black text-slate-900">404</span>
      <h1 className="text-2xl md:text-3xl font-black text-slate-800">You've Wandered Off the Trail</h1>
      <p className="text-xs text-slate-500 max-w-sm">
        The page you are looking for doesn't exist or has moved. Let us redirect you to a random breathtaking destination!
      </p>

      <div className="flex items-center gap-3">
        <button
          onClick={handleRandomDestination}
          className="px-6 py-3 bg-[#FF7A59] hover:bg-[#e06849] text-white text-xs font-bold rounded-2xl shadow-lg flex items-center gap-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Surprise Me with a Random Destination</span>
        </button>
        <button
          onClick={() => navigateTo('home')}
          className="px-6 py-3 bg-slate-900 text-white text-xs font-bold rounded-2xl shadow-md"
        >
          Return Home
        </button>
      </div>
    </div>
  );
};
