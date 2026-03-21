import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

// react-icons
import { FaBars, FaTimes ,FaPhone  } from "react-icons/fa";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

      const API = import.meta.env.VITE_API_URL;
      const IMAGE_URL = import.meta.env.VITE_API_ORIGIN;

      const [settings, setSettings] = useState(null);

      useEffect(() => {
        fetch(`${API}/setting`)
          .then((res) => res.json())
          .then((data) => setSettings(data))
          .catch((err) => console.log(err));
      }, []);
      

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300
      ${
        scrolled
          ? "h-14 bg-white/70 backdrop-blur-md shadow-md"
          : "h-20 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6">

        {/* Logo */}
        <Link to="/" className="flex items-center">
          {settings?.Logo ? (
            <img
              src={`${IMAGE_URL}${settings.Logo}`}
              alt="logo"
              className="h-14  object-contain"
            />
          ) : (
            <span className="text-xl font-bold text-blue-600">MyLogo</span>
          )}
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
          <li className="hover:text-blue-600 cursor-pointer">
            <Link to="/">Home</Link>
          </li>
          <li className="hover:text-blue-600 cursor-pointer">
            <Link to="/about">About</Link>
          </li>
          <li className="hover:text-blue-600 cursor-pointer">
            <Link to="/services">Services</Link>
          </li>
          
          <li className="hover:text-blue-600 cursor-pointer">
            <Link to="/Gallery">Gallery</Link>
          </li>
          <li className="hover:text-blue-600 cursor-pointer">
            <Link to="/contact">Contact</Link>
          </li>
          <li className="flex items-center gap-2 hover:text-blue-600 cursor-pointer">
            <a href="tel:6375661011" className="flex items-center gap-2">
              <FaPhone />
              <span>6375661011</span>
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={26} /> : <FaBars size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full
        bg-white/80 backdrop-blur-md shadow-lg transition-all duration-300
        ${
          menuOpen
            ? "max-h-60 opacity-100"
            : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <ul className="flex flex-col gap-4 p-6 text-gray-700 font-medium">
          <li onClick={() => setMenuOpen(false)}>
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="/about" className="hover:text-blue-600">
              About
            </Link>
          </li>
          <li onClick={() => setMenuOpen(false)}>
            <Link to="/services" className="hover:text-blue-600">
              Services
            </Link>
          </li>
          
          <li onClick={() => setMenuOpen(false)}>
            <Link to="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
