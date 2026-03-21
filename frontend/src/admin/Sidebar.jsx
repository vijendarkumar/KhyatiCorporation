import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaInfoCircle,
  FaChevronDown,
} from "react-icons/fa";

const Sidebar = ({ open, setOpen }) => {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 bg-black/30 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-blue-700 text-white p-4 transition-transform duration-300 z-40
        ${open ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >

        <ul className="space-y-3 mt-10">
          {/* Dashboard */}
          <li>
            <NavLink
              to="/admin/dashboard"
              className={({ isActive }) =>
                `flex items-center gap-2 p-2 mt-12 rounded hover:bg-blue-600 ${
                  isActive ? "bg-blue-600" : ""
                }`
              }
              onClick={() => setOpen(false)}
            >
              <FaHome /> Dashboard
            </NavLink>
          </li>

          {/* ABOUT */}
          <li>
            <div
              onClick={() => toggleMenu("about")}
              className="flex items-center justify-between p-2 hover:bg-blue-600 rounded cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <FaInfoCircle /> About
              </span>
              <FaChevronDown
                className={`transition-transform ${
                  openMenu === "about" ? "rotate-90" : ""
                }`}
              />
            </div>

            {openMenu === "about" && (
              <ul className="ml-6 mt-2 space-y-2 text-sm">
                <li>
                  <NavLink
                    to="/admin/about"
                    className="block hover:text-gray-200 p-2 hover:bg-blue-900 rounded cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    About Form
                  </NavLink>
                </li>
                {/* <li>
                  <NavLink
                    to="/admin/about/list"
                    className="block hover:text-gray-200 p-2 hover:bg-blue-900 rounded cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    About List
                  </NavLink>
                </li> */}
              </ul>
            )}
          </li>

          {/* SERVICE */}
          <li>
            <div
              onClick={() => toggleMenu("service")}
              className="flex items-center justify-between p-2 hover:bg-blue-600 rounded cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <FaInfoCircle /> Service
              </span>
              <FaChevronDown
                className={`transition-transform ${
                  openMenu === "service" ? "rotate-90" : ""
                }`}
              />
            </div>

            {openMenu === "service" && (
              <ul className="ml-6 mt-2 space-y-2 text-sm">
                <li>
                  <NavLink
                    to="/admin/service"
                    className="block hover:text-gray-200 p-2 hover:bg-blue-900 rounded cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    Service Form
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/admin/service/list"
                    className="block hover:text-gray-200 p-2 hover:bg-blue-900 rounded cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    Service List
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* GALLERY */}
           <li>
            <NavLink
              to="/admin/gallary"
              className={({ isActive }) =>
                `flex items-center gap-2 p-2 rounded hover:bg-blue-600 ${
                  isActive ? "bg-blue-600" : ""
                }`
              }
              onClick={() => setOpen(false)}
            >
              <FaHome /> Gallary
            </NavLink>
          </li>

          {/* SETTINGS */}
          <li>
            <div
              onClick={() => toggleMenu("Seting")}
              className="flex items-center justify-between p-2 hover:bg-blue-600 rounded cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <FaInfoCircle /> Contacts
              </span>
              <FaChevronDown
                className={`transition-transform ${
                  openMenu === "Seting" ? "rotate-90" : ""
                }`}
              />
            </div>

            {openMenu === "Seting" && (
              <ul className="ml-6 mt-2 space-y-2 text-sm">
                <li>
                  <NavLink
                    to="/admin/setting"
                    className="block hover:text-gray-200 p-2 hover:bg-blue-900 rounded cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    Setting
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/admin/slider"
                    className="block hover:text-gray-200 p-2 hover:bg-blue-900 rounded cursor-pointer"
                    onClick={() => setOpen(false)}
                  >
                    Silder
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </aside>
    </>
  );
};

export default Sidebar;
