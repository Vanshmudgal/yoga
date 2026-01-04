import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CommunityHero from "../utils/CommunityHero";
import CommunityStats from "../utils/CommunityStats";
import CommunityTabs from "../utils/CommunityTabs";
import DiscussionsSection from "../utils/DiscussionsSection";
import EventsSection from "../utils/EventsSection";
import MembersSection from "../utils/MembersSection";

const CommunityPage = () => {
  const [activeTab, setActiveTab] = useState("discussions");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <Navbar />
      <CommunityHero />
      <CommunityStats />
      <CommunityTabs activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === "discussions" && <DiscussionsSection />}
          {activeTab === "events" && <EventsSection />}
          {activeTab === "members" && <MembersSection />}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CommunityPage;