import { courses } from "../data/coursedata";
import CourseCard from "./CourseCard";
import { Link } from "react-router-dom";

export default function RecentlyAdded() {
  const displayedCourses = courses.slice(-4); // last 4 courses

  return (
    <section className="py-16 sm:py-40">
      <div className="max-w-[1090px] mx-auto px-4 sm:px-6 lg:px-12">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-12">
          Recently Added Courses
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
          {displayedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
        <div className="flex justify-center mt-8">
          <Link
            to="/courses"
            className="bg-[#FFEEE8] py-2 px-4 text-orange-500 font-medium hover:bg-orange-500 hover:text-white transition"
          >
            Browse All Courses →
          </Link>
        </div>
      </div>
    </section>
  );
}
