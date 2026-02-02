import { useNavigate } from "react-router-dom";

export default function PaymentSuccess() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-green-100 p-6">
      <div className="bg-white rounded-lg shadow-lg p-8 text-center max-w-md">
        <h1 className="text-3xl font-bold mb-4 text-green-700">✅ Payment Successful</h1>
        <p className="text-gray-700 mb-6">
          Thank you for your purchase! Your order has been completed successfully.
        </p>
        <button
          onClick={() => navigate("/")}
          className="bg-green-600 text-white px-6 py-3 rounded font-medium hover:bg-green-700"
        >
          Go to Home
        </button>
      </div>
    </section>
  );
}
