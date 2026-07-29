import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

const FAQS = [
  {
    q: 'How does Nomadly estimate daily trip budgets?',
    a: 'Our budget engine aggregates real-time accommodation, dining, entry fees, and local transit prices from 100 destinations, adjusting dynamically based on your chosen travel style (Backpacker, Balanced, Luxury).'
  },
  {
    q: 'Can I cancel or modify a tour or experience booking?',
    a: 'Yes! All standard tours and experiences booked on Nomadly offer free cancellation up to 24 hours prior to the scheduled start time for a 100% refund.'
  },
  {
    q: 'How are local hosts verified?',
    a: 'Every host undergoes identity verification, local license checks, background review, and an in-person orientation before listing experiences on Nomadly.'
  },
  {
    q: 'Can I export my custom planned itineraries?',
    a: 'Absolutely! Use the Trip Planner to create day-by-day timelines, and save them directly to your account or share them via private link with travel partners.'
  }
];

export const FaqPage: React.FC = () => {
  const [expanded, setExpanded] = useState<number | null>(0);

  return (
    <div className="max-w-4xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-8">
      <div>
        <span className="text-xs font-bold text-[#2563EB] uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
          Frequently Asked Questions
        </span>
        <h1 className="text-3xl md:text-4xl font-black text-slate-900 mt-2">Help Center & FAQ</h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = expanded === idx;
          return (
            <div key={idx} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
              <button
                onClick={() => setExpanded(isOpen ? null : idx)}
                className="w-full p-5 flex items-center justify-between text-left font-bold text-slate-900 text-sm hover:bg-slate-50"
              >
                <span>{faq.q}</span>
                {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
              </button>
              {isOpen && (
                <div className="p-5 pt-0 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
