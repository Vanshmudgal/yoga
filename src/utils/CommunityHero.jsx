import React from 'react';
import { useNavigate } from 'react-router-dom';

const CommunityHero = () => {
  const navigate = useNavigate();

  const handleJoinCommunity = () => {
    navigate("/signup");
  };

  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 overflow-hidden">
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-500/20 rounded-full -ml-32 -mt-32"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full -mr-48 mb-24"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Join Our Global
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-200 to-emerald-200 mt-2">
            Wellness Community
          </span>
        </h1>
        <p className="text-xl md:text-2xl text-green-100 mb-10 max-w-3xl mx-auto leading-relaxed">
          Connect with like-minded practitioners, share your journey, and grow
          together in our supportive wellness space
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handleJoinCommunity}
            className="px-8 py-4 bg-white text-green-700 font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            Join Community Free
          </button>
          <button className="px-8 py-4 bg-green-600/30 backdrop-blur-sm text-white font-bold text-lg rounded-2xl border-2 border-green-400/50 hover:bg-green-600/50 transition-all duration-300">
            Explore Discussions
          </button>
        </div>
      </div>
    </section>
  );
};

export default CommunityHero;