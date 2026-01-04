import React from 'react';

const ArticleCard = ({ article }) => {
  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-2xl">
      <div className="grid lg:grid-cols-2 gap-0">
        {/* Image Side */}
        <div className="relative h-64 lg:h-auto">
          <img
            src={article.image}
            alt={article.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/30 to-transparent"></div>
          <div className="absolute top-6 left-6">
            <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-bold rounded-full shadow-lg">
              {article.category}
            </span>
          </div>
        </div>

        {/* Content Side */}
        <div className="p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <img
              src={article.authorAvatar}
              alt={article.author}
              className="w-12 h-12 rounded-full object-cover ring-4 ring-green-50"
            />
            <div>
              <div className="font-bold text-gray-800">{article.author}</div>
              <div className="text-sm text-gray-500">{article.readTime}</div>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 leading-tight">
            {article.title}
          </h2>

          <div className="text-gray-600 leading-relaxed mb-8 text-base md:text-lg">
            {article.content}
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-100">
            <div className="flex items-center gap-6">
              <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors group">
                <div className="p-2 rounded-full bg-gray-100 group-hover:bg-green-50 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905a3.61 3.61 0 01-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                  </svg>
                </div>
                <span className="font-medium">{article.likes}</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors group">
                <div className="p-2 rounded-full bg-gray-100 group-hover:bg-green-50 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <span className="font-medium">Discuss</span>
              </button>
              <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors group">
                <div className="p-2 rounded-full bg-gray-100 group-hover:bg-green-50 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </div>
                <span className="font-medium">Save</span>
              </button>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl">
              Read Full Article
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleCard;