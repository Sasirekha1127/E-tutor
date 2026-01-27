import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import signupImg from "../assets/loginpage/accountimg.png";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";


const SignUp = () => {
    const navigate = useNavigate(); // For redirecting
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        terms: false,
    });
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [showPopup, setShowPopup] = useState(false); // Popup state

    const passwordRegex =
        /^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/;

    useEffect(() => {
        const savedData = localStorage.getItem("signupForm");
        if (savedData) setFormData(JSON.parse(savedData));
    }, []);

    useEffect(() => {
        localStorage.setItem("signupForm", JSON.stringify(formData));
    }, [formData]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if ((name === "firstName" || name === "lastName") && !/^[A-Za-z\s]*$/.test(value)) return;

        const newFormData = { ...formData, [name]: type === "checkbox" ? checked : value };
        setFormData(newFormData);

        let newErrors = { ...errors };

        if ((name === "firstName" || name === "lastName") && !value) {
            newErrors[name] = `${name === "firstName" ? "First" : "Last"} name required`;
        } else {
            newErrors[name] = "";
        }

        if (name === "password") {
            newErrors.password = !passwordRegex.test(value)
                ? "Must contain 1 number & 1 special character"
                : "";
            if (newFormData.confirmPassword && value !== newFormData.confirmPassword) {
                newErrors.confirmPassword = "Passwords do not match";
            } else newErrors.confirmPassword = "";
        }

        if (name === "confirmPassword") {
            newErrors.confirmPassword =
                value !== newFormData.password ? "Passwords do not match" : "";
        }

        if (name === "email") {
            newErrors.email =
                !value || !/\S+@\S+\.\S+/.test(value) ? "Invalid email address" : "";
        }

        if (name === "terms") {
            newErrors.terms = !checked ? "Accept terms & conditions" : "";
        }

        setErrors(newErrors);
    };


    const validate = () => {
        let newErrors = {};

        if (!formData.firstName) newErrors.firstName = "First name required";
        if (!formData.lastName) newErrors.lastName = "Last name required";
        if (!formData.username) newErrors.username = "Username required";
        if (!formData.email) newErrors.email = "Email required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Invalid email";

        if (!formData.password) newErrors.password = "Password required";
        else if (!passwordRegex.test(formData.password))
            newErrors.password = "Password must contain 1 number & 1 special character";

        if (formData.confirmPassword !== formData.password)
            newErrors.confirmPassword = "Passwords do not match";

        if (!formData.terms) newErrors.terms = "Accept terms & conditions";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (validate()) {
            setShowPopup(true);

            login(); // ✅ auth state true

            // optional: signup data clear
            localStorage.removeItem("signupForm");

            setTimeout(() => {
                setShowPopup(false);
                navigate("/signin"); // ✅ Sign In page
            }, 2000);

        }
    };



    const errorClass = (field) => (errors[field] ? "border-red-500" : "border-gray-200");

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-white relative">
            {/* LEFT IMAGE */}
            <div className="flex w-full lg:w-1/2 bg-[#EEF0FF] items-center justify-center p-6">
                <img
                    src={signupImg}
                    alt="Sign up"
                    className="w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-md mx-auto"
                />
            </div>

            {/* RIGHT FORM */}
            <div className="w-full lg:w-1/2 flex justify-center items-center p-6 lg:p-20">
                <form className="w-full max-w-md lg:max-w-lg" onSubmit={handleSubmit}>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-10 text-center">
                        Create your account
                    </h1>

                    {/* Full Name */}
                    <label className="text-sm font-medium mb-2 block">Full Name</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-1">
                        <input
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className={`border px-4 py-3 rounded-md text-sm focus:ring-2 focus:ring-orange-400 outline-none ${errorClass(
                                "firstName"
                            )}`}
                            placeholder="First name"
                        />
                        <input
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className={`border px-4 py-3 rounded-md text-sm focus:ring-2 focus:ring-orange-400 outline-none ${errorClass(
                                "lastName"
                            )}`}
                            placeholder="Last name"
                        />
                    </div>
                    <p className="text-red-500 text-xs mb-4">{errors.firstName || errors.lastName}</p>

                    {/* Username */}
                    <label className="text-sm font-medium mb-2 block">Username</label>
                    <input
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        className={`border w-full px-4 py-3 rounded-md text-sm focus:ring-2 focus:ring-orange-400 outline-none mb-4 ${errorClass(
                            "username"
                        )}`}
                        placeholder="Username"
                    />
                    <p className="text-red-500 text-xs mb-4">{errors.username}</p>

                    {/* Email */}
                    <label className="text-sm font-medium mb-2 block">Email</label>
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`border w-full px-4 py-3 rounded-md text-sm focus:ring-2 focus:ring-orange-400 outline-none mb-4 ${errorClass(
                            "email"
                        )}`}
                        placeholder="Email address"
                    />
                    <p className="text-red-500 text-xs mb-4">{errors.email}</p>

                    {/* Passwords */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div className="relative">
                            <label className="text-sm font-medium mb-2 block">Password</label>
                            <input
                                name="password"
                                type={showPassword ? "text" : "password"}
                                value={formData.password}
                                onChange={handleChange}
                                className={`border px-4 py-3 rounded-md text-sm pr-10 focus:ring-2 focus:ring-orange-400 outline-none w-full ${errorClass(
                                    "password"
                                )}`}
                                placeholder="Create password"
                            />
                            <span
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
                            >
                                {showPassword ? <FiEyeOff /> : <FiEye />}
                            </span>
                            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
                        </div>

                        <div className="relative">
                            <label className="text-sm font-medium mb-2 block">Confirm Password</label>
                            <input
                                name="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className={`border px-4 py-3 rounded-md text-sm pr-10 focus:ring-2 focus:ring-orange-400 outline-none w-full ${errorClass(
                                    "confirmPassword"
                                )}`}
                                placeholder="Confirm password"
                            />
                            <span
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
                            >
                                {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                            </span>
                            <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
                        </div>
                    </div>

                    {/* Terms */}
                    <label className="flex items-center gap-2 text-sm mb-6">
                        <input
                            type="checkbox"
                            name="terms"
                            checked={formData.terms}
                            onChange={handleChange}
                        />
                        <span>
                            I agree with{" "}
                            <span className="text-blue-600">Terms & Conditions</span>
                        </span>
                    </label>
                    <p className="text-red-500 text-xs mb-6">{errors.terms}</p>

                    <button
                        type="submit"
                        className="w-full bg-orange-500 text-white py-3 rounded-md text-sm font-semibold hover:bg-orange-600 transition"
                    >
                        Create Account →
                    </button>
                </form>
            </div>

            {/* Popup */}
            {showPopup && (
                <div className="absolute top-10 left-1/2 -translate-x-1/2 bg-green-500 text-white px-6 py-3 rounded-md shadow-lg animate-fadeIn">
                    Account created successfully ✅
                </div>
            )}
        </div>
    );
};

export default SignUp;
