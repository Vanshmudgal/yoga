import React from 'react';

const DiscussionCard = ({ discussion }) => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start gap-4">
        <img
          src={discussion.avatar}
          alt={discussion.author}
          className="w-14 h-14 rounded-full object-cover ring-4 ring-green-50"
        />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-3 py-1 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 text-xs font-semibold rounded-full">
              {discussion.category}
            </span>
            <span className="text-gray-500 text-sm">{discussion.time}</span>
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-3 hover:text-green-600 cursor-pointer transition-colors">
            {discussion.title}
          </h3>
          <p className="text-gray-600 mb-4 text-sm leading-relaxed">
            {discussion.content}
          </p>
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="flex items-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
                <span>{discussion.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                <span>{discussion.replies} replies</span>
              </div>
              <div className="flex items-center gap-1">
                <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                </svg>
                <span>{discussion.likes}</span>
              </div>
            </div>
            <button className="text-green-600 hover:text-green-700 font-semibold text-sm px-4 py-2 bg-green-50 rounded-lg hover:bg-green-100 transition-colors">
              View Discussion
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscussionCard;