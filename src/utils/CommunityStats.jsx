import React from 'react';

const CommunityStats = () => {
  const stats = [
    { value: "15K+", label: "Active Members", color: "green" },
    { value: "2.4K", label: "Daily Discussions", color: "emerald" },
    { value: "150+", label: "Live Events", color: "teal" },
    { value: "98%", label: "Positive Feedback", color: "green" },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="group transform hover:scale-105 transition-transform duration-300">
              <div className={`text-4xl lg:text-5xl font-bold text-${stat.color}-600 mb-3`}>
                {stat.value}
              </div>
              <div className="text-lg text-gray-600 font-medium">
                {stat.label}
              </div>
              <div className={`mt-4 h-1 w-16 bg-${stat.color}-200 mx-auto rounded-full group-hover:w-24 transition-all duration-300`}></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityStats;