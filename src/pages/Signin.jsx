import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import signinImg from "../assets/loginpage/signin.png";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const SignIn = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [successPopup, setSuccessPopup] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();



    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({});

    // handle input change (error clear pannum)
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value,
        });

        // correct-aa type pannina error remove
        setErrors({
            ...errors,
            [name]: "",
        });
    };

    // validation logic
    const validate = () => {
        let newErrors = {};

        // Email validation
        if (!formData.email) {
            newErrors.email = "Email is required";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {
            newErrors.email = "Enter a valid email";
        }

        // Password validation
        if (!formData.password) {
            newErrors.password = "Password is required";
        } else if (formData.password.length < 6) {
            newErrors.password = "Password must be at least 6 characters";
        } else if (!/[!@#$%^&*(),.?":{}|<>]/.test(formData.password)) {
            newErrors.password =
                "Password must contain at least one special character";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // submit
    const handleSubmit = (e) => {
        e.preventDefault();

        if (validate()) {
            login(); // ✅ auth state true
            setSuccessPopup(true);
            setErrors({});
            console.log("Login Success", formData);
        }

    };


    return (

        <div className="min-h-screen flex bg-white">
            {/* LEFT IMAGE */}
            <div className="hidden lg:flex w-1/2 bg-[#EEF0FF] items-center justify-center">
                <img src={signinImg} alt="Sign in" className="max-w-md" />
            </div>

            {/* RIGHT FORM */}
            <div className="w-full lg:w-1/2 flex items-center justify-center">
                <form onSubmit={handleSubmit} className="w-full max-w-md px-6">

                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
                        Sign in to your account
                    </h2>

                    {/* Email */}
                    <div className="mb-4">
                        <label className="block text-sm text-gray-600 mb-1">
                            Email
                        </label>
                        <input
                            type="text"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Username or email address..."
                            className={`w-full border rounded-md px-4 py-2 focus:outline-none focus:ring-2${errors.email
                                ? "border-red-500 focus:ring-red-400"
                                : "border-gray-300 focus:ring-orange-400"
                                }`}
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className="mb-4">
                        <label className="block text-sm text-gray-600 mb-1">
                            Password
                        </label>

                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Password"
                                className={`w-full border rounded-md px-4 py-2 pr-10 focus:outline-none focus:ring-2${errors.password
                                    ? "border-red-500 focus:ring-red-400"
                                    : "border-gray-300 focus:ring-orange-400"
                                    }`}
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-2.5 text-gray-500"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <FiEyeOff /> : <FiEye />}
                            </button>
                        </div>

                        {errors.password && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    {/* Remember me */}
                    <div className="flex items-center mb-6">
                        <input type="checkbox" className="mr-2" />
                        <span className="text-sm text-gray-600">
                            Remember me
                        </span>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 rounded-md font-medium transition"
                    >
                        Sign in →
                    </button>
                    {successPopup && (
                        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                            <div className="bg-white p-6 rounded-lg shadow-lg text-center w-[90%] max-w-sm">

                                <h3 className="text-xl font-semibold text-green-600 mb-2">
                                    Login Successful
                                </h3>

                                <p className="text-gray-600 mb-6">
                                    Welcome back!
                                </p>

                                <button
                                    onClick={() => {
                                        setSuccessPopup(false);
                                        setFormData({
                                            email: "",
                                            password: "",
                                        });
                                        navigate("/checkout"); // ✅ DIRECT CHECKOUT
                                    }}
                                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-md"
                                >
                                    OK
                                </button>


                            </div>
                        </div>
                    )}



                </form>
            </div>
        </div>
    );
};

export default SignIn;
