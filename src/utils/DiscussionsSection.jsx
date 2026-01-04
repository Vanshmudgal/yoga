import React from 'react';
import DiscussionCard from './DiscussionCard';
import { discussions } from './data';

const DiscussionsSection = () => {
  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Latest Discussions
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Join the conversation and share your insights with our supportive community
        </p>
      </div>
      <div className="grid lg:grid-cols-2 gap-8">
        {discussions.map((discussion) => (
          <DiscussionCard key={discussion.id} discussion={discussion} />
        ))}
      </div>
      <div className="text-center mt-12">
        <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl">
          View All Discussions
        </button>
      </div>
    </div>
  );
};

export default DiscussionsSection;