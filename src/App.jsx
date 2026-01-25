import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar.jsx";
import HomePage from "../src/component/Homepage.jsx";
import BrowseAll from "../src/pages/BrowseAll.jsx";
import CourseListPage from "../src/pages/CourseListPage.jsx";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<BrowseAll />} />
        <Route path="/course-list" element={<CourseListPage />} />
        <Route path="/browse-all" element={<BrowseAll />} />
      </Routes>
    </Router>
  );
}
