import React from "react";
import Img1 from "../assets/topinstructor/image1.png";
import Img2 from "../assets/topinstructor/image2.png";
import Img3 from "../assets/topinstructor/image3.png";
import Img4 from "../assets/topinstructor/image4.png";
import Img5 from "../assets/topinstructor/image5.png";

const instructors = [
  {
    name: "Devon Lane",
    role: "Senior Developer",
    image: Img1,
    rating: 4.6,
    students: "854",
  },
  {
    name: "Darrell Steward",
    role: "Digital Product Designer",
    image: Img2,
    rating: 4.9,
    students: "451,444",
  },
  {
    name: "Jane Cooper",
    role: "UI/UX Designer",
    image: Img3,
    rating: 4.8,
    students: "435,671",
  },
  {
    name: "Albert Flores",
    role: "Adobe Instructor",
    image: Img4,
    rating: 4.7,
    students: "511,123",
  },
  {
    name: "Kathryn Murphy",
    role: "Lead Developer",
    image: Img5,
    rating: 4.2,
    students: "2,711",
  },
];

export default function TopInstructors() {
  return (
<section className="relative py-16 -mt-32 z-20">
      <div className="max-w-[1130px] mx-auto px-6">

        {/* Big Card Wrapper */}
        <div className="bg-white border border-gray-200 shadow-lg p-8">
          
          <h2 className="text-3xl font-semibold  text-center mb-10">
            Top instructor of the month
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-5 gap-4">
            {instructors.map((instructor) => (
              <div key={instructor.name} className="text-center border">
                <img
                  src={instructor.image}
                  alt={instructor.name}
                  className="w-full h-48 object-cover "
                />

                <div className="mt-4">
                  <h3 className="font-medium">{instructor.name}</h3>
                  <p className="text-sm text-gray-400">{instructor.role}</p>

                  <div className="border-t border-gray-200 my-3"></div>

                  <div className="flex items-center justify-center gap-2">
                    <span className="text-orange-400 font-bold">
                      ★ {instructor.rating}
                    </span>
                    <span className="text-gray-400 text-sm">
                      {instructor.students} students
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-400 mt-8">
            Thousands of students waiting for an instructor.{" "}
            <span className="text-orange-500 font-medium cursor-pointer">
              Become Instructor →
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
