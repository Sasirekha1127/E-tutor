import { courses } from "../data/coursedata.js";
import CourseCard from "./CourseCard";

export default function BestSellingCourses() {
    // Take only 10 courses for 2 rows
    const displayedCourses = courses.slice(0, 10);

    return (
        <section className="bg-[#F5F7FA] py-32 sm:py-20 min-h-[1000px]">
            <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-12">

                {/* Title */}
                <h2 className="text-2xl sm:text-4xl font-semibold text-center mb-12">
                    Best Selling Courses
                </h2>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 justify-items-center">
                    {displayedCourses.map((course) => (
                        <div key={course.id} className="w-full max-w-[220px]">
                            <CourseCard course={course} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
