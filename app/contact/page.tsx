"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact submitted:", form);
    alert("Message sent successfully!");
  };

  return (
    <main className="bg-gray-900 min-h-screen text-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          Have questions or need support? Fill out the form below or reach us
          via WhatsApp.
        </p>
        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/254700000000"
          target="_blank"
          className="mt-6 inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 px-8 py-4 rounded-3xl font-semibold shadow-xl transition transform hover:scale-105"
        >
          <FaWhatsapp size={24} />
          Contact via WhatsApp
        </a>
      </section>

      {/* Contact Form */}
      <section className="py-20 px-6 flex justify-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white/10 backdrop-blur-md p-12 rounded-3xl shadow-2xl w-full max-w-3xl space-y-6"
        >
          {/* Name */}
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your Name"
            required
            className="w-full px-6 py-4 rounded-2xl bg-white/20 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg"
          />

          {/* Email */}
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Your Email"
            required
            className="w-full px-6 py-4 rounded-2xl bg-white/20 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg"
          />

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Your Phone Number"
            required
            className="w-full px-6 py-4 rounded-2xl bg-white/20 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg"
          />

          {/* Message */}
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            placeholder="Your Message"
            required
            className="w-full px-6 py-4 rounded-2xl bg-white/20 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg resize-none"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 text-gray-900 py-4 rounded-2xl font-semibold shadow-xl hover:bg-yellow-500 transform hover:scale-105 transition text-lg"
          >
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
