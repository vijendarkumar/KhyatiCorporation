import React, { useState } from "react";
import { FaUserCircle, FaBars } from "react-icons/fa";
<<<<<<< HEAD
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = import.meta.env.VITE_API_URL;

const AdminNavbar = ({ setSidebarOpen }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post(`${API}/logout`);

      // 🧹 clear storage
      localStorage.clear();

      // 🔄 redirect
      navigate("/admin/", { replace: true });

    } catch (error) {
      console.log(error);

      // fallback logout
      localStorage.clear();
      navigate("/admin/", { replace: true });
    }
  };

  return (
    <header className="w-full h-16 bg-white shadow flex items-center justify-between px-6 sticky top-0 z-50">
      
=======

const AdminNavbar = ({ setSidebarOpen }) => {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full h-16 bg-white shadow flex items-center justify-between px-6 sticky top-0 z-50">
      {/* Left: Sidebar toggle */}
>>>>>>> abd292a00848f3886191ab7336477fb452bb7ae1
      <div className="flex items-center gap-4">
        <button
          className="md:hidden text-gray-700 text-2xl"
          onClick={() => setSidebarOpen(prev => !prev)}
        >
          <FaBars />
        </button>
        <div className="text-xl font-bold text-blue-600">Admin Panel</div>
      </div>

<<<<<<< HEAD
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2"
        >
          <FaUserCircle className="text-3xl text-gray-700" />
          <span className="hidden md:block">Admin</span>
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-36 bg-white shadow rounded">
=======
      {/* Right: Profile */}
      <div className="relative">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center gap-2 focus:outline-none"
        >
          <FaUserCircle className="text-3xl text-gray-700" />
          <span className="hidden md:block font-medium">Admin</span>
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-36 bg-white shadow-lg rounded-md overflow-hidden">
>>>>>>> abd292a00848f3886191ab7336477fb452bb7ae1
            <button
              className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600"
              onClick={() => {
                setOpen(false);
<<<<<<< HEAD
                handleLogout();
=======
                alert("Logout clicked");
>>>>>>> abd292a00848f3886191ab7336477fb452bb7ae1
              }}
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};

<<<<<<< HEAD
export default AdminNavbar;
=======
export default AdminNavbar;
>>>>>>> abd292a00848f3886191ab7336477fb452bb7ae1
