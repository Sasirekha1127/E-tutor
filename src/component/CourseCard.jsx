import { courses } from "../data/coursedata";
import CourseCard from "../component/CourseCard";
import { FiFilter, FiSearch } from "react-icons/fi";

export default function CourseList() {
  return (
    <section className="py-20 bg-[#F5F7FA]">
      <div className="max-w-[1090px] mx-auto px-6">

        {/* ================= TOP FILTER BAR ================= */}
        <div className="bg-white p-4 rounded-md shadow-sm mb-8">

          {/* Top row */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

            {/* Left side */}
            <div className="flex flex-wrap items-center gap-4">

              {/* Filter button */}
              <button className="flex items-center gap-2 border border-gray-200 px-4 py-2 rounded hover:bg-gray-100">
                <FiFilter />
                <span className="text-sm font-medium">Filter</span>
                <span className="ml-1 bg-orange-100 text-orange-500 text-xs px-2 rounded">
                  3
                </span>
              </button>

              {/* Search input */}
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="UI/UX Design"
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded w-[260px] focus:outline-none"
                />
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span>Sort by:</span>
              <select className="border border-gray-200 px-3 py-2 rounded focus:outline-none">
                <option>Trending</option>
                <option>Popular</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

          {/* Suggestions + result count */}
          <div className="mt-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 text-sm">

            <p className="text-gray-500">
              Suggestion:
              <span className="text-orange-500 ml-2">user interface</span>,
              <span className="text-orange-500 ml-2">user experience</span>,
              <span className="text-orange-500 ml-2">web design</span>,
              <span className="text-orange-500 ml-2">interface app</span>
            </p>

            <p className="text-gray-500">
              {courses.length.toLocaleString()} results found for
              <span className="font-medium"> “ui/ux design”</span>
            </p>
          </div>
        </div>

        {/* ================= COURSE GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>

      </div>
    </section>
  );
}
