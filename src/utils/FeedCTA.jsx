import React from 'react';

const FeedCTA = () => {
  return (
    <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 py-16">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Get Daily Insights
        </h2>
        <p className="text-xl text-green-100 mb-8">
          Subscribe to receive new wisdom articles directly in your inbox
        </p>
        <div className="max-w-md mx-auto">
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-2xl bg-white/20 backdrop-blur-sm text-white placeholder-green-100 border-2 border-green-400/30 focus:outline-none focus:border-green-300 focus:bg-white/30 transition-all duration-300"
            />
            <button className="px-8 py-3 bg-white text-green-700 font-bold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105">
              Subscribe
            </button>
          </div>
          <p className="text-green-200 text-sm mt-4">
            Join 25,000+ readers. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FeedCTA;