import React from 'react';

const ReviewSkeleton = () => {
  return (
    <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl p-5 shadow-lg animate-pulse">
      
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-full bg-white/10" />
        <div className="flex-1">
          <div className="h-4 bg-white/20 rounded w-1/3 mb-2" />
          <div className="h-3 bg-white/10 rounded w-1/4" />
        </div>
      </div>

      <div className="space-y-2">
        <div className="h-3 bg-white/10 rounded w-full" />
        <div className="h-3 bg-white/10 rounded w-11/12" />
        <div className="h-3 bg-white/10 rounded w-10/12" />
      </div>
    </div>
  );

};

export default ReviewSkeleton;