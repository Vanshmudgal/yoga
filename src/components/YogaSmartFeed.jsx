import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const YogaSmartFeed = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const articles = [
    {
      id: 1,
      category: "Technique",
      title: "Fix Your Downward Dog",
      content: (
        <>
          <p className="mb-3">
            Many beginners dump too much weight into their wrists in Downward
            Dog. The secret is to <strong>press through your knuckles</strong>,
            specifically the index finger and thumb.
          </p>
          <p>
            Imagine you are trying to push the floor away from you. This simple
            action engages your forearms, rotates your shoulders externally, and
            instantly relieves wrist pressure.
          </p>
        </>
      ),
      author: "Sarah J.",
      authorAvatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      readTime: "3 min read",
      likes: 42,
    },
    {
      id: 2,
      category: "Mindfulness",
      title: "The 4-7-8 Breathing Trick",
      content: (
        <>
          <p className="mb-3">
            Feeling anxious? Try this instant reset button for your nervous
            system. You don't need a mat, just a quiet moment.
          </p>
          <ul className="list-disc list-inside space-y-1 ml-1 text-gray-600 mb-2">
            <li>
              Inhale quietly through the nose for <strong>4 seconds</strong>.
            </li>
            <li>
              Hold the breath for <strong>7 seconds</strong>.
            </li>
            <li>
              Exhale forcefully through the mouth for <strong>8 seconds</strong>
              .
            </li>
          </ul>
          <p>Repeat this cycle 4 times to lower cortisol immediately.</p>
        </>
      ),
      author: "Dr. Lisa P.",
      authorAvatar:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      image:
        "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      readTime: "2 min read",
      likes: 67,
    },
    {
      id: 3,
      category: "Recovery",
      title: "Why Your Hips Are Tight",
      content: (
        <>
          <p className="mb-3">
            It's not just genetics—it's your chair. Sitting shortens the psoas
            muscle (the primary hip flexor). When you finally stand up or do
            yoga, that short muscle pulls on your lower back.
          </p>
          <p>
            <strong>The Fix:</strong> Do a "Low Lunge" for 2 minutes every day
            after work. Focus on tucking your tailbone to truly isolate that
            deep hip stretch.
          </p>
        </>
      ),
      author: "Mike Chen",
      authorAvatar:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      image:
        "https://images.unsplash.com/photo-1552196563-55cd4e45efb3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      readTime: "4 min read",
      likes: 38,
    },
    {
      id: 4,
      category: "Nutrition",
      title: "Don't Drink Water During Yoga",
      content: (
        <>
          <p className="mb-3">
            Unpopular opinion: Gulping water <em>during</em> a Vinyasa flow
            actually kills your internal heat (Agni).
          </p>
          <p>
            It's better to hydrate heavily <strong>30 minutes before</strong>{" "}
            class. During practice, your body is trying to build fire to
            detoxify; cooling it down with ice water can shock the digestive
            system and make you feel bloated during twists.
          </p>
        </>
      ),
      author: "Sarah J.",
      authorAvatar:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80",
      image:
        "https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      readTime: "3 min read",
      likes: 51,
    },
  ];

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
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <Navbar />

      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-green-600 via-emerald-600 to-teal-600 pt-32 pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        {/* Decorative elements */}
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
            <span className="text-lg">
              Updated daily • {articles.length} articles
            </span>
          </div>
        </div>
      </div>

      {/* Carousel Section */}
      <div className="relative max-w-6xl mx-auto px-4 py-20">
        {/* Navigation Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-green-600 hover:bg-green-50 transition-all duration-300 hover:scale-110"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-green-600 hover:bg-green-50 transition-all duration-300 hover:scale-110"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </button>

        {/* Main Carousel Container */}
        <div className="relative overflow-hidden rounded-3xl">
          {/* Carousel Track */}
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * 100}%)` }}
          >
            {articles.map((article) => (
              <div key={article.id} className="w-full flex-shrink-0">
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
                          <div className="font-bold text-gray-800">
                            {article.author}
                          </div>
                          <div className="text-sm text-gray-500">
                            {article.readTime}
                          </div>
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
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905a3.61 3.61 0 01-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5"
                                />
                              </svg>
                            </div>
                            <span className="font-medium">{article.likes}</span>
                          </button>
                          <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors group">
                            <div className="p-2 rounded-full bg-gray-100 group-hover:bg-green-50 transition-colors">
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                                />
                              </svg>
                            </div>
                            <span className="font-medium">Discuss</span>
                          </button>
                          <button className="flex items-center gap-2 text-gray-600 hover:text-green-600 transition-colors group">
                            <div className="p-2 rounded-full bg-gray-100 group-hover:bg-green-50 transition-colors">
                              <svg
                                className="w-5 h-5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                                />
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
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center items-center gap-3 mt-12">
          {articles.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "bg-gradient-to-r from-green-500 to-emerald-600 w-8"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* Slide Counter */}
        <div className="text-center mt-8 text-gray-600 font-medium">
          <span className="text-green-600 font-bold">{activeIndex + 1}</span>
          <span className="mx-2">/</span>
          <span>{articles.length}</span>
        </div>
      </div>

      {/* Mini Preview Cards */}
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

      {/* CTA Section */}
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
      <Footer />
    </div>
  );
};

export default YogaSmartFeed;
