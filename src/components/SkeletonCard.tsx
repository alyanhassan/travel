import React from 'react';

export const DestinationSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm p-3 flex flex-col gap-3">
      {/* Image Skeleton */}
      <div className="w-full h-48 rounded-xl animate-shimmer relative" />
      {/* Content Skeleton */}
      <div className="flex flex-col gap-2 p-1">
        <div className="flex justify-between items-center">
          <div className="h-5 w-1/2 animate-shimmer rounded-md" />
          <div className="h-4 w-12 animate-shimmer rounded-md" />
        </div>
        <div className="h-4 w-3/4 animate-shimmer rounded-md" />
        <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100">
          <div className="h-5 w-20 animate-shimmer rounded-md" />
          <div className="h-7 w-24 animate-shimmer rounded-full" />
        </div>
      </div>
    </div>
  );
};

export const MapSkeleton: React.FC = () => {
  return (
    <div className="w-full h-[450px] rounded-3xl animate-shimmer relative overflow-hidden flex items-center justify-center border border-slate-200">
      <div className="flex flex-col items-center gap-2 text-slate-400">
        <div className="w-10 h-10 rounded-full border-2 border-slate-300 border-t-[#2563EB] animate-spin" />
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          Loading Interactive Travel Map...
        </span>
      </div>
    </div>
  );
};
