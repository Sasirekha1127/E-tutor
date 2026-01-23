import { courses } from "../data/coursedata";
import CourseCard from "../component/CourseCard";

export default function CourseList() {
  return (
    <section className="py-20 bg-[#F5F7FA]">
      <div className="max-w-[1090px] mx-auto px-6">

        {/* Title + Result count */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h2 className="text-2xl font-semibold">
            UI/UX Design
          </h2>
          <p className="text-sm text-gray-500">
            {courses.length.toLocaleString()} results found
          </p>
        </div>

        {/* Course Grid (same as figma) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    </section>
  );
}
