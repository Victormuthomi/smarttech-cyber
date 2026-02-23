"use client";
import { FaWhatsapp } from "react-icons/fa";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white/10 backdrop-blur-md text-gray-200 py-12 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-1 md:grid-cols-3">
        {/* About Section */}
        <div>
          <h3 className="text-2xl font-bold mb-4 text-white">
            SmartTech Cyber
          </h3>
          <p className="text-gray-200">
            Fast, reliable, and professional cyber café and tech services for
            students and professionals.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-2xl font-bold mb-4 text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-yellow-400 transition">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-yellow-400 transition"
              >
                Services
              </Link>
            </li>
            <li>
              <Link href="/book" className="hover:text-yellow-400 transition">
                Book
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-yellow-400 transition">
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-yellow-400 transition"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact / WhatsApp */}
        <div>
          <h3 className="text-2xl font-bold mb-4 text-white">Contact Us</h3>
          <p className="text-gray-200 mb-4">
            Reach out via WhatsApp for fast support:
          </p>
          <a
            href="https://wa.me/254700000000"
            target="_blank"
            className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 px-6 py-3 rounded-2xl font-semibold shadow-xl transition transform hover:scale-105"
          >
            <FaWhatsapp size={24} />
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-12 border-t border-gray-700 pt-6 text-center text-gray-400">
        &copy; {new Date().getFullYear()} SmartTech Cyber. All rights reserved.
      </div>
    </footer>
  );
}
