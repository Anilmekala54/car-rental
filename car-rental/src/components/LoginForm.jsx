import React, { useState } from "react";

const LoginForm = () => {
  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(mode, formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white px-4">
      
      {/* Card */}
      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">

        {/* Title */}
        <h1 className="text-3xl font-semibold text-center">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h1>
        <p className="text-center text-gray-400 text-sm mt-2">
          {mode === "login"
            ? "Sign in to continue"
            : "Sign up to get started"}
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">

          {/* Name */}
          {mode === "register" && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full h-11 px-4 rounded-full bg-black border border-white/20 placeholder-gray-400 focus:outline-none focus:border-white transition"
              required
            />
          )}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full h-11 px-4 rounded-full bg-black border border-white/20 placeholder-gray-400 focus:outline-none focus:border-white transition"
            required
          />

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full h-11 px-4 rounded-full bg-black border border-white/20 placeholder-gray-400 focus:outline-none focus:border-white transition"
            required
          />

          {/* Forgot password */}
          {mode === "login" && (
            <div className="text-right text-sm text-gray-400 hover:text-white cursor-pointer transition">
              Forgot password?
            </div>
          )}

          {/* Button */}
          <button
            type="submit"
            className="w-full h-11 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition"
          >
            {mode === "login" ? "Login" : "Create Account"}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center text-sm text-gray-400 mt-6">
          {mode === "login"
            ? "Don’t have an account?"
            : "Already have an account?"}
          <button
            onClick={() =>
              setMode(mode === "login" ? "register" : "login")
            }
            className="ml-2 text-white underline underline-offset-4 hover:text-gray-300 transition"
          >
            {mode === "login" ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
