import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, Heart, ShoppingCart, ChevronDown, Menu, X } from "lucide-react";
import GraduationCap from "../assets/homepage/GraduationCap.png";
import { CiSearch } from "react-icons/ci";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext"; // ✅ AuthContext

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const { isLoggedIn, logout } = useAuth(); // ✅ use AuthContext

  const handleLogout = () => {
  logout(); // from useAuth
  toast.success("Logged out successfully! ✅");
  navigate("/"); // redirect to home
};

  return (
    <header className="w-full">
      {/* Top dark bar */}
      <div className="bg-gray-900 text-gray-300 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-10">
          <nav className="hidden md:flex gap-6">
            <Link to="/" className="text-white">Home</Link>
            <Link to="/courses" className="hover:text-white">Courses</Link>
            <Link to="/about" className="hover:text-white">About</Link>
            <Link to="/contact" className="hover:text-white">Contact</Link>
            <Link to="/instructor" className="hover:text-white">Become an Instructor</Link>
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
              <img src={GraduationCap} alt="Logo" className="w-8 h-8 md:w-10 md:h-10" />
              <span>E-tutor</span>
            </div>

            {/* Desktop Menu */}
            <button className="hidden md:flex border px-4 py-2 items-center gap-2 text-sm font-light text-gray-600">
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
              <span className="absolute left-3 top-2.5 text-gray-400">
                <CiSearch size={20} />
              </span>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            {/* Icons (desktop only) */}
            <div className="hidden md:flex items-center gap-5">
              <Bell
                className="cursor-pointer"
                size={18}
                onClick={() => navigate("/notifications")}
              />
              <Heart
                className="cursor-pointer"
                size={18}
                onClick={() => navigate("/wishlist")}
              />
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

            {/* Desktop Buttons */}
            <div className="hidden md:flex gap-2">
              {isLoggedIn ? (
                <button
                  onClick={handleLogout}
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

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(prev => !prev)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
            <nav className="flex flex-col gap-2">
              <Link to="/" className="text-gray-800">Home</Link>
              <Link to="/courses" className="text-gray-800">Courses</Link>
              <Link to="/about" className="text-gray-800">About</Link>
              <Link to="/contact" className="text-gray-800">Contact</Link>
              <Link to="/instructor" className="text-gray-800">Become an Instructor</Link>
            </nav>

            <div className="flex flex-col gap-2 mt-2">
              {isLoggedIn ? (
                <button
                  onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md w-full"
                >
                  Logout
                </button>
              ) : (
                <>
                  <button
                    onClick={() => { navigate("/signup"); setMobileMenuOpen(false); }}
                    className="px-4 py-2 text-orange-500 bg-orange-50 rounded-md w-full"
                  >
                    Create Account
                  </button>
                  <button
                    onClick={() => { navigate("/signin"); setMobileMenuOpen(false); }}
                    className="px-4 py-2 bg-orange-500 text-white rounded-md w-full"
                  >
                    Sign In
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
