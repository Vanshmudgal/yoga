import React from 'react';

const FeedHero = () => {
  return (
    <div className="relative bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 pt-32 pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/20 rounded-full -ml-32 -mt-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full -mr-48 mb-24"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
          Daily
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-200 to-emerald-200">
            Wisdom Feed
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-green-100 mb-10 max-w-3xl mx-auto">
          Bite-sized insights, expert tips, and transformative practices for
          your yoga journey
        </p>
        <div className="flex items-center justify-center gap-4 text-green-100">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-lg">Updated daily • 5 articles</span>
        </div>
      </div>
    </div>
  );
};

export default FeedHero;