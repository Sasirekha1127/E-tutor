import { courses } from "../data/coursedata.js";
import CourseCard from "./CourseCard";

export default function BestSellingCourses() {
    return (
        <section className="bg-[#F5F7FA] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">

            {/* Title */}
            <h2 className="text-3xl sm:text-4xl font-semibold text-center mb-10 sm:mb-12">
                Best Selling Courses
            </h2>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6 sm:gap-8">
                {courses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>
        </section>
    );
}
