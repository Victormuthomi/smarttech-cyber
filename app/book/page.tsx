"use client";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";

const services = [
  "Printing & Photocopy",
  "Scanning Services",
  "CV & Document Editing",
  "Online Applications",
  "Internet Access",
  "Technical Assistance",
];

export default function BookPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    notes: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Booking submitted:", form);
    alert("Booking submitted successfully!");
  };

  return (
    <main className="bg-gray-900 min-h-screen text-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
          Book a Service
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          Fill the form below or send the required documents via WhatsApp. We’ll
          process your request quickly and reliably.
        </p>
        {/* WhatsApp CTA */}
        <a
          href="https://wa.me/254700000000"
          target="_blank"
          className="mt-6 inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 px-8 py-4 rounded-3xl font-semibold shadow-xl transition transform hover:scale-105"
        >
          <FaWhatsapp size={24} />
          Send Documents via WhatsApp
        </a>
      </section>

      {/* Booking Form */}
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

          {/* Service */}
          <select
            name="service"
            value={form.service}
            onChange={handleChange}
            required
            className="w-full px-6 py-4 rounded-2xl bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg"
          >
            <option value="" disabled>
              Select a Service
            </option>
            {services.map((service) => (
              <option key={service} value={service} className="text-gray-900">
                {service}
              </option>
            ))}
          </select>

          {/* Date & Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="w-full px-6 py-4 rounded-2xl bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg"
            />
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
              required
              className="w-full px-6 py-4 rounded-2xl bg-white/20 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg"
            />
          </div>

          {/* Notes */}
          <textarea
            name="notes"
            value={form.notes}
            onChange={handleChange}
            placeholder="Additional Notes (Optional)"
            className="w-full px-6 py-4 rounded-2xl bg-white/20 placeholder-gray-300 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 text-lg resize-none"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-yellow-400 text-gray-900 py-4 rounded-2xl font-semibold shadow-xl hover:bg-yellow-500 transform hover:scale-105 transition text-lg"
          >
            Submit Booking
          </button>
        </form>
      </section>
    </main>
  );
}
