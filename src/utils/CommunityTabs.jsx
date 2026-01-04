import React from 'react';

const CommunityTabs = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: "discussions", label: "Discussions", count: "2.4K", icon: "💬" },
    { id: "events", label: "Events", count: "24", icon: "📅" },
    { id: "members", label: "Members", count: "15K+", icon: "👥" },
  ];

  return (
    <section className="py-12 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-4 justify-center">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-3 ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gradient-to-r hover:from-green-50 hover:to-emerald-50 hover:text-green-600 hover:shadow-md"
              }`}
            >
              <span className="text-xl">{tab.icon}</span>
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityTabs;