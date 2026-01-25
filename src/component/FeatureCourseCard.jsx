import { memo } from "react";
import { Star, User, BarChart2, Clock } from "lucide-react";

const FeatureCourseCard = memo(function FeatureCourseCard({ course }) {
  return (
    <div
      className="
        group bg-white border border-gray-200
        w-full max-w-[530px]
        flex flex-col md:flex-row     
        md:h-[150px]
        shadow-sm hover:shadow-md
        transition-all duration-300
        overflow-hidden
      "
    >

      {/* IMAGE */}
      <img
        src={course.image}
        alt={course.title}
        loading="lazy"
        className="
          w-full h-[180px]            /* mobile */
          md:w-[140px] md:h-full      /* desktop */
          object-cover
          flex-shrink-0
        "
      />

      {/* CONTENT */}
      <div className="flex flex-col font-bold p-3 flex-1 min-w-0">

        <div className="flex items-center justify-between mb-1">
          <span className={`text-[10px] px-2 py-[2px] ${course.categoryColor}`}>
            {course.category}
          </span>

          <div className="text-[11px]">
            <span className="font-semibold text-gray-900">
              {course.price}
            </span>
            <span className="line-through text-gray-400 ml-1">
              {course.oldPrice}
            </span>
          </div>
        </div>

        <h3
          className="
            font-semibold text-gray-900 text-[13px] mt-2
            truncate
            group-hover:text-orange-500
            transition-colors duration-300
          "
        >
          {course.title}
        </h3>

        <div className="flex items-center justify-between text-[12px] mt-3 min-w-0">

          <div className="flex items-center gap-2 min-w-0">
            <img
              src={course.instructorLogo}
              alt={course.instructor}
              loading="lazy"
              className="w-5 h-5 rounded-full flex-shrink-0"
            />
            <span className="text-gray-600 truncate max-w-[80px]">
              {course.instructor}
            </span>
          </div>

          <div className="flex items-center gap-[2px] flex-shrink-0">
            <Star className="w-3 h-3 fill-orange-400 text-orange-400" />
            <span className="font-medium">{course.rating}</span>
            <span className="text-gray-400">({course.reviews})</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t pt-2 mt-auto text-[11px] text-gray-600">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3 text-purple-600" />
            <span>{course.students}</span>
          </div>

          <div className="flex items-center gap-1">
            <BarChart2 className="w-3 h-3 text-red-500" />
            <span>{course.level}</span>
          </div>

          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3 text-green-500" />
            <span>{course.duration}</span>
          </div>
        </div>

      </div>
    </div>
  );
});

export default FeatureCourseCard;
