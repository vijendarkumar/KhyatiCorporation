import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const API_URL = import.meta.env.VITE_API_URL;

const handleLogin = async (e) => {
  e.preventDefault();

  try {

    const res = await axios.post(
      `${API_URL}/login`,
      { email, password }
    );

    if (res.data.success) {

      setError("");

      alert("Login Successful");

      navigate("/admin/dashboard", { replace: true });

    } else {

      setError(res.data.message);

    }

  } catch (err) {

    setError("Email Password Not Match");

  }
};

  return (
    <div className="relative h-screen w-full">

      {/* Background */}
      <img
        src="https://images.unsplash.com/photo-1593642634367-d91a135587b5"
        alt="background"
        className="absolute inset-0 w-full h-full object-cover blur-sm"
      />

      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 flex items-center justify-center h-full">

        <div className="bg-white/90 rounded-xl shadow-xl p-10 w-full max-w-md">

          <h2 className="text-3xl font-bold text-center mb-6">
            Admin Login
          </h2>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">

            {/* Email */}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              className="px-4 py-3 rounded-lg border"
            />

            {/* Password */}
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e)=>setPassword(e.target.value)}
              className="px-4 py-3 rounded-lg border"
            />

            {/* Error Message */}
            {error && (
              <p className="text-red-500 text-sm">
                {error}
              </p>
            )}

            {/* Login Button */}
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg"
            >
              🔐 Login
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Login;