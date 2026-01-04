import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import Courses from "./components/Courses";
import Community from "./components/Community";
import About from "./components/About";
import AboutPage from "./components/About";
import YogaSmartFeed from "./components/YogaSmartFeed";

function App() {
  return (
    <BrowserRouter>
      {/* Navbar always visible */}
      <Navbar />

      {/* Offset for fixed navbar */}
      <div className="pt-24">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/Yoga" element={<YogaSmartFeed />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/community" element={<Community />} />
          <Route path="/about" element={<AboutPage/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
