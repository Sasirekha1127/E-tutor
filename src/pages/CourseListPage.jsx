import { useState } from "react";
import CourseFilter from "../component/CourseFilter.jsx"; // correct path
import CourseCard from "../component/CourseCard.jsx";
import { courses } from "../data/coursedata.js";

export default function CourseListPage() {
  const [filters, setFilters] = useState({
    category: [],
    tools: [],
    rating: [],
    level: [],
    price: [],
    duration: [],
  });

  const filteredCourses = courses.filter((course) => {
    if (filters.category.length && !filters.category.includes(course.category)) return false;
    if (filters.tools.length && !filters.tools.includes(course.tool)) return false;
    if (filters.rating.length && !filters.rating.includes(Math.floor(course.rating))) return false;
    if (filters.level.length && !filters.level.includes(course.level)) return false;
    if (filters.price.length && !filters.price.includes(course.priceType)) return false;
    if (filters.duration.length && !filters.duration.includes(course.duration)) return false;
    return true;
  });

  return (
    <section className="py-10 px-6 md:px-10 bg-[#F5F7FA]">
      <div className="max-w-[1200px] mx-auto flex gap-6">
        {/* Sidebar */}
        <CourseFilter filters={filters} setFilters={setFilters} />

        {/* Main content */}
        <div className="flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))
            ) : (
              <p className="col-span-3 text-gray-500 text-center">
                No courses found
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
