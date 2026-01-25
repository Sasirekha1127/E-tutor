import React, { useState, useEffect } from "react";
import CourseCard from "../component/CourseCard.jsx";
import CourseFilter from "../component/CourseFilter.jsx";
import { courses, courselist } from "../data/coursedata.js";
import { FiSearch } from "react-icons/fi";
import Faders from "../assets/homepage/Faders.png";
import Footer from "../component/Footer.jsx";

export default function BrowseAll() {
  const allCourses = [...courses, ...courselist];

  // -----------------------
  // STATE
  // -----------------------
  const [filters, setFilters] = useState({
    category: [],
    tools: [],
    rating: [],
    price: [],
    duration: [],
    priceRange: 5000,
  });

  const [search, setSearch] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // -----------------------
  // FILTERED COURSES
  // -----------------------
  const filteredCourses = allCourses.filter((course) => {
    // CATEGORY
    if (filters.category.length) {
      const c = (course.category || "").toLowerCase();
      if (!filters.category.some((f) => c.includes(f.toLowerCase()))) return false;
    }

    // TOOLS
    if (filters.tools.length) {
      const tools = (course.tools || []).map((t) => t.toLowerCase());
      if (!filters.tools.some((t) => tools.includes(t.toLowerCase()))) return false;
    }

    // DURATION
    if (filters.duration.length && course.duration) {
      if (!filters.duration.includes(course.duration)) return false;
    }

    // RATING
    if (filters.rating.length) {
      if (course.rating == null) return false;
      if (!filters.rating.some((r) => Math.floor(course.rating) === parseInt(r))) return false;
    }

    // PRICE TYPE
    if (filters.price.length) {
      const type = course.price === 0 || course.price === "0" ? "Free" : "Paid";
      if (!filters.price.includes(type)) return false;
    }

    // PRICE RANGE
    if (filters.priceRange && course.price > filters.priceRange) return false;

    // SEARCH
    if (search) {
      const title = (course.title || "").toLowerCase();
      if (!title.includes(search.toLowerCase())) return false;
    }

    return true;
  });

  // -----------------------
  // PAGINATION
  // -----------------------
  const itemsPerPage = showFilters ? 21 : 28;
  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const paginatedCourses = filteredCourses.slice(start, start + itemsPerPage);

  // Reset page when filters/search/toggle changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, search, showFilters]);

  // -----------------------
  // RENDER
  // -----------------------
  return (
    <div className="min-h-screen flex flex-col">
      <section className="py-10 px-6 bg-[#F5F7FA] flex-1">
        <div className="max-w-[1000px] mx-auto">
          {/* TOP BAR */}
          <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
            <div className="flex gap-4 items-center">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-5 py-2 text-sm rounded-md border
                  ${showFilters ? "bg-orange-500 text-white border-orange-500" : "bg-white"}`}
              >
                <img src={Faders} className="w-4 h-4" />
                Filter
              </button>

              <div className="relative w-64">
                <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search courses..."
                  className="border px-10 py-2 rounded-md w-full text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex gap-6">
            {/* SIDEBAR */}
            {showFilters && (
              <aside className="w-[260px] shrink-0">
                <CourseFilter
                  filters={filters}
                  setFilters={setFilters}
                  courses={allCourses}
                />
              </aside>
            )}

            {/* COURSES GRID */}
            <div className="flex-1">
              {/* INFO TEXT */}
              {filteredCourses.length > 0 && (
                <p className="text-sm text-gray-500 mb-4 text-center">
                  Showing{" "}
                  <span className="font-medium">
                    {start + 1}–{Math.min(start + itemsPerPage, filteredCourses.length)}
                  </span>{" "}
                  of <span className="font-medium">{filteredCourses.length}</span> courses
                </p>
              )}

              {/* GRID */}
              <div
                className={`grid gap-6 ${showFilters ? "grid-cols-3" : "grid-cols-4"}`}
              >
                {filteredCourses.length === 0 ? (
                  <p className="col-span-full text-center text-gray-500">
                    No courses found
                  </p>
                ) : (
                  paginatedCourses.map((course, i) => (
                    <CourseCard key={`${course.id}-${i}`} course={course} />
                  ))
                )}
              </div>

              {/* PAGINATION */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-2 mt-6">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                    className="px-3 py-1 border rounded disabled:opacity-40"
                  >
                    Prev
                  </button>

                  {Array.from({ length: totalPages }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(i + 1)}
                      className={`px-3 py-1 border rounded ${
                        currentPage === i + 1
                          ? "bg-orange-500 text-white border-orange-500"
                          : "bg-white text-gray-600"
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="px-3 py-1 border rounded disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
