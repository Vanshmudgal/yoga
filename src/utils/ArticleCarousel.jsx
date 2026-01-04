import React from 'react';
import ArticleCard from './ArticleCard';
import CarouselControls from './CarouselControls';
import { articles } from './feedData';

const ArticleCarousel = ({ activeIndex, setActiveIndex }) => {
  const nextSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === articles.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setActiveIndex((prevIndex) =>
      prevIndex === 0 ? articles.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="relative max-w-6xl mx-auto px-4 py-20">
      <CarouselControls 
        onPrev={prevSlide}
        onNext={nextSlide}
        goToSlide={goToSlide}
        activeIndex={activeIndex}
        totalSlides={articles.length}
      />

      {/* Main Carousel Container */}
      <div className="relative overflow-hidden rounded-3xl">
        {/* Carousel Track */}
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {articles.map((article) => (
            <div key={article.id} className="w-full flex-shrink-0">
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArticleCarousel;