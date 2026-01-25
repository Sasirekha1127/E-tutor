import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import CourseCard from "../component/CourseCard.jsx"; // your course card component

export default function CourseFilter({ courses = [], filters, setFilters }) {
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [openSections, setOpenSections] = useState({
    CATEGORY: true,
    TOOLS: true,
    RATING: true,
    PRICE: true,
    DURATION: true,
  });

  const [currentPage, setCurrentPage] = useState(1);
  const coursesPerPage = 28; // 4 columns x 7 rows

  // Safe filters
  const safeFilters = {
    category: filters.category || [],
    tools: filters.tools || [],
    rating: filters.rating || [],
    price: filters.price || [0, 5000],
    duration: filters.duration || [],
  };

  const toggleSection = (section) => {
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  const handleCheckboxChange = (type, value) => {
    setFilters((prev) => {
      const prevArray = prev[type] || [];
      const exists = prevArray.includes(value);
      return {
        ...prev,
        [type]: exists
          ? prevArray.filter((v) => v !== value)
          : [...prevArray, value],
      };
    });
  };

  const handlePriceChange = (index, value) => {
    const newRange = [...priceRange];
    newRange[index] = Number(value);
    setPriceRange(newRange);
    setFilters((prev) => ({ ...prev, price: newRange }));
  };

  const getCount = (type, value) => {
    return courses.filter((course) => {
      if (type === "category")
        return course.category?.toLowerCase() === value.toLowerCase();
      if (type === "tools")
        return Array.isArray(course.tools) && course.tools.some((tool) => tool.toLowerCase() === value.toLowerCase());
      if (type === "rating") return Math.floor(course.rating) === value;
      if (type === "duration") return course.duration === value;
      return false;
    }).length;
  };

  const renderCheckboxGroup = (title, options, type) => (
    <div>
      <button
        type="button"
        onClick={() => toggleSection(title)}
        className="w-full flex justify-between items-center font-semibold mb-2 text-left border-b pb-1"
      >
        {title}
        {openSections[title] ? <FiChevronUp /> : <FiChevronDown />}
      </button>

      {openSections[title] && (
        <div className="pl-2 space-y-2">
          {options.map((option) => {
            const isChecked = safeFilters[type].includes(option);
            return (
              <label
                key={option}
                className={`flex justify-between items-center w-full cursor-pointer p-1 rounded ${
                  isChecked ? "bg-orange-100 text-orange-600" : "text-gray-800"
                }`}
              >
                <span className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleCheckboxChange(type, option)}
                    className="w-4 h-4 rounded border-gray-300 accent-white checked:bg-orange-500"
                  />
                  {option}
                </span>
                <span className="text-gray-500 text-sm">{getCount(type, option)}</span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );

  // -------------- PAGINATION LOGIC ----------------
  const filteredCourses = courses; // apply your filters here if needed
  const totalPages = Math.ceil(filteredCourses.length / coursesPerPage);

  const indexOfLastCourse = currentPage * coursesPerPage;
  const indexOfFirstCourse = indexOfLastCourse - coursesPerPage;
  const currentCourses = filteredCourses.slice(indexOfFirstCourse, indexOfLastCourse);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 p-6 space-y-6 bg-white border-r">
          {/* CATEGORY */}
          <div className="border p-4 rounded">
            {renderCheckboxGroup(
              "CATEGORY",
              ["Design", "Development", "Marketing", "Business", "IT & Software", "Music", "Lifestyle", "Health & Fitness"],
              "category"
            )}
          </div>

          {/* TOOLS */}
          <div className="border p-4 rounded">
            {renderCheckboxGroup(
              "TOOLS",
              ["HTML 5", "CSS 3", "React", "Webflow", "Node.js", "Laravel", "SaaS", "Wordpress", "Networking", "AWS", "Security", "Linux", "Mailchimp", "Automation", "SEO", "Google Ads", "Content", "Instagram", "Facebook", "JavaScript", "Cloud", "Hardware"],
              "tools"
            )}
          </div>

          {/* RATING */}
          <div className="border p-4 rounded">
            {renderCheckboxGroup("RATING", [1, 2, 3, 4, 5], "rating")}
          </div>

          {/* PRICE */}
          <div className="border p-4 rounded">
            <button
              type="button"
              onClick={() => toggleSection("PRICE")}
              className="w-full flex justify-between items-center font-semibold mb-2 text-left border-b pb-1"
            >
              PRICE
              {openSections.PRICE ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {openSections.PRICE && (
              <div className="pl-2 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    value={priceRange[0]}
                    onChange={(e) => handlePriceChange(0, e.target.value)}
                    className="w-full"
                  />
                  <span className="text-gray-500 text-sm">{priceRange[0]}</span>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="range"
                    min="0"
                    max="5000"
                    value={priceRange[1]}
                    onChange={(e) => handlePriceChange(1, e.target.value)}
                    className="w-full"
                  />
                  <span className="text-gray-500 text-sm">{priceRange[1]}</span>
                </div>
              </div>
            )}
          </div>

          {/* DURATION */}
          <div className="border p-4 rounded">
            {renderCheckboxGroup(
              "DURATION",
              ["6-12 Months", "3-6 Months", "1-3 Months", "1-4 Weeks", "1-7 Days"],
              "duration"
            )}
          </div>
        </aside>

       <main className="flex-1 p-6 overflow-hidden">
  {/* 4 columns x 7 rows */}
  <div className="grid grid-cols-4 gap-6">
    {currentCourses.map((course) => (
      <div
        key={course.id}
        className="w-full bg-white rounded shadow p-4 flex flex-col"
      >
        {/* Image */}
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-40 object-cover rounded mb-3"
        />

        {/* Title */}
        <h3 className="text-sm font-semibold mb-1">{course.title}</h3>

        {/* Price & Rating */}
        <div className="flex justify-between items-center text-sm text-gray-600">
          <span>{course.price}</span>
          <span>{'⭐'.repeat(Math.floor(course.rating))}</span>
        </div>

        {/* Students */}
        <p className="text-xs text-gray-400 mt-1">{course.studentsNumber} {course.studentsLabel}</p>
      </div>
    ))}
  </div>

  {/* PAGINATION */}
  <div className="flex justify-center items-center gap-3 mt-6">
    <button
      onClick={() => handlePageChange(currentPage - 1)}
      disabled={currentPage === 1}
      className="px-3 py-1 border rounded disabled:opacity-50"
    >
      Prev
    </button>

    {[...Array(totalPages)].map((_, idx) => (
      <button
        key={idx}
        onClick={() => handlePageChange(idx + 1)}
        className={`px-3 py-1 border rounded ${
          currentPage === idx + 1 ? "bg-orange-500 text-white" : ""
        }`}
      >
        {idx + 1}
      </button>
    ))}

    <button
      onClick={() => handlePageChange(currentPage + 1)}
      disabled={currentPage === totalPages}
      className="px-3 py-1 border rounded disabled:opacity-50"
    >
      Next
    </button>
  </div>
</main>

      </div>
    </div>
  );
}
