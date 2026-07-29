import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { useApp } from '../context/AppContext';
import { formatCurrency } from '../utils/currency';
import { X, Calendar, Users, ShieldCheck, CreditCard, Sparkles, CheckCircle2 } from 'lucide-react';

interface QuickBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: {
    id: string;
    title: string;
    priceUSD: number;
    type: 'tour' | 'experience';
    destinationName?: string;
    image?: string;
  };
}

export const QuickBookingModal: React.FC<QuickBookingModalProps> = ({ isOpen, onClose, item }) => {
  const { currency, showToast } = useApp();
  const [guests, setGuests] = useState<number>(2);
  const [selectedDate, setSelectedDate] = useState<string>('2026-09-15');
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleApplyPromo = () => {
    if (promoCode.toUpperCase() === 'NOMAD20' || promoCode.toUpperCase() === 'DISCOVER') {
      setDiscountPercent(20);
      showToast('Promo code applied! 20% Discount unlocked 🎉');
    } else {
      showToast('Invalid promo code. Try NOMAD20');
    }
  };

  const subtotal = item.priceUSD * guests;
  const discountAmount = (subtotal * discountPercent) / 100;
  const totalUSD = subtotal - discountAmount;

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
    setTimeout(() => {
      showToast(`Booking confirmed for ${item.title}! Ticket sent to your email.`);
      setIsSuccess(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="flex flex-col items-center text-center py-8 gap-4 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">Booking Confirmed!</h3>
            <p className="text-sm text-slate-600 max-w-xs">
              Pack your bags! Your reservation for <span className="font-bold text-slate-900">{item.title}</span> is complete.
            </p>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 w-full text-left text-xs text-slate-600 space-y-1.5 mt-2">
              <p><span className="font-semibold text-slate-900">Date:</span> {selectedDate}</p>
              <p><span className="font-semibold text-slate-900">Travelers:</span> {guests} Guest(s)</p>
              <p><span className="font-semibold text-slate-900">Total Paid:</span> {formatCurrency(totalUSD, currency)}</p>
              <p><span className="font-semibold text-slate-900">Confirmation Code:</span> NMD-{Math.floor(100000 + Math.random() * 900000)}</p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleConfirmBooking} className="flex flex-col gap-5">
            <div>
              <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-50 px-2.5 py-1 rounded-full">
                Instant Booking
              </span>
              <h3 className="text-xl font-black text-slate-900 mt-2 leading-tight">
                {item.title}
              </h3>
              {item.destinationName && (
                <p className="text-xs text-slate-500 mt-0.5">{item.destinationName}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {/* Date Selector */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <label className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Select Date</span>
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-none"
                  required
                />
              </div>

              {/* Guest Counter */}
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <label className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1.5 mb-1">
                  <Users className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>Travelers</span>
                </label>
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    className="w-6 h-6 rounded-lg bg-white border text-slate-700 font-bold text-xs shadow-sm hover:bg-slate-100"
                  >
                    -
                  </button>
                  <span className="text-sm font-black text-slate-900">{guests}</span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(12, g + 1))}
                    className="w-6 h-6 rounded-lg bg-white border text-slate-700 font-bold text-xs shadow-sm hover:bg-slate-100"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Promo Code Input */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Promo Code (e.g. NOMAD20)"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-900 focus:outline-none focus:border-[#2563EB]"
              />
              <button
                type="button"
                onClick={handleApplyPromo}
                className="px-4 py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
              >
                Apply
              </button>
            </div>

            {/* Price Summary Breakdown */}
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
              <div className="flex justify-between text-slate-600">
                <span>Base Rate ({formatCurrency(item.priceUSD, currency)} × {guests} guests)</span>
                <span className="font-semibold text-slate-900">{formatCurrency(subtotal, currency)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Promo Discount ({discountPercent}%)</span>
                  <span>-{formatCurrency(discountAmount, currency)}</span>
                </div>
              )}
              <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-black text-slate-900">
                <span>Total Amount Due</span>
                <span className="text-[#2563EB] text-lg">{formatCurrency(totalUSD, currency)}</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-500 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Free cancellation up to 24 hours before event. Instant confirmation.</span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#FF7A59] hover:bg-[#e06849] text-white text-sm font-bold rounded-2xl shadow-lg shadow-orange-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
            >
              <CreditCard className="w-4 h-4" />
              <span>Complete Booking ({formatCurrency(totalUSD, currency)})</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
