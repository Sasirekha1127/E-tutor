import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bell,
  Heart,
  ShoppingCart,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import GraduationCap from "../assets/homepage/GraduationCap.png";
import { CiSearch } from "react-icons/ci";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { toast } from "react-toastify";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const navigate = useNavigate();
  const { cartItems } = useCart();
  const { isLoggedIn, logout } = useAuth();

  // ✅ Final logout action
  const confirmLogout = () => {
    logout();
    toast.success("Logged out successfully! ✅");
    navigate("/");
    setShowLogoutConfirm(false);
  };

  return (
    <header className="w-full">
      {/* TOP BAR */}
      <div className="bg-gray-900 text-gray-300 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-10">
          <nav className="hidden md:flex gap-6">
            <Link to="/" className="text-white">Home</Link>
            <Link to="/courses" className="hover:text-white">Courses</Link>
            <Link to="/about" className="hover:text-white">About</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
            <Link to="/instructor" className="hover:text-white">
              Become an Instructor
            </Link>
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

      {/* MAIN NAVBAR */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 font-bold text-xl">
              <img
                src={GraduationCap}
                alt="Logo"
                className="w-8 h-8 md:w-10 md:h-10"
              />
              <span>E-tutor</span>
            </div>

            <button className="hidden md:flex border px-4 py-2 items-center gap-2 text-sm text-gray-600">
              Browse <ChevronDown size={14} />
            </button>

            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="What do you want learn..."
                className="w-72 pl-10 pr-4 py-2 border focus:outline-none"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">
                <CiSearch size={20} />
              </span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3">

            {/* MOBILE ICONS */}
            <div className="flex items-center gap-4 md:hidden">
              <Heart size={20} onClick={() => navigate("/wishlist")} />
              <div
                className="relative cursor-pointer"
                onClick={() => navigate("/cart")}
              >
                <ShoppingCart size={20} />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </div>
            </div>

            {/* DESKTOP ICONS */}
            <div className="hidden md:flex items-center gap-5">
              <Bell size={18} />
              <Heart size={18} onClick={() => navigate("/wishlist")} />
              <div
                className="relative cursor-pointer"
                onClick={() => navigate("/cart")}
              >
                <ShoppingCart size={18} />
                {cartItems.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {cartItems.length}
                  </span>
                )}
              </div>
            </div>

            {/* AUTH BUTTONS */}
            <div className="hidden md:flex gap-2">
              {isLoggedIn ? (
                <button
                  onClick={() => setShowLogoutConfirm(true)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 text-sm rounded-md"
                >
                  Logout
                </button>
              ) : (
                <>
                  <button
                    onClick={() => navigate("/signup")}
                    className="px-4 py-2 text-orange-500 bg-orange-50 text-sm rounded-md"
                  >
                    Create Account
                  </button>
                  <button
                    onClick={() => navigate("/signin")}
                    className="px-4 py-2 bg-orange-500 text-white text-sm rounded-md"
                  >
                    Sign In
                  </button>
                </>
              )}
            </div>

            {/* MOBILE MENU TOGGLE */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
            <nav className="flex flex-col gap-2">
              <Link to="/">Home</Link>
              <Link to="/courses">Courses</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/instructor">Become an Instructor</Link>
            </nav>

            {isLoggedIn ? (
              <button
                onClick={() => {
                  setShowLogoutConfirm(true);
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-md"
              >
                Logout
              </button>
            ) : (
              <>
                <button
                  onClick={() => navigate("/signup")}
                  className="w-full px-4 py-2 text-orange-500 bg-orange-50 rounded-md"
                >
                  Create Account
                </button>
                <button
                  onClick={() => navigate("/signin")}
                  className="w-full px-4 py-2 bg-orange-500 text-white rounded-md"
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* 🔴 LOGOUT CONFIRM POPUP */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-sm text-center">
            <h3 className="text-lg font-semibold mb-2">
              Confirm Logout
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to logout?
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 border rounded-md text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
