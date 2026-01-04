import React from 'react';

const MiniPreviewCards = ({ articles, activeIndex, goToSlide }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 pb-20">
      <h3 className="text-2xl font-bold text-gray-800 mb-8 text-center">
        More Wisdom
      </h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {articles.map((article, index) => (
          <button
            key={article.id}
            onClick={() => goToSlide(index)}
            className={`bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${
              index === activeIndex
                ? "ring-2 ring-green-500 ring-offset-2"
                : ""
            }`}
          >
            <div className="relative h-40 mb-4 rounded-xl overflow-hidden">
              <img
                src={article.image}
                alt={article.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3">
                <span className="px-2 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
                  {article.category}
                </span>
              </div>
            </div>
            <h4 className="font-bold text-gray-800 text-sm mb-2 text-left line-clamp-2">
              {article.title}
            </h4>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{article.author}</span>
              <span>{article.readTime}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MiniPreviewCards;