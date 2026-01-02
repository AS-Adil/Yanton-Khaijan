

import React from 'react';

const loading = () => {
    return (
    <div className="max-w-4xl mx-auto bg-[#0f0f0f] rounded-2xl overflow-hidden border border-white/10 shadow-lg mt-10 flex flex-col md:flex-row gap-6 animate-pulse">
      <div className="md:w-1/2 h-80 bg-white/10 rounded-2xl" />
      <div className="md:w-1/2 p-6 flex flex-col justify-between gap-4">
        <div>
          <div className="h-8 bg-white/20 rounded w-3/4 mb-2" />
          <div className="h-4 bg-white/20 rounded w-1/2 mb-4" />
          <div className="h-6 bg-white/20 rounded w-1/3 mb-6" />
        </div>
        <div className="flex gap-4 mt-auto">
          <div className="flex-1 h-12 bg-yellow-500 rounded-xl" />
          <div className="flex-1 h-12 bg-white/10 rounded-xl" />
        </div>
      </div>
    </div>
    );
};

export default loading;
