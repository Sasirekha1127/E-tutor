import { Star } from "lucide-react";

export default function CourseCard({ course }) {
    return (
        <div className="bg-white overflow-hidden border hover:shadow-md transition flex flex-col">

            {/* Image */}
            <img
                src={course.image}
                alt={course.title}
                className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">

                {/* Category + Price */}
                <div className="flex items-center justify-between mb-3">
                    <span
                        className={`text-xs px-3 py-1 ${course.categoryColor}`}
                    >
                        {course.category}
                    </span>
                    <span className="font-semibold text-orange-500">
                        {course.price}
                    </span>
                </div>

                {/* Title (fixed height) */}
                <h3 className="font-semibold text-gray-900 text-[16px] leading-[22px] line-clamp-2">
                    {course.title}
                </h3>


                {/* Divider always at bottom */}
                <div className="mt-auto pt-4">
                    <div className="flex items-center border-t pt-4 justify-between text-sm text-gray-500">

                        {/* Rating */}
                        <div className="flex items-center gap-2">
                            <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                            <span className="font-medium text-gray-700">
                                {course.rating}
                            </span>
                        </div>

                        {/* Students */}
                        <span>
                            <span className="text-gray-800 font-medium">{course.studentsNumber}</span>{" "}
                            <span className="text-gray-400 font-normal">{course.studentsLabel}</span>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}
