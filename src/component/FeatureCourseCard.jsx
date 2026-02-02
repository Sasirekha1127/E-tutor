import { memo } from "react";
import { Star, User, BarChart2, Clock } from "lucide-react";

const FeatureCourseCard = memo(function FeatureCourseCard({ course = {} }) {
  const {
    image = "",
    title = "Untitled Course",
    category = "General",
    categoryColor = "bg-gray-100 text-gray-700",
    price = "Free",
    oldPrice = "",
    discount = "",
    instructor = "Unknown",
    instructorLogo = "",
    rating = 0,
    reviews = 0,
    students = 0,
    level = "Beginner",
    duration = "N/A",
    learnPoints = [],
  } = course;

  return (
    <div className="relative group w-full max-w-[530px]">

      {/* MAIN CARD */}
      <div className="bg-white border border-gray-200 flex flex-col md:flex-row md:h-[150px] shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden ">

        {/* COURSE IMAGE */}
        {image && (
          <img
            src={image}
            alt={title}
            loading="lazy"
            className="w-full h-[180px] md:w-[140px] md:h-full object-cover flex-shrink-0"
          />
        )}

        {/* CARD CONTENT */}
        <div className="flex flex-col font-bold p-3 flex-1 min-w-0">

          {/* CATEGORY + PRICE */}
          <div className="flex items-center justify-between mb-1">
            <span className={`text-[10px] px-2 py-[2px] ${categoryColor}`}>
              {category}
            </span>
            <div className="text-[11px]">
              <span className="font-semibold text-gray-900">{price}</span>
              {oldPrice && <span className="line-through text-gray-400 ml-1">{oldPrice}</span>}
            </div>
          </div>

          {/* TITLE */}
          <h3 className="font-semibold text-gray-900 text-[13px] mt-2 truncate group-hover:text-orange-500 transition-colors duration-300">
            {title}
          </h3>

          {/* INSTRUCTOR + RATING */}
          <div className="flex items-center justify-between text-[12px] mt-3 min-w-0">
            <div className="flex items-center gap-2 min-w-0">
              {instructorLogo && (
                <img
                  src={instructorLogo}   // ✅ corrected
                  alt={instructor}
                  loading="lazy"
                  className="w-5 h-5 rounded-full flex-shrink-0"
                />
              )}
              <span className="text-gray-600 truncate max-w-[80px]">{instructor}</span>
            </div>
            <div className="flex items-center gap-[2px] flex-shrink-0">
              <Star className="w-3 h-3 fill-orange-400 text-orange-400" />
              <span className="font-medium">{rating}</span>
              <span className="text-gray-400">({reviews})</span>
            </div>
          </div>

          {/* ICONS SECTION */}
          <div className="flex gap-4 border-t pt-2 mt-auto text-[11px] text-gray-600">
            <div className="flex items-center gap-1">
              <User className="w-3 h-3 text-purple-600" />
              <span>{students}</span>
            </div>
            <div className="flex items-center gap-1">
              <BarChart2 className="w-3 h-3 text-red-500" />
              <span>{level}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-green-500" />
              <span>{duration}</span>
            </div>
          </div>
        </div>
      </div>

      {/* HOVER MEGA CARD */}
      <div
        className="absolute top-0 left-0 w-full md:w-[485px] bg-white border shadow-2xl
          opacity-0 scale-95 pointer-events-none
          transition-all duration-300
          group-hover:opacity-100
          group-hover:scale-100
          group-hover:pointer-events-auto
          z-20"
      >
        <div className="p-5 space-y-3">
          <span className={`text-xs px-2 py-1  ${categoryColor}`}>{category}</span>

          <h3 className="font-semibold text-gray-900 text-[16px]">{title}</h3>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            {instructorLogo && (   // ✅ corrected
              <img
                src={instructorLogo} // ✅ corrected
                alt={instructor}
                className="w-5 h-5 rounded-full flex-shrink-0"
              />
            )}
            <span>{instructor}</span>
            ⭐ {rating} ({reviews})
          </div>

          <div className="flex gap-4 text-sm text-gray-500 flex-wrap">
            <div className="flex items-center gap-1">
              <User className="w-4 h-4 text-purple-600" />
              <span>{students} students</span>
            </div>
            <div className="flex items-center gap-1">
              <BarChart2 className="w-4 h-4 text-red-500" />
              <span>{level}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4 text-green-500" />
              <span>{duration}</span>
            </div>
          </div>

          {/* PRICE + DISCOUNT */}
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold">{price}</span>
            {oldPrice && <span className="line-through text-gray-400">{oldPrice}</span>}
            {discount && <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1 ">{discount}</span>}
          </div>

          {/* WHAT YOU'LL LEARN */}
          {learnPoints.length > 0 && (
            <ul className="text-sm text-gray-600 space-y-1">
              {learnPoints.map((point, i) => (
                <li key={i}>✅ {point}</li>
              ))}
            </ul>
          )}

          <div className="flex gap-3 mt-3 flex-wrap">
            <button
              onClick={() => addToCart(course)}
              className="flex-1 bg-orange-500 text-white py-2 rounded">
              Add To Cart
            </button>
            <button
              onClick={() => navigate(`/course/${course.id}`)}
              className="flex-1 bg-orange-50 text-orange-500 py-2 rounded">
              Course Detail
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

export default FeatureCourseCard;
