import React from "react";
import logo from "../../assets/logo.png";
import { FaGithub } from "react-icons/fa";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  return (
    <div className="bg-base-100 shadow-md">
      <div className="w-11/12 mx-auto flex items-center justify-between h-16">
        <div className="flex items-center gap-4">
          {/* Mobile Dropdown */}
          <div className="lg:hidden dropdown">
            <div tabIndex={0} className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>

            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content mt-3 p-2 shadow bg-base-100 rounded-box w-52"
            >
              <li>
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    isActive
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold"
                      : "text-gray-700 font-medium hover:text-[#632EE3]"
                  }
                >
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/apps"
                  className={({ isActive }) =>
                    isActive
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold"
                      : "text-gray-700 font-medium hover:text-[#632EE3]"
                  }
                >
                  Apps
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/installationDetails"
                  className={({ isActive }) =>
                    isActive
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold"
                      : "text-gray-700 font-medium hover:text-[#632EE3]"
                  }
                >
                  Installation
                </NavLink>
              </li>
            </ul>
          </div>
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img className="h-10 w-10" src={logo} alt="Hero Logo" />
            <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-bold text-lg">
              HERO.IO
            </h1>
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-6 items-center">
          <li>
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold"
                  : "text-gray-700 font-medium hover:text-[#632EE3]"
              }
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/apps"
              className={({ isActive }) =>
                isActive
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold"
                  : "text-gray-700 font-medium hover:text-[#632EE3]"
              }
            >
              Apps
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/installationDetails"
              className={({ isActive }) =>
                isActive
                  ? "text-transparent bg-clip-text bg-gradient-to-r from-[#632EE3] to-[#9F62F2] font-semibold"
                  : "text-gray-700 font-medium hover:text-[#632EE3]"
              }
            >
              Installation
            </NavLink>
          </li>
        </ul>

        {/* Contribute Button */}
        <a
          href="https://github.com/Farjana02mim"
          target="_blank"
          rel="noopener noreferrer"
          className="ml-4 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] text-white px-4 py-2 rounded-md font-semibold flex items-center gap-2 hover:opacity-90 transition"
        >
          <FaGithub className="w-5 h-5" /> Contribute
        </a>
      </div>
    </div>
  );
};

export default Navbar;
