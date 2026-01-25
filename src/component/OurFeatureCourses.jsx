import FeatureCourseCard from "../component/FeatureCourseCard.jsx";
import { featureCourses } from "../data/featureCourses.js";

export default function OurFeatureCourses() {
  return (
    <section className="relative flex justify-center bg-white pb-20 md:pb-32">
      
      <div
        className="
          bg-white border
          p-5 sm:p-8 lg:p-10
          max-w-[1080px] w-full
          relative z-10
          -mt-8 sm:-mt-12
        "
      >
        {/* HEADER */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between mb-8 lg:mb-10">
          
          <h2 className="text-[20px] sm:text-[22px] lg:text-[26px] font-semibold text-gray-900">
            Our feature courses
          </h2>

          <p className="max-w-md text-[12px] sm:text-[13px] text-gray-500 leading-6 lg:mr-6">
            Vestibulum sed dolor sed diam mollis maximus vel nec dolor.
            <br className="hidden sm:block" />
            Donec varius purus et eleifend porta.
          </p>

        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 justify-items-center">
          {featureCourses.slice(0, 4).map((course) => (
            <FeatureCourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    </section>
  );
}
