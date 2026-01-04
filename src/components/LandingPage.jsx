import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const LandingPage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselSlides = [
    {
      title: "Transform Your Mind, Body & Soul",
      subtitle: "Professional Yoga Guidance for Modern Living",
      description:
        "Join millions who have discovered the power of yoga through expert-curated content and transformative practices.",
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1920&q=80",
      stats: "2.3M+ Readers",
    },
    {
      title: "Master Advanced Yoga Techniques",
      subtitle: "From Beginner to Expert Mastery",
      description:
        "Comprehensive yoga knowledge trusted by professionals worldwide.",
      image:
        "https://images.unsplash.com/photo-1506629905607-683b33d0e3f9?auto=format&fit=crop&w=1920&q=80",
      stats: "5M+ Sessions",
    },
    {
      title: "Build Your Daily Practice",
      subtitle: "Sustainable Wellness for Busy Lives",
      description: "Time-efficient routines designed for modern professionals.",
      image:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1920&q=80",
      stats: "1.8M+ Practitioners",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen overflow-hidden pt-24">
        {carouselSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-green-900/70 via-emerald-900/60 to-teal-900/70"></div>
            </div>

            <div className="relative z-10 min-h-screen flex items-center justify-center text-center px-6">
              <div className="max-w-5xl">
                <span className="inline-block px-5 py-2 bg-green-600 text-white rounded-xl mb-6">
                  {slide.stats}
                </span>

                <h1 className="text-4xl md:text-6xl xl:text-7xl font-bold text-white mb-6">
                  {slide.title}
                </h1>

                <h2 className="text-xl md:text-2xl text-green-100 mb-6">
                  {slide.subtitle}
                </h2>

                <p className="text-lg text-green-50 mb-10">
                  {slide.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* STATS SECTION */}
      <section className="py-16 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
          {[
            ["12M+", "Monthly Readers"],
            ["850K+", "Active Subscribers"],
            ["2,400+", "Expert Articles"],
            ["180+", "Countries Reached"],
          ].map(([num, label]) => (
            <div key={label}>
              <div className="text-4xl lg:text-6xl font-bold">{num}</div>
              <div className="text-green-100 mt-2">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED CONTENT (SELF SUFFICIENT) */}
      <section className="py-24 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800">
              Complete Yoga Guides
            </h2>
            <p className="text-gray-600 text-lg mt-4">
              These guides are fully sufficient — no extra reading required
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* CARD 1 */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=800&q=80"
                className="h-56 w-full object-cover"
                alt="Morning Yoga"
              />
              <div className="p-8">
                <span className="inline-block mb-4 px-4 py-2 bg-green-500 text-white rounded-full text-sm font-bold">
                  COMPLETE GUIDE
                </span>
                <h3 className="text-2xl font-bold mb-4">
                  5-Minute Morning Yoga
                </h3>
                <p className="text-gray-600">
                  A simple daily routine to energize your body, sharpen focus,
                  and improve productivity. Ready to practice immediately.
                </p>
                <div className="mt-4 text-green-600 font-semibold">
                  ✔ No further reading required
                </div>
              </div>
            </div>

            {/* CARD 2 */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <img
                src="https://cdn.pixabay.com/photo/2019/08/09/09/53/yoga-4394727_1280.jpg"
                className="h-56 w-full object-cover"
                alt="Meditation"
              />
              <div className="p-8">
                <span className="inline-block mb-4 px-4 py-2 bg-emerald-500 text-white rounded-full text-sm font-bold">
                  SELF SUFFICIENT
                </span>
                <h3 className="text-2xl font-bold mb-4">
                  Meditation Techniques That Work
                </h3>
                <p className="text-gray-600">
                  Proven meditation methods to reduce stress, improve clarity,
                  and build emotional balance — all in one place.
                </p>
                <div className="mt-4 text-emerald-600 font-semibold">
                  ✔ Practice directly
                </div>
              </div>
            </div>

            {/* CARD 3 */}
            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=800&q=80"
                className="h-56 w-full object-cover"
                alt="Advanced Yoga"
              />
              <div className="p-8">
                <span className="inline-block mb-4 px-4 py-2 bg-teal-500 text-white rounded-full text-sm font-bold">
                  FULL WALKTHROUGH
                </span>
                <h3 className="text-2xl font-bold mb-4">Advanced Yoga Poses</h3>
                <p className="text-gray-600">
                  Step-by-step instructions to master advanced poses safely and
                  confidently without external guides.
                </p>
                <div className="mt-4 text-teal-600 font-semibold">
                  ✔ Complete practice guide
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default LandingPage;
