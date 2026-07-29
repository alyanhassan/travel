import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TravelerType } from '../types';
import { X, Star, MessageSquarePlus } from 'lucide-react';

interface WriteReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetTitle?: string;
  onReviewSubmitted?: (newReview: any) => void;
}

export const WriteReviewModal: React.FC<WriteReviewModalProps> = ({
  isOpen,
  onClose,
  targetTitle = 'Nomadly Travel Experience',
  onReviewSubmitted
}) => {
  const { showToast } = useApp();
  const [rating, setRating] = useState<number>(5);
  const [title, setTitle] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [travelerType, setTravelerType] = useState<TravelerType>('Solo');
  const [authorName, setAuthorName] = useState<string>('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRev = {
      id: `rev-${Date.now()}`,
      authorName: authorName || 'Adventurous Traveler',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      location: 'Verified Nomadly User',
      travelerType,
      rating,
      title: title || 'An unforgettable experience!',
      content: content || 'Clean, seamless, and authentic travel discovery.',
      date: new Date().toISOString().split('T')[0],
      targetType: 'destination',
      targetId: 'custom-review',
      targetTitle,
      verified: true,
      likesCount: 1
    };

    if (onReviewSubmitted) {
      onReviewSubmitted(newRev);
    }
    showToast('Thank you! Your review has been published ⭐');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex items-center gap-2 text-[#2563EB]">
            <MessageSquarePlus className="w-5 h-5" />
            <h3 className="text-lg font-black text-slate-900">Write a Review</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium">Reviewing: {targetTitle}</p>

          {/* Star Selection */}
          <div className="flex items-center gap-2 my-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                type="button"
                key={star}
                onClick={() => setRating(star)}
                className="p-1 hover:scale-125 transition-transform"
              >
                <Star
                  className={`w-7 h-7 ${
                    star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'
                  }`}
                />
              </button>
            ))}
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Your Name</label>
            <input
              type="text"
              placeholder="e.g. Maya Lin"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#2563EB]"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Traveler Type</label>
            <select
              value={travelerType}
              onChange={(e) => setTravelerType(e.target.value as TravelerType)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#2563EB]"
            >
              <option value="Solo">Solo Traveler</option>
              <option value="Couple">Couple</option>
              <option value="Family">Family</option>
              <option value="Friends">Group of Friends</option>
              <option value="Digital Nomad">Digital Nomad</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Review Headline</label>
            <input
              type="text"
              placeholder="e.g. Highlights of our journey!"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#2563EB]"
              required
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">Detailed Story</label>
            <textarea
              rows={3}
              placeholder="Share what made this experience unique, tips for future travelers..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:border-[#2563EB]"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold rounded-xl shadow-md transition-all mt-1"
          >
            Publish Review
          </button>
        </form>
      </div>
    </div>
  );
};
