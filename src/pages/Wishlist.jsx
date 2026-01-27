import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Wishlist() {
  const { wishlistItems = [], removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const coursePriceUSD = 57; // Fixed price for all courses

  return (
    <section className="bg-[#F5F7FA] py-10">
      <div className="max-w-6xl mx-auto px-4">

        <h1 className="text-2xl font-semibold mb-6">
          Wishlist ({wishlistItems.length})
        </h1>

        <div className="bg-white border rounded-lg overflow-hidden">

          {/* Header - Desktop only */}
          <div className="hidden lg:grid grid-cols-12 px-6 py-4 border-b text-sm font-medium text-gray-500">
            <div className="col-span-7">COURSE</div>
            <div className="col-span-2">PRICE</div>
            <div className="col-span-3">ACTION</div>
          </div>

          {/* Wishlist Items */}
          {wishlistItems.map((course) => (
            <div
              key={course.id}
              className="flex flex-col lg:grid lg:grid-cols-12 px-4 py-4 border-b gap-4 lg:gap-0 items-start lg:items-center"
            >
              {/* Course Image + Info */}
              <div className="flex flex-col sm:flex-row lg:col-span-7 gap-4 items-start lg:items-center">
                <img
                  src={course.image}
                  className="w-full sm:w-24 h-16 sm:h-16 rounded object-cover"
                  alt={course.title}
                />
                <div>
                  <p className="font-medium text-gray-900">{course.title}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    Course by: {course.instructor || "Expert Instructor"}
                  </p>
                </div>
              </div>

              {/* Price */}
              <div className="lg:col-span-2 text-orange-500 font-semibold text-right lg:text-left">
                ${coursePriceUSD.toFixed(2)}
              </div>

              {/* Actions */}
              <div className="lg:col-span-3 flex flex-wrap gap-2 justify-start lg:justify-end">
                <button
                  className="px-4 py-2 bg-gray-100 text-sm rounded"
                  onClick={() => navigate("/checkout")}
                >
                  Buy Now
                </button>

                <button
                  onClick={() => {
                    addToCart(course);
                    removeFromWishlist(course.id);
                    navigate("/cart");
                  }}
                  className="px-4 py-2 bg-orange-500 text-white text-sm rounded"
                >
                  Add To Cart
                </button>

                <button
                  onClick={() => removeFromWishlist(course.id)}
                  className="w-9 h-9 flex items-center justify-center border rounded text-red-500"
                >
                  ❤️
                </button>
              </div>
            </div>
          ))}

          {/* Empty State */}
          {wishlistItems.length === 0 && (
            <p className="text-center py-10 text-gray-500">
              Your wishlist is empty
            </p>
          )}

        </div>
      </div>
    </section>
  );
}
