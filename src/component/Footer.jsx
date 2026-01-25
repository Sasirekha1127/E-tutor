import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaYoutube,
} from "react-icons/fa";

import GraduationCap from "../assets/homepage/GraduationCap.png"; 
import AppIcon from "../assets/footer/app.png";
import PlayIcon from "../assets/footer/play.png";


export default function BottomSection() {
  return (
    <section className="bg-gray-900 text-white">
      {/* ================= Start Learning Section ================= */}
      <div className="max-w-[1070px] mx-auto px-6 py-20 flex flex-col lg:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <div className="flex-1 text-center lg:text-left">
          <h2 className="text-3xl font-semibold mb-6">
            Start learning with 67.1k <br className="hidden sm:block" />
            students around the world.
          </h2>

          <div className="flex gap-4 justify-center lg:justify-start text-[14px]">
            <button className="bg-gray-800 hover:bg-orange-500 transition text-white px-6 py-3">
              Join The Family
            </button>
            <button className="bg-gray-800 hover:bg-orange-500 transition text-white px-6 py-3">
              Browse All Courses
            </button>
          </div>
        </div>

        {/* Right Stats */}
        <div className="flex-1 flex justify-center lg:justify-around gap-10 mt-10 lg:mt-0">
          <div className="text-center">
            <h3 className="text-2xl font-bold">6.3k</h3>
            <p className="text-gray-400 mt-2 text-[13px]">Online courses</p>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold">26k</h3>
            <p className="text-gray-400 mt-2 text-[13px]">
              Certified Instructor
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-2xl font-bold">99.9%</h3>
            <p className="text-gray-400 mt-2 text-[13px]">Success Rate</p>
          </div>
        </div>
      </div>

      {/* ================= Footer Section ================= */}
      <footer className="bg-[#111827] text-gray-300 py-16">
        {/* Footer Grid */}
        <div
          className="
            max-w-[1070px] mx-auto px-6
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-5
            gap-12
            text-center
            lg:text-left
            justify-items-center
          "
        >
          {/* Logo & Description with Left Image */}
          <div className="flex flex-col lg:items-start items-center gap-4 max-w-xs">
            <div className="flex items-center gap-3">
              <img
                src={GraduationCap}
                alt="E-tutor Logo"
                className="h-10 w-10 object-contain"
              />
              <h1 className="text-2xl font-bold text-white">E-tutor</h1>
            </div>

            <p className="text-gray-400 text-sm">
              Aliquam rhoncus ligula est, non pulvinar elit convallis nec.
              Donec mattis odio at.
            </p>

            <div className="flex gap-2">
              <a className="p-2 bg-gray-700 rounded hover:bg-orange-500 transition">
                <FaFacebookF />
              </a>
              <a className="p-2 bg-gray-700 rounded hover:bg-orange-500 transition">
                <FaInstagram />
              </a>
              <a className="p-2 bg-gray-700 rounded hover:bg-orange-500 transition">
                <FaLinkedinIn />
              </a>
              <a className="p-2 bg-gray-700 rounded hover:bg-orange-500 transition">
                <FaTwitter />
              </a>
              <a className="p-2 bg-gray-700 rounded hover:bg-orange-500 transition">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* Top Category */}
          <div>
            <h3 className="text-white font-semibold mb-4">TOP 4 CATEGORY</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a className="hover:text-white">Development</a></li>
              <li><a className="hover:text-white">Finance & Accounting</a></li>
              <li><a className="hover:text-white">Design</a></li>
              <li><a className="hover:text-white">Business</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">QUICK LINKS</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a className="hover:text-white">About</a></li>
              <li>
                <a className="hover:text-white underline inline-flex items-center gap-1">
                  Become Instructor →
                </a>
              </li>
              <li><a className="hover:text-white">Contact</a></li>
              <li><a className="hover:text-white">Career</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">SUPPORT</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a className="hover:text-white">Help Center</a></li>
              <li><a className="hover:text-white">FAQs</a></li>
              <li><a className="hover:text-white">Terms & Condition</a></li>
              <li><a className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Download App */}
          <div className="space-y-3 flex flex-col items-center lg:items-start">
            <h3 className="text-white font-bold mb-4 text-[14px]">
              DOWNLOAD OUR APP
            </h3>
            <a>
              <img src={AppIcon} alt="App Store" className="h-12" />
            </a>
            <a>
              <img src={PlayIcon} alt="Play Store" className="h-12" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="
            mt-12 border-t border-gray-700 pt-6
            text-gray-500 text-sm
            flex flex-col gap-4
            md:flex-row md:justify-between
            items-center
            text-center
            max-w-[1090px] mx-auto px-6
          "
        >
          <p>
            © 2021 - Eduflex. Designed by Templatecookie. All rights reserved.
          </p>

          <select className="bg-gray-800 text-gray-300 p-2 rounded">
            <option>English</option>
            <option>Spanish</option>
          </select>
        </div>
      </footer>
    </section>
  );
}
