import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar.jsx";
import HomePage from "./component/Homepage.jsx";
import BrowseAll from "./pages/BrowseAll.jsx";
import CourseListPage from "./pages/CourseListPage.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import SignupPage from "./pages/Signup.jsx";
import SigninPage from "./pages/Signin.jsx";
import Cart from "./pages/Cart.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Checkout from "./pages/Checkout.jsx";
import PaymentSuccess from "./pages/PaymentSuccess.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<BrowseAll />} />
        <Route path="/course-list" element={<CourseListPage />} />
        <Route path="/browse-all" element={<BrowseAll />} />
        <Route path="/course/:id" element={<CourseDetails />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/signin" element={<SigninPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist/>}/>
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<PaymentSuccess/>} />

      </Routes>
    </>
  );
}
