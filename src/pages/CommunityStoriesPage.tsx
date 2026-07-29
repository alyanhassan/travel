import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { STORIES } from '../data/storiesData';
import { Heart, Bookmark, MessageCircle, Share2, Sparkles, MapPin } from 'lucide-react';

export const CommunityStoriesPage: React.FC = () => {
  const { showToast } = useApp();
  const [likesState, setLikesState] = useState<Record<string, number>>({});
  const [activeStoryModal, setActiveStoryModal] = useState<any | null>(null);

  const handleLike = (id: string, initialLikes: number) => {
    const current = likesState[id] !== undefined ? likesState[id] : initialLikes;
    setLikesState({ ...likesState, [id]: current + 1 });
    showToast('Liked story! ❤️');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-10">
      {/* Banner */}
      <div className="bg-slate-900 text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col gap-3">
        <span className="text-xs font-bold text-[#FF7A59] uppercase tracking-wider bg-orange-500/10 px-3 py-1 rounded-full w-fit">
          Social Nomad Feed
        </span>
        <h1 className="text-3xl md:text-5xl font-black">Traveler Stories & Unfiltered Diaries</h1>
        <p className="text-sm text-slate-300 max-w-xl">
          Real stories, expense logs, and hidden photography spots shared by our global community of digital nomads and adventure seekers.
        </p>
      </div>

      {/* Stories Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {STORIES.map((story) => {
          const likesCount = likesState[story.id] !== undefined ? likesState[story.id] : story.likes;

          return (
            <div
              key={story.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-md hover:shadow-xl transition-all p-5 flex flex-col justify-between gap-4"
            >
              {/* Author Info */}
              <div className="flex items-center gap-3">
                <img src={story.authorAvatar} alt={story.authorName} className="w-10 h-10 rounded-full object-cover" />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-slate-900 text-xs">{story.authorName}</h4>
                    <span className="text-[10px] font-bold bg-blue-50 text-[#2563EB] px-2 py-0.5 rounded-full">
                      {story.userType}
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 flex items-center gap-1 font-medium mt-0.5">
                    <MapPin className="w-3 h-3 text-[#FF7A59]" />
                    <span>{story.locationName}, {story.country}</span>
                  </p>
                </div>
              </div>

              {/* Photo */}
              <div
                onClick={() => setActiveStoryModal(story)}
                className="relative h-52 rounded-2xl overflow-hidden cursor-pointer group"
              >
                <img src={story.image} alt={story.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>

              {/* Story Title & Snippet */}
              <div>
                <h3
                  onClick={() => setActiveStoryModal(story)}
                  className="font-black text-slate-900 text-sm leading-snug cursor-pointer hover:text-[#2563EB]"
                >
                  {story.title}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                  {story.storySnippet}
                </p>
              </div>

              {/* Footer Engagement Bar */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                <button
                  onClick={() => handleLike(story.id, story.likes)}
                  className="flex items-center gap-1.5 font-bold hover:text-rose-500 transition-colors"
                >
                  <Heart className="w-4 h-4 text-rose-500" />
                  <span>{likesCount}</span>
                </button>

                <button
                  onClick={() => setActiveStoryModal(story)}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-xl"
                >
                  Read Story
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Story Full Modal */}
      {activeStoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white max-w-2xl w-full rounded-3xl shadow-2xl p-6 md:p-8 relative max-h-[85vh] overflow-y-auto space-y-4">
            <button
              onClick={() => setActiveStoryModal(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold"
            >
              ✕
            </button>
            <div className="flex items-center gap-3">
              <img src={activeStoryModal.authorAvatar} alt={activeStoryModal.authorName} className="w-12 h-12 rounded-full object-cover" />
              <div>
                <h3 className="font-bold text-slate-900 text-sm">{activeStoryModal.authorName}</h3>
                <p className="text-xs text-slate-500">{activeStoryModal.locationName}, {activeStoryModal.country}</p>
              </div>
            </div>
            <h2 className="text-xl font-black text-slate-900">{activeStoryModal.title}</h2>
            <img src={activeStoryModal.image} alt={activeStoryModal.title} className="w-full h-64 rounded-2xl object-cover" />
            <p className="text-xs text-slate-700 leading-relaxed">{activeStoryModal.fullStory}</p>
          </div>
        </div>
      )}
    </div>
  );
};
