import { useState } from "react";
import { Bell, Heart, ShoppingCart, ChevronDown, Menu, X } from "lucide-react";
import Graduation from "../assets/homepage/Graduationcap.png";
import { CiSearch } from "react-icons/ci";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full">
      {/* Top dark bar */}
      <div className="bg-gray-900 text-gray-300 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-10">
          <nav className="hidden md:flex gap-6">
            <a href="#" className="text-white">Home</a>
            <a href="#" className="hover:text-white">Courses</a>
            <a href="#" className="hover:text-white">About</a>
            <a href="#" className="hover:text-white">Contact</a>
            <a href="#" className="hover:text-white">Become an Instructor</a>
          </nav>

          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1 cursor-pointer">
              USD <ChevronDown size={14} />
            </span>
            <span className="flex items-center gap-1 cursor-pointer">
              English <ChevronDown size={14} />
            </span>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

          {/* Left */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 font-bold text-xl">
              <img src={Graduation} alt="Logo" className="w-8 h-8 md:w-10 md:h-10" />
              <span>E-tutor</span>
            </div>

            {/* Desktop Menu */}
            <button className="hidden md:flex border px-4 py-2 items-center gap-10 text-sm font-light text-gray-600">
              Browse
              <ChevronDown size={14} />
            </button>


            {/* Search */}
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="What do you want learn..."
                className="w-48 md:w-72 pl-10 pr-4 py-2 border focus:outline-none"
              />

              <span className="absolute left-3 top-2.5 text-gray-400"><CiSearch size={20} /></span>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* Icons (hide on mobile) */}
            <div className="hidden md:flex items-center gap-5">
              <Bell className="cursor-pointer" size={18}/>
              <Heart className="cursor-pointer" size={18}/>
              <ShoppingCart className="cursor-pointer" size={18} />
            </div>

            {/* Buttons */}
            <div className="hidden md:flex gap-2">
              <button className="px-4 py-2 text-orange-500 bg-orange-50 text-sm">
                Create Account
              </button>
              <button className="px-4 py-2 bg-orange-500 text-white text-sm">
                Sign In
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
            <nav className="flex flex-col gap-2">
              <a href="#" className="text-gray-800">Home</a>
              <a href="#" className="text-gray-800">Courses</a>
              <a href="#" className="text-gray-800">About</a>
              <a href="#" className="text-gray-800">Contact</a>
              <a href="#" className="text-gray-800">Become an Instructor</a>
            </nav>
            <div className="flex flex-col gap-2 mt-2">
              <button className="px-4 py-2 text-orange-500 bg-orange-50 rounded-md w-full">
                Create Account
              </button>
              <button className="px-4 py-2 bg-orange-500 text-white rounded-md w-full">
                Sign In
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
