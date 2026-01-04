import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CoursesHero from "../utils/CoursesHero";
import CoursesStats from "../utils/CoursesStats";
import CoursesFilter from "../utils/CoursesFilter";
import CoursesGrid from "../utils/CoursesGrid";
import CoursesCTA from "../utils/CoursesCTA";

const CoursesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
      <Navbar />
      <CoursesHero />
      <CoursesStats />
      <CoursesFilter 
        selectedCategory={selectedCategory} 
        setSelectedCategory={setSelectedCategory} 
      />
      <CoursesGrid selectedCategory={selectedCategory} />
      <CoursesCTA />
      <Footer />
    </div>
  );
};

export default CoursesPage;