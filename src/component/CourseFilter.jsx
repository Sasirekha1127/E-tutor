import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";

export default function CourseFilter({ filters, setFilters }) {
  const [priceRange, setPriceRange] = useState(filters.price || [0, 5000]);
  const [openSections, setOpenSections] = useState({
    CATEGORY: true,
    TOOLS: true,
    RATING: true,
    PRICE: true,
    DURATION: true,
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const toggleSection = (section) =>
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));

  const handleCheckboxChange = (type, value) =>
    setFilters((prev) => {
      const prevArr = prev[type] || [];
      return {
        ...prev,
        [type]: prevArr.includes(value)
          ? prevArr.filter((v) => v !== value)
          : [...prevArr, value],
      };
    });

  const handlePriceChange = (index, value) => {
    const newRange = [...priceRange];
    newRange[index] = Number(value);
    setPriceRange(newRange);
    setFilters((prev) => ({ ...prev, price: newRange }));
  };

  const renderCheckboxGroup = (title, options, type) => (
    <div className="mb-4">
      <button
        type="button"
        onClick={() => toggleSection(title)}
        className="w-full flex justify-between items-center font-semibold mb-2 border-b pb-1"
      >
        {title}
        {openSections[title] ? <FiChevronUp /> : <FiChevronDown />}
      </button>
      {openSections[title] && (
        <div className="space-y-2">
          {options.map((option) => {
            const checked = (filters[type] || []).includes(option);
            return (
              <label
                key={option}
                className={`flex justify-between items-center p-2 rounded cursor-pointer ${
                  checked ? "bg-orange-100 text-orange-600" : "text-gray-800"
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleCheckboxChange(type, option)}
                    className="w-4 h-4 accent-orange-500"
                  />
                  <span>{option}</span>
                </div>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* MOBILE FILTER TOGGLE */}
      <div className="lg:hidden mb-4 px-4">
        <button
          onClick={() => setShowMobileFilters(!showMobileFilters)}
          className="w-full py-2 px-4 bg-orange-500 text-white rounded flex justify-between items-center"
        >
          Filters {showMobileFilters ? <FiChevronUp /> : <FiChevronDown />}
        </button>
        {showMobileFilters && (
          <div className="mt-4 p-4 bg-white rounded shadow space-y-4">
            {renderCheckboxGroup(
              "CATEGORY",
              ["Design", "Development", "Marketing", "Business", "IT & Software", "Music", "Lifestyle", "Health & Fitness"],
              "category"
            )}
            {renderCheckboxGroup(
              "TOOLS",
              ["HTML 5", "CSS 3", "React", "Node.js", "JavaScript", "AWS", "SEO"],
              "tools"
            )}
            {renderCheckboxGroup("RATING", [5, 4, 3, 2, 1], "rating")}
            <div className="border p-4 rounded">
              <button
                className="w-full flex justify-between font-semibold border-b pb-1 mb-2"
                onClick={() => toggleSection("PRICE")}
              >
                PRICE {openSections.PRICE ? <FiChevronUp /> : <FiChevronDown />}
              </button>
              {openSections.PRICE && (
                <div className="flex gap-2 items-center mt-2">
                  <input
                    type="number"
                    value={priceRange[0]}
                    min={0}
                    max={priceRange[1]}
                    onChange={(e) => handlePriceChange(0, e.target.value)}
                    className="w-full border rounded px-2 py-1"
                  />
                  <span>-</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    min={priceRange[0]}
                    max={5000}
                    onChange={(e) => handlePriceChange(1, e.target.value)}
                    className="w-full border rounded px-2 py-1"
                  />
                </div>
              )}
            </div>
            {renderCheckboxGroup(
              "DURATION",
              ["6-12 Months", "3-6 Months", "1-3 Months", "1-4 Weeks", "1-7 Days"],
              "duration"
            )}
          </div>
        )}
      </div>

      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:block w-64 p-6 bg-white rounded shadow space-y-4">
        {renderCheckboxGroup(
          "CATEGORY",
          ["Design", "Development", "Marketing", "Business", "IT & Software", "Music", "Lifestyle", "Health & Fitness"],
          "category"
        )}
        {renderCheckboxGroup(
          "TOOLS",
          ["HTML 5", "CSS 3", "React", "Node.js", "JavaScript", "AWS", "SEO"],
          "tools"
        )}
        {renderCheckboxGroup("RATING", [5, 4, 3, 2, 1], "rating")}
        <div className="border p-4 rounded">
          <button
            className="w-full flex justify-between font-semibold border-b pb-1 mb-2"
            onClick={() => toggleSection("PRICE")}
          >
            PRICE {openSections.PRICE ? <FiChevronUp /> : <FiChevronDown />}
          </button>
          {openSections.PRICE && (
            <div className="flex gap-2 items-center mt-2">
              <input
                type="number"
                value={priceRange[0]}
                min={0}
                max={priceRange[1]}
                onChange={(e) => handlePriceChange(0, e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
              <span>-</span>
              <input
                type="number"
                value={priceRange[1]}
                min={priceRange[0]}
                max={5000}
                onChange={(e) => handlePriceChange(1, e.target.value)}
                className="w-full border rounded px-2 py-1"
              />
            </div>
          )}
        </div>
        {renderCheckboxGroup(
          "DURATION",
          ["6-12 Months", "3-6 Months", "1-3 Months", "1-4 Weeks", "1-7 Days"],
          "duration"
        )}
      </aside>
    </>
  );
}
