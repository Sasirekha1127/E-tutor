import { useWishlist } from "../context/WishlistContext";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Wishlist() {
  const { wishlistItems = [], removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const coursePriceUSD = 57;

  return (
    <section className="bg-[#F5F7FA] py-8 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">

        <h1 className="text-2xl font-semibold mb-6">
          Wishlist ({wishlistItems.length})
        </h1>

        <div className="bg-white border rounded-lg overflow-hidden">

          {/* Desktop Header */}
          <div className="hidden lg:grid grid-cols-12 px-6 py-4 border-b text-sm font-medium text-gray-500">
            <div className="col-span-7">COURSE</div>
            <div className="col-span-2">PRICE</div>
            <div className="col-span-3 text-right">ACTION</div>
          </div>

          {wishlistItems.map((course) => (
            <div
              key={course.id}
              className="border-b p-4 lg:grid lg:grid-cols-12 lg:items-center"
            >
              {/* ================= MOBILE VIEW ================= */}
              <div className="lg:hidden flex flex-col gap-3">
                {/* Image */}
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-40 rounded object-cover"
                />

                {/* Content */}
                <div className="flex flex-col gap-1">
                  <p className="font-medium text-gray-900">
                    {course.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    Course by: {course.instructor || "Expert Instructor"}
                  </p>
                  <p className="text-orange-500 font-semibold text-sm">
                    ${coursePriceUSD.toFixed(2)}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex gap-2 mt-2">
                  {/* <button
                    onClick={() => navigate("/checkout")}
                    className="flex-1 py-2 bg-gray-100 text-sm rounded"
                  >
                    Buy Now
                  </button> */}

                  <button
                    onClick={() => {
                      addToCart(course);
                      removeFromWishlist(course.id);
                      navigate("/cart");
                    }}
                    className="flex-1 py-2 bg-orange-500 text-white text-sm rounded"
                  >
                    Add To Cart
                  </button>

                  <button
                    onClick={() => removeFromWishlist(course.id)}
                    className="w-10 h-10 border rounded flex items-center justify-center text-red-500"
                  >
                    ❤️
                  </button>
                </div>
              </div>

              {/* ================= DESKTOP VIEW ================= */}
              <div className="hidden lg:flex lg:col-span-7 gap-4 items-center">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-24 h-16 rounded object-cover"
                />
                <div>
                  <p className="font-medium text-gray-900">
                    {course.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    Course by: {course.instructor || "Expert Instructor"}
                  </p>
                </div>
              </div>

              <div className="hidden lg:flex lg:col-span-2 font-semibold text-orange-500">
                ${coursePriceUSD.toFixed(2)}
              </div>

              <div className="hidden lg:flex lg:col-span-3 gap-2 justify-end">
                {/* <button
                  onClick={() => navigate("/checkout")}
                  className="px-4 py-2 bg-gray-100 text-sm rounded"
                >
                  Buy Now
                </button> */}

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
                  className="w-9 h-9 border rounded text-red-500"
                >
                  ❤️
                </button>
              </div>
            </div>
          ))}

          {wishlistItems.length === 0 && (
            <div className="py-16 text-center text-gray-500">
              Your wishlist is empty 💔
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
