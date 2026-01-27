import { courses } from "../data/coursedata.js";
import CourseCard from "../component/CourseCard";
import { Link } from "react-router-dom";

export default function Recentlyadded() {
  return (
    <section className="relative py-16 sm:py-40 mt-[-17rem]">
      <div className="max-w-[1090px] mx-auto my-5 px-4 sm:px-6 lg:px-12">

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-12">
          Recently Added Courses
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center">
          {courses.slice(0, 4).map((course, idx, arr) => (
            <CourseCard
              key={course.id}
              course={course}
              isLast={idx === arr.length - 1} // pass true for last card only
            />
          ))}
        </div>

        {/* Button */}
        <div className="flex justify-center mt-8">
          <Link
            to="/courses"
            className="bg-[#FFEEE8] py-2 px-4 text-orange-500 font-medium hover:bg-orange-500 hover:text-white transition"
          >
            Browse All Course →
          </Link>
        </div>

      </div>
    </section>
  );
}
