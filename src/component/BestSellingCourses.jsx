import { useRef, useEffect, useState } from "react";
import { courses } from "../data/coursedata.js";
import CourseCard from "./CourseCard.jsx";

export default function BestSellingCourses() {
  const displayedCourses = Array.isArray(courses) ? courses.slice(0, 10) : [];

  if (displayedCourses.length === 0) return null;

  return (
    <section className="py-20 bg-[#F5F7FA]">
      <div className="max-w-[1080px] mx-auto px-6">
        <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-12">
          Best Selling Courses
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
          {displayedCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
