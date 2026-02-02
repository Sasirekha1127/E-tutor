import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { courses } from "../data/coursedata";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { FiHeart } from "react-icons/fi";

// Images
import Clock from "../assets/Coursedetails/Clock.png";
import Notepad from "../assets/Coursedetails/Notepad.png";
import Notebook from "../assets/Coursedetails/Notebook.png";
import Users from "../assets/Coursedetails/Users.png";
import bar from "../assets/Coursedetails/bar.png";
import clockimg from "../assets/Coursedetails/clockimg.png";
import dollarimg from "../assets/Coursedetails/dollarimg.png";
import Monitor from "../assets/Coursedetails/Monitor.png";
import Stack from "../assets/Coursedetails/Stack.png";
import Notepadimg from "../assets/Coursedetails/Notepadimg.png";
import Notebookimg from "../assets/Coursedetails/Notebookimg.png";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  const [activeTab, setActiveTab] = useState("Overview");
  const [isWishlisted, setIsWishlisted] = useState(false);

  const course = courses.find((c) => String(c.id) === String(id));

 const handleBuyNow = () => {
  const isLoggedIn = localStorage.getItem("token");

  if (isLoggedIn) {
    // pass course data to checkout
    navigate("/checkout", { state: { course } });
  } else {
    // send user to login with course info
    navigate("/signup", { state: { from: "/checkout", course } });
  }
};



  if (!course) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-gray-500">
        Course not found
      </div>
    );
  }

  // Wishlist handler
  const handleWishlist = () => {
    addToWishlist(course);
    setIsWishlisted((prev) => !prev);
  };

  const overviewByCategory = {
    "Web Development":
      "This Web Development course helps you build modern, responsive websites using HTML, CSS, JavaScript, and popular frameworks.",
    "UI/UX Design":
      "This UI/UX Design course focuses on wireframing, prototyping, and usability testing.",
    "Data Science":
      "This Data Science course teaches data analysis, statistics, and machine learning.",
    Default:
      "This course helps you gain practical, job-ready skills with hands-on projects.",
  };

  const overviewText =
    overviewByCategory[course.category] || overviewByCategory.Default;

  const reviews = [
    { name: "Kumar", rating: 5, comment: "Excellent course!" },
    { name: "Priya S", rating: 4, comment: "Very beginner friendly." },
    { name: "Rahul M", rating: 5, comment: "Highly recommended." },
  ];

  return (
    <section className="bg-[#F5F7FA] py-10">
      <div className="max-w-5xl mx-auto px-4 flex flex-col lg:flex-row gap-8">

        {/* LEFT */}
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-semibold mb-2">
            {course.title}
          </h1>
          <p className="text-gray-600 mb-4">{course.category}</p>

          <img
            src={course.image}
            alt={course.title}
            className="w-full h-60 md:h-96 object-cover"
          />

          {/* Tabs */}
          <div className="flex gap-6 mt-6 border-b overflow-x-auto">
            {["Overview", "Curriculum", "Instructor", "Review"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 font-medium ${activeTab === tab
                    ? "border-b-2 border-orange-500 text-gray-900"
                    : "text-gray-500"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="mt-6">
            {activeTab === "Overview" && (
              <p className="text-gray-700">{overviewText}</p>
            )}

            {activeTab === "Curriculum" && (
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Introduction</li>
                <li>Core Concepts</li>
                <li>Hands-on Projects</li>
                <li>Final Assessment</li>
              </ul>
            )}

            {activeTab === "Instructor" && (
              <p className="text-gray-700">
                Learn from industry experts with real-world experience.
              </p>
            )}

            {activeTab === "Review" && (
              <div className="space-y-4">
                {reviews.map((r, i) => (
                  <div key={i} className="bg-white p-4 border">
                    <div className="flex justify-between">
                      <h4 className="font-medium">{r.name}</h4>
                      <span className="text-orange-500">
                        {"⭐".repeat(r.rating)}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full lg:w-96">
          <div className="bg-white shadow p-6 lg:sticky lg:top-24">

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-2xl font-semibold">₹{course.price}</span>
              <span className="line-through text-gray-400">₹4999</span>
              <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1">
                56% OFF
              </span>
            </div>

            {/* Meta */}
            <div className="mt-6 space-y-4 text-sm border-b pb-5">
              {[
                { icon: Clock, label: "Duration", value: "6 Months" },
                { icon: bar, label: "Level", value: "Beginner" },
                { icon: Users, label: "Students", value: "69,419" },
                { icon: Notepad, label: "Language", value: "English" },
              ].map((item, i) => (
                <div key={i} className="flex justify-between">
                  <div className="flex gap-2">
                    <img src={item.icon} className="w-5 h-5" />
                    {item.label}
                  </div>
                  <span className="font-medium">{item.value}</span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <button
              onClick={() => {
                addToCart(course);
                navigate("/cart");
              }}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 mt-6"
            >
              Add to Cart
            </button>

            <button
            type="button"
              onClick={handleBuyNow}
              className="w-full bg-orange-50 text-orange-500 py-3 mt-3 border"
            >
              Buy Now
            </button>

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleWishlist}
                className="flex-1 border border-orange-500 py-2 flex justify-center gap-2"
              >
                <FiHeart
                  className={`text-lg ${isWishlisted
                      ? "text-red-500 fill-red-500"
                      : "text-gray-400"
                    }`}
                />
                Wishlist
              </button>

              <button className="flex-1 bg-orange-500 text-white py-2">
                Gift Course
              </button>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
