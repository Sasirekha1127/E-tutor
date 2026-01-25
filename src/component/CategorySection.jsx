import icon1 from "../assets/homepage/icon1.png";
import icon2 from "../assets/homepage/icon2.png";
import icon3 from "../assets/homepage/icon3.png";
import icon4 from "../assets/homepage/icon4.png";
import icon5 from "../assets/homepage/icon5.png";
import icon6 from "../assets/homepage/icon6.png";
import icon7 from "../assets/homepage/icon7.png";
import icon8 from "../assets/homepage/icon8.png";
import icon9 from "../assets/homepage/icon9.png";
import icon10 from "../assets/homepage/icon10.png";
import icon11 from "../assets/homepage/icon11.png";
import icon12 from "../assets/homepage/icon12.png";


const categories = [
  { title: "Label", count: "63,476 Courses", icon: icon1, bg: "bg-indigo-50" },
  { title: "Business", count: "52,822 Courses", icon: icon2, bg: "bg-green-50" },
  { title: "Finance & Accounting", count: "33,841 Courses", icon: icon3, bg: "bg-orange-50" },
  { title: "IT & Software", count: "22,649 Courses", icon: icon4, bg: "bg-red-50" },
  { title: "Personal Development", count: "20,126 Courses", icon: icon5, bg: "bg-orange-100" },
  { title: "Office Productivity", count: "13,932 Courses", icon: icon6, bg: "bg-gray-100" },
  { title: "Marketing", count: "12,068 Courses", icon: icon7, bg: "bg-indigo-100" },
  { title: "Photography & Video", count: "6,196 Courses", icon: icon8, bg: "bg-gray-50" },
  { title: "Lifestyle", count: "2,736 Courses", icon: icon9, bg: "bg-orange-50" },
  { title: "Design", count: "2,600 Courses", icon: icon10, bg: "bg-orange-100" },
  { title: "Health & Fitness", count: "1,678 Courses", icon: icon11, bg: "bg-green-100" },
  { title: "Music", count: "959 Courses", icon: icon12, bg: "bg-orange-50" },
];
export default function CategorySection() {
  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-[1090px] mx-auto px-4 sm:px-6 lg:px-12">

        <h2 className="text-2xl sm:text-4xl font-semibold text-center mb-12">
          Browse Top Categories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((item) => (
            <div
              key={item.title}
              className={`flex items-center gap-4 p-2 sm:p-3 ${item.bg} hover:shadow-lg transition-all duration-300 cursor-pointer`}
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 bg-white flex items-center justify-center shadow-sm">
                <img
                  src={item.icon}
                  alt={item.title}
                  loading="lazy"
                  className="w-6 h-6 sm:w-7 sm:h-7 object-contain"
                />
              </div>

              <div>
                <h4 className="font-semibold text-sm text-gray-800">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-xs sm:text-sm mt-1">
                  {item.count}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm sm:text-base text-gray-500 mt-10">
          We have more categories & subcategories.{" "}
          <span className="text-orange-500 font-medium cursor-pointer">
            Browse All →
          </span>
        </p>

      </div>
    </section>
  );
}
