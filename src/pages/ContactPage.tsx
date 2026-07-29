import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Send, HelpCircle, Sparkles } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { showToast } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Inquiry sent! Our travel support team will reply within 2 hours. ✈️');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      <div className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col gap-3">
        <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3 py-1 rounded-full w-fit">
          24/7 Global Support
        </span>
        <h1 className="text-3xl md:text-5xl font-black">Contact Nomadly</h1>
        <p className="text-sm text-slate-300 max-w-xl">
          Have questions about an active booking, custom itinerary planning, or partnership inquiries? We are here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200/80 shadow-sm lg:col-span-2 space-y-4">
          <h3 className="text-lg font-black text-slate-900">Send an Inquiry</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium"
                required
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1">Message</label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-medium"
                required
              />
            </div>
            <button
              type="submit"
              className="py-3 px-6 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-2xl shadow-md flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>

        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200/80 space-y-6">
          <h3 className="text-base font-black text-slate-900">Emergency & Active Booking Assistance</h3>
          <div className="space-y-3 text-xs text-slate-700">
            <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#2563EB]" /> support@nomadly.app</p>
            <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#FF7A59]" /> +1 (800) 555-NOMAD</p>
            <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-500" /> San Francisco, CA • Lisbon, Portugal</p>
          </div>
        </div>
      </div>
    </div>
  );
};
