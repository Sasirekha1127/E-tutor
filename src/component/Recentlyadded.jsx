import { courses } from "../data/coursedata.js";
import CourseCard from "./CourseCard";
import { Link } from "react-router-dom";


export default function RecentlyAddedCourses() {
    return (
        <section className="relative py-16 sm:py-20 -translate-y-28">
            <div className="max-w-[1090px] mx-auto my-5 px-4 sm:px-6 lg:px-12">

                {/* Title */}
                <h2 className="text-2xl sm:text-4xl font-semibold text-center mb-12">
                    Recently Added Courses
                </h2>

                {/* Grid wrapper for cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 justify-items-center ">
                    {courses.slice(0, 4).map((course) => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>

                {/* Browse All Button */}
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
