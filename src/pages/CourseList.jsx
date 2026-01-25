// src/components/CourseCard.jsx
import CourseFilter from "../component/CourseFilter.jsx";
import CourseCard from "../component/CourseCard.jsx";

export default function CourseCard({ course }) {
  return (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition p-4 flex flex-col">
      <img
        src={course.image}
        alt={course.title}
        className="w-full h-40 object-cover rounded-md mb-3"
      />
      <h3 className="font-semibold text-lg mb-1 line-clamp-2">{course.title}</h3>
      <p className="text-sm text-gray-500 mb-2">{course.tool}</p>
      <div className="flex justify-between items-center mt-auto">
        <span className="text-orange-500 font-semibold">{course.priceType}</span>
        <span className="text-gray-400 text-sm">{course.duration}</span>
      </div>
    </div>
  );
}
