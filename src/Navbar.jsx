import React from "react";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="bg-gray-200 py-4 shadow-lg ">
      <nav className="flex gap-4 font-bold text-lg justify-center">
        <NavLink
          to="/"
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
        >
          Home
        </NavLink>
        <NavLink
          to="/about"
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
        >
          About
        </NavLink>
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/contact"
          className={({ isActive }) => (isActive ? "text-red-500" : "")}
        >
          Contact
        </NavLink>
      </nav>
    </div>
  );
};

export default Navbar;
