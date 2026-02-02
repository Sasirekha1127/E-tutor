import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { calculateCartTotals } from "../utils/cartTotals";

export default function Checkout() {
  const { cartItems, clearCart } = useCart(); 
  const navigate = useNavigate();
  const location = useLocation();
  
  // Check if a single course was passed via state (Buy Now)
  const buyNowCourse = location.state?.course;

  // If Buy Now, we treat it as a single-item "cart"
  const itemsToPay = buyNowCourse ? [buyNowCourse] : cartItems;

  // Redirect to cart if no cart and no Buy Now course
  useEffect(() => {
    if (!buyNowCourse && cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, buyNowCourse, navigate]);

  const { subtotalUSD, discountUSD, taxUSD, totalUSD } = calculateCartTotals(itemsToPay);

  const handlePayment = () => {
    // Stripe Payment Link (frontend-only)
    const stripeLink = "https://buy.stripe.com/test_7sY3cw03p9pu2yS3Eq87K00";

    // Redirect to Stripe checkout
    window.location.href = stripeLink;

    // Clear cart for normal cart flow
    if (!buyNowCourse) {
      clearCart();
    }
  };

  return (
    <section className="bg-[#F5F7FA] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12">
        <h1 className="text-2xl font-semibold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT – PAYMENT INFO */}
          <div className="lg:col-span-2 bg-white border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4">Payment</h2>
            <p>
              You will be redirected to Stripe's secure payment page to complete your purchase.
            </p>
          </div>

          {/* RIGHT – ORDER SUMMARY */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="font-semibold mb-4">
              Order Summary ({itemsToPay.length} course{itemsToPay.length > 1 ? "s" : ""})
            </h3>

            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${subtotalUSD.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Coupon Discount (8%)</span>
                <span>- ${discountUSD.toFixed(2)}</span>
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
              onClick={handlePayment}
              className="w-full mt-6 py-3 rounded font-medium text-white bg-orange-500 hover:bg-orange-600"
            >
              Complete Payment
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
