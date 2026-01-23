import { featureCourses } from "../data/featureCourses";
import FeatureCourseCard from "./FeatureCourseCard";

export default function OurFeatureCourses() {
  return (
    <section className="relative flex justify-center bg-[#FFFFFF]">
      {/* CARD-LIKE CONTAINER */}
      <div className="bg-white border p-10 max-w-[1080px] w-full relative z-10 -translate-y-32">
        
        {/* HEADER */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between mb-10">
          <h2 className="text-[25px] lg:text-[26px] font-semibold text-gray-900">
            Our feature courses
          </h2>
          <p className="max-w-md text-[12px] text-gray-500 leading-6 mr-6 ">
           Vestibulum sed dolor sed diam mollis maximus vel nec dolor.<br/> Donec varius purus et eleifend porta.
          </p>
        </div>

        {/* COURSES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 justify-items-center">
          {featureCourses.slice(0, 4).map((course) => (
            <FeatureCourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    </section>
  );
}
