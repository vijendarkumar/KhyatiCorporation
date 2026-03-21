import React, { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

const API = import.meta.env.VITE_API_URL;
const IMAGE_URL = import.meta.env.VITE_API_ORIGIN;

const Footer = () => {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    fetch(`${API}/setting`)
      .then((res) => res.json())
      .then((data) => {
        console.log("API DATA:", data); // 🔥 check here
        setSettings(data);
      })
      .catch((err) => console.log(err));
  }, []);

  if (!settings) {
    return <p className="text-white text-center">Loading...</p>;
  }

  return (
    <footer className="bg-gray-900 text-white pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 md:flex md:justify-between md:items-start">

        {/* Logo / About */}
        <div className="mb-8 md:mb-0">
          {settings?.Logo && (
            <img
              src={`${IMAGE_URL}${settings.Logo}`}
              alt="logo"
              className="w-42 mb-4"
            />
          )}
          <h1 className="text-2xl font-bold mb-2">
            MyCompany
          </h1>
          <p className="text-gray-400 max-w-xs">
            Welcome to our website
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-8 md:mb-0">
          <h2 className="text-xl font-semibold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="mb-8 md:mb-0">
          <h2 className="text-xl font-semibold mb-4">Contact</h2>

          <p>
            Phone:{" "}
            <a href={`tel:${settings.mobile1}`}>
              {settings.mobile1}
            </a>
          </p>
          <p>
            Phone:{" "}
            <a href={`tel:${settings.mobile2}`}>
              {settings.mobile1}
            </a>
          </p>

          <p>
            Email:{" "}
            <a href={`mailto:${settings.email}`}>
              {settings.email}
            </a>
          </p>

          <p>
            Location: {settings.location}
          </p>
          
        </div>

        {/* Social */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Follow Us</h2>

          <div className="flex gap-4">
            {settings.whatsapp && (
              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="bg-green-500 w-10 h-10 flex items-center justify-center rounded-full hover:bg-green-400 transition"
              >
                <FaWhatsapp />
              </a>
            )}

            {settings.facebook && (
              <a href={settings.facebook} target="_blank" rel="noreferrer"
                className="bg-blue-600 w-10 h-10 flex items-center justify-center rounded-full">
                <FaFacebookF />
              </a>
            )}

            {settings.instagram && (
              <a href={settings.instagram} target="_blank" rel="noreferrer"
                className="bg-pink-500 w-10 h-10 flex items-center justify-center rounded-full">
                <FaInstagram />
              </a>
            )}

            {/* Optional (not in API) */}
            {settings.twitter && (
              <a href={settings.twitter} target="_blank" rel="noreferrer"
                className="bg-blue-400 w-10 h-10 flex items-center justify-center rounded-full">
                <FaTwitter />
              </a>
            )}

            {settings.linkedin && (
              <a href={settings.linkedin} target="_blank" rel="noreferrer"
                className="bg-blue-700 w-10 h-10 flex items-center justify-center rounded-full">
                <FaLinkedin />
              </a>
            )}

          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="text-center mt-8 text-gray-500 border-t border-gray-700 pt-4">
        &copy; {new Date().getFullYear()} MyCompany
      </div>
    </footer>
  );
};

export default Footer;