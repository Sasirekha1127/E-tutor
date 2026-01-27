import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import { calculateCartTotals } from "../utils/cartTotals";


export default function Cart() {
  const { cartItems, removeFromCart } = useCart();
  const { addToWishlist } = useWishlist();
  const navigate = useNavigate();

  const pricePerItemUSD = 57; 
  const subtotalUSD = cartItems.length * pricePerItemUSD;
  const discountUSD = subtotalUSD * 0.08; 
  const taxUSD = cartItems.length > 0 ? 17.99 : 0; 
  const totalUSD = subtotalUSD - discountUSD + taxUSD;

  const handleClick = () => {
  const user = localStorage.getItem("user"); 

  const { subtotalUSD, discountUSD, taxUSD, totalUSD } =
  calculateCartTotals(cartItems);

  if (!subtotalUSD) return;

  if (user) {
    navigate("/checkout");
  } else {
    navigate("/login");
  }
};


  return (
    <section className="bg-[#F5F7FA] py-10">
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
              <div className="hidden lg:grid grid-cols-12 px-6 py-4 border-b text-sm font-medium text-gray-500">
                <div className="col-span-7">COURSE</div>
                <div className="col-span-3">PRICE</div>
                <div className="col-span-2">ACTION</div>
              </div>

              {cartItems.map(course => (
                <div
                  key={course.id}
                  className="flex flex-col lg:grid lg:grid-cols-12 px-4 py-4 border-b lg:items-center gap-4"
                >
                  {/* COURSE IMAGE & INFO */}
                  <div className="flex flex-col lg:flex-row lg:col-span-7 gap-4 items-start lg:items-center">
                    <button
                      onClick={() => removeFromCart(course.id)}
                      className="w-6 h-6 rounded-full border flex items-center justify-center text-gray-400 bg-white hover:bg-gray-900 hover:text-white transition"
                      title="Remove"
                    >
                      ✕
                    </button>

                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full sm:w-32 h-20 sm:h-16 object-cover rounded"
                    />

                    <div>
                      <p className="font-medium text-gray-900 leading-snug">{course.title}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        Course by: {course.instructor || "Expert Instructor"}
                      </p>
                    </div>
                  </div>

                  {/* PRICE */}
                  <div className="lg:col-span-3 text-orange-500 font-semibold text-right lg:text-left">
                    ${pricePerItemUSD.toFixed(2)}
                  </div>

                  {/* ACTION */}
                  <div className="lg:col-span-2 flex justify-start lg:justify-end">
                    <button
                      onClick={() => {
                        removeFromCart(course.id);
                        addToWishlist(course);
                        navigate("/wishlist");
                      }}
                      className="text-sm hover:bg-orange-100 text-orange-600 px-2 py-1 rounded"
                    >
                      Move to Wishlist
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT – SUMMARY */}
            <div className="flex-shrink-0 w-full lg:w-96 bg-white border p-6 rounded-lg">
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

              <div className="mt-6">
                <p className="text-sm text-gray-600 mb-2">Apply coupon code</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    className="flex-1 border px-1 py-2 text-sm outline-none rounded"
                  />
                  <button className="bg-gray-900 text-white px-4 text-sm rounded">Apply</button>
                </div>
              </div>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}
