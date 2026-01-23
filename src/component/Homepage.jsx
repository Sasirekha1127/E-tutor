import Hero from "../component/Hero.jsx";
import CategorySection from "../component/CategorySection.jsx";
import BestSellingCourses from "../component/BestSellingCourses.jsx";
import OurFeatureCourses from "../component/OurFeatureCourses.jsx";
import Recentlyadded from "../component/Recentlyadded.jsx";
import BecomeInstructor from "./BecomeInstructor.jsx";
import TopInstructors from "./TopInstructor.jsx";
import TrustedCompanies from "./TrustedCompanies.jsx";
import Footer from "./Footer.jsx";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategorySection />
      <BestSellingCourses />
      <OurFeatureCourses />
      <Recentlyadded />
      <BecomeInstructor/>
      <TopInstructors/>
      <TrustedCompanies/>
      <Footer/>
    </>
  );
}
