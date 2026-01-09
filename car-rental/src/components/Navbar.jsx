import React, { useState } from "react";
import logo from "../assets/Heading.svg";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0F0F0F]">
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 flex justify-between items-center py-4">

        {/* Logo */}
        <img src={logo} alt="logo" className="w-[120px]" />

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 text-white">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/service">Services</Link>
          <Link to="/contact">Contact</Link>
        </div>

        {/* Login/Register */}
        <div className="hidden md:flex gap-3 border border-gray-500 rounded-full px-6 py-2">
          <Link to="/login" className="text-white hover:text-cyan-300">
            Login
          </Link>
          <span className="text-gray-300">/</span>
          <Link to="/login" className="text-white hover:text-cyan-300">
            Register
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          {menuOpen ? (
            <X className="text-white" onClick={() => setMenuOpen(false)} />
          ) : (
            <Menu className="text-white" onClick={() => setMenuOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0F0F0F]">
          <ul className="flex flex-col items-center gap-6 py-6 text-white">
            <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About</Link>
            <Link to="/service" onClick={() => setMenuOpen(false)}>Services</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link
              to="/login"
              className="border px-6 py-2 rounded-full"
              onClick={() => setMenuOpen(false)}
            >
              Login / Register
            </Link>
          </ul>
        </div>
      )}
    </header>
  );
}

export default Navbar;
