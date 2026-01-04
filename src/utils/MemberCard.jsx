import React from 'react';

const MemberCard = ({ member }) => {
  return (
    <div className="bg-white rounded-3xl p-6 text-center shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative inline-block mb-4">
        <img src={member.avatar} alt={member.name} className="w-20 h-20 rounded-full object-cover mx-auto ring-4 ring-green-50" />
        <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
          {member.level.charAt(0)}
        </div>
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-1">{member.name}</h3>
      <p className="text-green-600 font-semibold text-sm mb-2">{member.role}</p>
      <p className="text-gray-500 text-xs mb-4">{member.specialty}</p>

      <div className="grid grid-cols-2 gap-3 text-center mb-6">
        <div className="bg-green-50 rounded-lg p-2">
          <div className="font-bold text-gray-800 text-sm">{member.posts}</div>
          <div className="text-xs text-gray-600">Posts</div>
        </div>
        <div className="bg-green-50 rounded-lg p-2">
          <div className="font-bold text-gray-800 text-sm">{member.followers}</div>
          <div className="text-xs text-gray-600">Followers</div>
        </div>
      </div>

      <button className="w-full py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 text-sm">
        Follow
      </button>
    </div>
  );
};

export default MemberCard;