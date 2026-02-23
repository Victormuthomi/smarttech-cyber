"use client";

import Link from "next/link";
import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";

const links = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 bg-gray-900/80 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
          SmartTech Cyber
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 items-center">
          {links.map((link) => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="text-white font-semibold hover:text-yellow-400 transition relative"
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-400 transition-all group-hover:w-full"></span>
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/book"
              className="ml-4 bg-yellow-400 text-gray-900 px-5 py-2 rounded-xl font-semibold shadow hover:bg-yellow-500 transition transform hover:scale-105"
            >
              Book Service
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setOpen(!open)} className="text-white">
            {open ? <HiOutlineX size={28} /> : <HiOutlineMenu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-gray-900/95 backdrop-blur-md px-6 py-6 space-y-4 transition-all">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block text-white font-semibold text-lg hover:text-yellow-400 transition"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/book"
            className="block bg-yellow-400 text-gray-900 px-6 py-3 rounded-xl font-semibold text-center shadow hover:bg-yellow-500 transition"
            onClick={() => setOpen(false)}
          >
            Book Service
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
