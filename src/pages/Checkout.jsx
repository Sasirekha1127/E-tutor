import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { calculateCartTotals } from "../utils/cartTotals";

export default function Checkout() {
  const { cartItems } = useCart();
  const navigate = useNavigate();

  // payment method state
  const [paymentMethod, setPaymentMethod] = useState(null);

  // cart empty safety
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, navigate]);

  const {
    subtotalUSD,
    discountUSD,
    taxUSD,
    totalUSD
  } = calculateCartTotals(cartItems);

  const handlePayment = () => {
    if (!paymentMethod) return;

    alert(`Payment Successful via ${paymentMethod.toUpperCase()} `);
    // later: clearCart() + navigate("/success")
  };

  return (
    <section className="bg-[#F5F7FA] py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-2xl font-semibold mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT – PAYMENT METHOD */}
          <div className="lg:col-span-2 bg-white border rounded-lg p-6">
            <h2 className="text-lg font-semibold mb-4">Payment Method</h2>

            {/* Saved Card */}
            <label className="border rounded p-4 flex items-center justify-between mb-3 cursor-pointer">
              <span>💳 Visa •••• 4855</span>
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === "card"}
                onChange={() => setPaymentMethod("card")}
              />
            </label>

            {/* Paypal */}
            <label className="border rounded p-4 flex items-center justify-between mb-3 cursor-pointer">
              <span>🅿️ PayPal</span>
              <input
                type="radio"
                name="payment"
                value="paypal"
                checked={paymentMethod === "paypal"}
                onChange={() => setPaymentMethod("paypal")}
              />
            </label>

            {/* New Card – Disabled */}
            <div className="border rounded p-4 opacity-50 pointer-events-none">
              <p className="font-medium mb-3">New Payment Card</p>

              <input
                type="text"
                placeholder="Name on card"
                className="w-full border p-2 mb-3 rounded bg-gray-100"
              />

              <input
                type="text"
                placeholder="Card Number"
                className="w-full border p-2 mb-3 rounded bg-gray-100"
              />

              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="MM / YY"
                  className="w-1/2 border p-2 rounded bg-gray-100"
                />
                <input
                  type="text"
                  placeholder="CVC"
                  className="w-1/2 border p-2 rounded bg-gray-100"
                />
              </div>
            </div>
          </div>

          {/* RIGHT – ORDER SUMMARY */}
          <div className="bg-white border rounded-lg p-6">
            <h3 className="font-semibold mb-4">
              Order Summary ({cartItems.length} courses)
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
              disabled={!paymentMethod}
              onClick={handlePayment}
              className={`w-full mt-6 py-3 rounded font-medium text-white
                ${
                  paymentMethod
                    ? "bg-orange-500 hover:bg-orange-600"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
            >
              Complete Payment
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
