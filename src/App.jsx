import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import HomePage from "./component/Homepage";
import CategorySection from "./component/CategorySection";
import BestSellingCourses from "./component/BestSellingCourses";

export default function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategorySection />} />
        <Route path="/courses" element={<BestSellingCourses />} />
      </Routes>
    </Router>
  );
}
