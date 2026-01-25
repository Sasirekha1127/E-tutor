// src/pages/HomePage.jsx
import Hero from "../component/Hero.jsx";
import CategorySection from "../component/CategorySection.jsx";
import BestSellingCourses from "../component/BestSellingCourses.jsx";
import OurFeatureCourses from "../component/OurFeatureCourses.jsx";
import Recentlyadded from "../component/Recentlyadded.jsx";
import BecomeInstructor from "../component/BecomeInstructor.jsx";
import TopInstructor from "../component/TopInstructor.jsx";
import TrustedCompanies from "../component/TrustedCompanies.jsx";
import Footer from "../component/Footer.jsx";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <BestSellingCourses />
      <OurFeatureCourses />
      <Recentlyadded />
      <BecomeInstructor />
      <TopInstructor />
      <TrustedCompanies />/
      <Footer />
    </>
  );
}
