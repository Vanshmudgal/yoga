import React from 'react';
import MemberCard from './MemberCard';
import { members } from './data';

const MembersSection = () => {
  return (
    <div>
      <div className="text-center mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Featured Members
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Connect with experienced practitioners and instructors from our community
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {members.map((member) => (
          <MemberCard key={member.id} member={member} />
        ))}
      </div>
      <div className="text-center mt-12">
        <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl">
          Explore All Members
        </button>
      </div>
    </div>
  );
};

export default MembersSection;