import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // ✅ IMPORTANT

export default function Cart() {
  const { cartItems, removeFromCart } = useCart();
  const { addToWishlist } = useWishlist();
  const { isLoggedIn } = useAuth(); // ✅ LOGIN STATUS
  const navigate = useNavigate();

  const pricePerItemUSD = 57;

  const subtotalUSD = cartItems.length * pricePerItemUSD;
  const discountUSD = subtotalUSD * 0.08;
  const taxUSD = cartItems.length > 0 ? 17.99 : 0;
  const totalUSD = subtotalUSD - discountUSD + taxUSD;

  // ✅ FINAL & CORRECT LOGIC
  const handleClick = () => {
    if (!subtotalUSD) return;

    if (isLoggedIn) {
      navigate("/checkout"); // ✅ logged in
    } else {
      navigate("/signup"); // ❌ not logged in → create account
    }
  };

  return (
    <section className="bg-[#F5F7FA] py-8 min-h-screen">
      <div className="max-w-5xl mx-auto px-4">

        <h1 className="text-2xl font-semibold mb-6">
          Shopping Cart ({cartItems.length})
        </h1>

        {cartItems.length === 0 ? (
          <p className="text-gray-500 text-center py-20 text-lg">
            Your cart is empty
          </p>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">

            {/* LEFT – CART LIST */}
            <div className="flex-1 bg-white border rounded-lg overflow-hidden">

              {/* Desktop Header */}
              <div className="hidden lg:grid grid-cols-12 px-6 py-4 border-b text-sm font-medium text-gray-500">
                <div className="col-span-7">COURSE</div>
                <div className="col-span-3">PRICE</div>
                <div className="col-span-2">ACTION</div>
              </div>

              {cartItems.map(course => (
                <div key={course.id} className="border-b p-4">

                  {/* MOBILE VIEW */}
                  <div className="lg:hidden flex flex-col gap-3">
                    <button
                      onClick={() => removeFromCart(course.id)}
                      className="self-end w-7 h-7 rounded-full border flex items-center justify-center text-gray-400 hover:bg-gray-900 hover:text-white"
                    >
                      ✕
                    </button>

                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-40 rounded object-cover"
                    />

                    <div>
                      <p className="font-medium text-gray-900">
                        {course.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Course by: {course.instructor || "Expert Instructor"}
                      </p>
                      <p className="text-orange-500 font-semibold mt-2">
                        ${pricePerItemUSD.toFixed(2)}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        removeFromCart(course.id);
                        addToWishlist(course);
                        navigate("/wishlist");
                      }}
                      className="text-sm text-orange-600 border rounded py-2 hover:bg-orange-50"
                    >
                      Move to Wishlist
                    </button>
                  </div>

                  {/* DESKTOP VIEW */}
                  <div className="hidden lg:grid lg:grid-cols-12 gap-4 items-center">

                    <div className="lg:col-span-7 flex gap-4 items-center">
                      <button
                        onClick={() => removeFromCart(course.id)}
                        className="w-6 h-6 rounded-full border flex items-center justify-center text-gray-400 hover:bg-gray-900 hover:text-white"
                      >
                        ✕
                      </button>

                      <img
                        src={course.image}
                        alt={course.title}
                        className="w-24 h-16 object-cover rounded"
                      />

                      <div>
                        <p className="font-medium text-gray-900">
                          {course.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          Course by: {course.instructor || "Expert Instructor"}
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-3 font-semibold text-orange-500">
                      ${pricePerItemUSD.toFixed(2)}
                    </div>

                    <div className="lg:col-span-2 text-right">
                      <button
                        onClick={() => {
                          removeFromCart(course.id);
                          addToWishlist(course);
                          navigate("/wishlist");
                        }}
                        className="text-sm text-orange-600 hover:bg-orange-100 px-2 py-1 rounded"
                      >
                        Move to Wishlist
                      </button>
                    </div>
                  </div>

                </div>
              ))}
            </div>

            {/* RIGHT – SUMMARY */}
            <div className="w-full lg:w-96 bg-white border p-6 rounded-lg h-fit">
              <h3 className="font-semibold text-lg mb-4">Cart Totals</h3>

              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${subtotalUSD.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Coupon Discount (8%)</span>
                  <span>${discountUSD.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Taxes</span>
                  <span>${taxUSD.toFixed(2)}</span>
                </div>

                <hr />

                <div className="flex justify-between text-lg font-semibold text-gray-900">
                  <span>Total</span>
                  <span>${totalUSD.toFixed(2)}</span>
                </div>
              </div>

              <button
                onClick={handleClick}
                className={`w-full py-3 mt-6 font-medium text-white rounded ${
                  subtotalUSD === 0
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-orange-500 hover:bg-orange-600"
                }`}
                disabled={subtotalUSD === 0}
              >
                Proceed To Checkout →
              </button>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}
