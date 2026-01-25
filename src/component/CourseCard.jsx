const categoryColors = {
  "design": "bg-[#FFEEE8] text-[#993D20]", 
  "development": "bg-[#EBEBFF] text-[#342F98]",
  "marketing": "bg-[#EBEBFF] text-[#342F98]",
  "music": "bg-[#FFEEE8] text-[#993D20]",
  "business": "bg-green-100 text-green-600",
  "it & software":"bg-[#FFEEE8] text-[#993D20]",
  "health & fitness": "bg-teal-100 text-teal-600",
  "lifestyle": "bg-[#FFEEE8] text-[#993D20]",
  "personal development": "bg-indigo-100 text-indigo-600",
  "productivity": "bg-gray-100 text-gray-600"
};

export default function CourseCard({ course }) {
  if (!course) return null;

  // Normalize category for safe lookup
  const categoryKey = course.category?.trim().toLowerCase();
  const categoryClass = categoryColors[categoryKey] || "bg-gray-100 text-gray-600";

  return (
    <div className="bg-white overflow-hidden shadow-sm hover:shadow-md transition w-full max-w-[320px]">

      {/* IMAGE */}
      <img
        src={course.image || "/placeholder.png"}
        alt={course.title || "Course"}
        className="w-full h-[160px] object-cover"
      />

      {/* CONTENT */}
      <div className="p-4 flex flex-col gap-2">

        {/* CATEGORY + PRICE */}
        <div className="flex items-center justify-between">
          <span
            className={`text-[10px] font-semibold px-2  py-1 rounded inline-block ${categoryClass}`}
          >
            {course.category}
          </span>
          <span className="text-orange-500 font-semibold">
            ${course.price}
          </span>
        </div>

        {/* TITLE */}
        <h3
          className="
            text-[13px]
            leading-[1.4]
            overflow-hidden
            border-b
            pb-4
          "
          style={{
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            maxHeight: "40.4px", // 🔥 VERY IMPORTANT
          }}
        >
          {course.title}
        </h3>

        {/* RATING + STUDENTS */}
        <div className="flex items-center justify-between text-sm text-gray-500 pt-2">
          <div className="flex items-center gap-1">
            ⭐ <span>{course.rating || "5.0"}</span>
          </div>
          <span className="text-gray-900">
            {course.studentsNumber || "265.7K"}{" "}
            <span className="text-gray-400">students</span>
          </span>
        </div>

      </div>
    </div>
  );
}
