import { useParams } from "react-router-dom";
import { useState } from "react";
import { courses } from "../data/coursedata";
import Clock from "../assets/Coursedetails/Clock.png"
import Notepad from "../assets/Coursedetails/Notepad.png"
import Notebook from "../assets/Coursedetails/Notebook.png"
import Users from "../assets/Coursedetails/Users.png"
import bar from "../assets/Coursedetails/bar.png"
import clockimg from "../assets/Coursedetails/clockimg.png"
import dollarimg from "../assets/Coursedetails/dollarimg.png"
import Monitor from "../assets/Coursedetails/Monitor.png"
import Stack from "../assets/Coursedetails/Stack.png"
import Notepadimg from "../assets/Coursedetails/Notepadimg.png"
import Notebookimg from "../assets/Coursedetails/Notebookimg.png"
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";





export default function CourseDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Overview");
  const { addToWishlist } = useWishlist();

  const course = courses.find((c) => String(c.id) === String(id));

  if (!course) {
    return (
      <div className="h-[60vh] flex items-center justify-center text-gray-500">
        Course not found
      </div>
    );
  }

  const overviewByCategory = {
    "Web Development":
      "This Web Development course helps you build modern, responsive websites using HTML, CSS, JavaScript, and popular frameworks. You’ll work on real-world projects that prepare you for frontend and full-stack roles.",
    "UI/UX Design":
      "This UI/UX Design course focuses on creating user-friendly digital experiences. You’ll learn wireframing, prototyping, design systems, and usability testing using industry tools.",
    "Data Science":
      "This Data Science course teaches you how to analyze data, build predictive models, and extract insights using Python, statistics, and machine learning concepts.",
    Default:
      "This course helps you gain practical, job-ready skills with hands-on projects and expert guidance to prepare you for real-world challenges.",
  };

  const overviewText = overviewByCategory[course.category] || overviewByCategory.Default;

  const reviews = [
    { name: "Arun Kumar", rating: 5, comment: "Excellent course! Very clear explanations." },
    { name: "Priya S", rating: 4, comment: "Beginner-friendly and well structured." },
    { name: "Rahul M", rating: 5, comment: "Highly recommended with real projects." },
  ];

  return (
    <section className="bg-[#F5F7FA] py-10">
      <div className="max-w-5xl mx-auto px-4 flex flex-col lg:flex-row gap-8">

        {/* LEFT CONTENT */}
        <div className="flex-1">
          <h1 className="text-2xl md:text-3xl font-semibold mb-2">{course.title}</h1>
          <p className="text-gray-600 mb-4">{course.category}</p>
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-60 md:h-96 object-cover "
          />

          {/* TABS */}
          <div className="flex gap-4 md:gap-8 mt-6 border-b overflow-x-auto">
            {["Overview", "Curriculum", "Instructor", "Review"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 font-medium whitespace-nowrap ${
                  activeTab === tab
                    ? "border-b-2 border-orange-500 text-gray-900"
                    : "text-gray-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* TAB CONTENT */}
          <div className="mt-6">
            {activeTab === "Overview" && <p className="text-gray-700 leading-relaxed">{overviewText}</p>}

            {activeTab === "Curriculum" && (
              <ul className="list-disc pl-6 space-y-2 text-gray-700">
                <li>Introduction & Basics</li>
                <li>Core Concepts Explained</li>
                <li>Hands-on Projects</li>
                <li>Final Assessment</li>
              </ul>
            )}

            {activeTab === "Instructor" && (
              <p className="text-gray-700">Learn from industry experts with years of real-world experience.</p>
            )}

            {activeTab === "Review" && (
              <div className="space-y-4">
                {reviews.map((r, i) => (
                  <div key={i} className="bg-white p-4 border ">
                    <div className="flex justify-between mb-1">
                      <h4 className="font-medium">{r.name}</h4>
                      <span className="text-orange-500">{"⭐".repeat(r.rating)}</span>
                    </div>
                    <p className="text-sm text-gray-600">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="flex-shrink-0 w-full lg:w-96">
          <div className="bg-white shadow p-6 lg:sticky lg:top-24">

            {/* PRICE */}
            <div className="flex items-center gap-3 flex-wrap">
              <span className="text-2xl font-semibold text-gray-900">₹{course.price}</span>
              <span className="line-through text-gray-400">₹{course.oldPrice || 4999}</span>
              <span className="text-xs bg-orange-100 text-orange-600 px-2 py-1">56% OFF</span>
            </div>
            <p className="text-xs text-red-500 mt-2">⏰ 2 days left at this price!</p>

            {/* COURSE META */}
            <div className="mt-6 space-y-4 text-sm text-gray-600 border-b pb-5">
              {[
                { icon: Clock, label: "Course Duration", value: "6 Months" },
                { icon: bar, label: "Course Level", value: "Beginner" },
                { icon: Users, label: "Students Enrolled", value: "69,419" },
                { icon: Notepad, label: "Language", value: "English" },
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <img src={item.icon} alt={item.label} className="w-5 h-5" />
                    <span>{item.label}</span>
                  </div>
                  <span className="font-medium text-gray-800">{item.value}</span>
                </div>
              ))}
            </div>

            {/* BUTTONS */}
            <button
              onClick={() => {
                addToCart(course);
                navigate("/cart");
              }}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 mt-6 font-medium "
            >
              Add to Cart
            </button>

            <button className="w-full bg-orange-50 text-orange-500 py-3 mt-3 font-medium border border-orange-200 ">
              Buy Now
            </button>

            <div className="flex gap-3 mt-4 flex-wrap">
              <button
                onClick={() => addToWishlist(course)}
                className="flex-1 bg-orange-500 hover:bg-orange-600 text-white text-sm py-2 font-medium "
              >
                🤍 Add to Wishlist
              </button>
              <button className="flex-1 bg-orange-500 hover:bg-orange-600 text-white text-sm py-2 font-medium ">
                🎁 Gift Course
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-3">30-days money-back guarantee</p>

            {/* COURSE INCLUDES */}
            <div className="mt-6">
              <h4 className="font-medium text-gray-900 mb-4">This course includes:</h4>
              <ul className="space-y-3 text-sm text-gray-600">
                {[
                  { icon: clockimg, text: "Lifetime access" },
                  { icon: dollarimg, text: "30-days money-back guarantee" },
                  { icon: Notebookimg, text: "Free exercises & downloadable files" },
                  { icon: Monitor, text: "Certificate of completion" },
                  { icon: Notepadimg, text: "Access on mobile & TV" },
                  { icon: Stack, text: "100% online course" },
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <img src={item.icon} alt={item.text} className="w-4 h-4" />
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
