import { useRef, useState, useEffect } from "react";
import { Star, User, BarChart2, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";



export default function CourseCard({ course }) {
  if (!course) return null;
    console.log("Course ID:", course.id);


  const cardRef = useRef(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [hoverPosition, setHoverPosition] = useState("left"); // "left", "right", "bottom"

  const categoryColors = {
    design: "bg-[#FFEEE8] text-[#993D20]",
    development: "bg-[#EBEBFF] text-[#342F98]",
    marketing: "bg-[#EBEBFF] text-[#342F98]",
    music: "bg-[#FFEEE8] text-[#993D20]",
    business: "bg-green-100 text-green-600",
    "it & software": "bg-[#FFEEE8] text-[#993D20]",
    "health & fitness": "bg-teal-100 text-teal-600",
    lifestyle: "bg-[#FFEEE8] text-[#993D20]",
  };

  const categoryKey = course.category
    ?.toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

  const categoryClass = categoryColors[categoryKey] || "bg-gray-100 text-gray-600";

  // Check hover position dynamically
  const handleHover = () => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const cardWidth = 300; // width of mega card
    const cardHeight = 400; // approximate height
    const padding = 8; // small padding from edge

    if (window.innerWidth < 640) {
      // Mobile: show below
      setHoverPosition("bottom");
    } else if (rect.right + cardWidth + padding > window.innerWidth) {
      // not enough space to the right
      setHoverPosition("left");
    } else {
      setHoverPosition("right");
    }
  };

  const getHoverClasses = () => {
    switch (hoverPosition) {
      case "left":
        return "right-full mr-2 left-auto top-0";
      case "right":
        return "left-full ml-2 top-0";
      case "bottom":
        return "top-full mt-2 left-1/2 -translate-x-1/2";
      default:
        return "left-full ml-2 top-0";
    }
  };

  return (
    <div
      className="relative group w-full max-w-[320px]"
      ref={cardRef}
      onMouseEnter={handleHover}
    >
      {/* MAIN CARD */}
      <div
        onClick={() => navigate(`/course/${course.id}`)}
        className="bg-white shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden cursor-pointer"
      >
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-[160px] object-cover"
        />
        <div className="p-4 flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className={`text-[10px] px-2 py-1 rounded ${categoryClass}`}>
              {course.category}
            </span>
            <span className="text-orange-500 font-semibold">{course.price}</span>
          </div>
          <h3
            className="
    text-[14px]
    text-gray-900
    leading-[1.4]
    line-clamp-2
    overflow-hidden
  "
          >
            {course.title}
          </h3>

          <div className="flex justify-between text-sm text-gray-500 pt-2">
            <span className="flex items-center gap-1">
              <Star className="w-4 h-4 text-orange-400" /> {course.rating || 5}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-4 h-4 text-purple-600" /> {course.studentsNumber || 0} students
            </span>
          </div>
        </div>
      </div>

      {/* HOVER MEGA CARD */}
      <div
        className={`absolute ${getHoverClasses()} w-[250px] h-[310px] max-w-[80vw] bg-white border shadow-2xl p-4 space-y-3
                    opacity-0 scale-95 pointer-events-none
                    transition-all duration-300
                    group-hover:opacity-100
                    group-hover:scale-100
                    group-hover:pointer-events-auto
                    z-20`}
      >
        <span className={`text-xs px-2 py-1 ${categoryClass}`}>
          {course.category}
        </span>
        <h3
          className="
    text-[14px]
    font-semibold
    text-gray-900
    leading-[1.4]
    line-clamp-2
    overflow-hidden
  "
        >
          {course.title}
        </h3>


        <div className="flex items-center gap-2 text-sm text-gray-500">
          {course.instructorLogo && (
            <img
              src={course.instructorLogo}
              className="w-5 h-5"
              alt={course.instructor}
            />
          )}
          <span>{course.instructor || "Unknown"}</span>
          <span className="flex items-center gap-1">
            <Star className="w-4 h-4 text-orange-400" /> {course.rating || 5} ({course.reviews || 0})
          </span>
        </div>

        <div className="flex flex-col gap-2 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <User className="w-4 h-4 text-purple-600" /> {course.studentsNumber || 0} students
          </div>
          <div className="flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-red-500" /> {course.level || "Beginner"}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-green-500" /> {course.duration || "N/A"}
          </div>
        </div>

        {course.oldPrice && course.discount && (
          <div className="flex items-center gap-3">
            <span className="text-lg font-semibold">{course.price}</span>
            <span className="line-through text-gray-400">{course.oldPrice}</span>
            <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1">
              {course.discount}
            </span>
          </div>
        )}

        {course.learnPoints && course.learnPoints.length > 0 && (
          <ul className="text-sm text-gray-600 space-y-1">
            {course.learnPoints.map((point, i) => (
              <li key={i}>✅ {point}</li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2 -mt-3 text-[13px]">
          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(course);
            }}
            className="w-full bg-orange-500 text-white py-2 "
          >
            Add To Cart
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/course/${course.id}`);
            }}
            className="w-full bg-orange-50 text-orange-500 py-2 "
          >
            Course Detail
          </button>
        </div>



      </div>
    </div>
  );
}
