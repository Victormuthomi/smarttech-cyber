"use client";

import Link from "next/link";

const CTASection = () => {
  return (
    <section className="py-24 px-6 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white text-center">
      <div className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-4xl md:text-5xl font-extrabold">
          Ready to Experience SmartTech Cyber?
        </h2>
        <p className="text-lg md:text-xl text-gray-200">
          Book your service online now and enjoy fast, reliable, and convenient
          cyber café services.
        </p>
        <Link
          href="/book"
          className="inline-block bg-yellow-400 text-gray-900 px-10 py-4 rounded-2xl font-semibold text-lg shadow-xl hover:bg-yellow-500 transform hover:scale-105 transition"
        >
          Book Service Now
        </Link>
      </div>
    </section>
  );
};

export default CTASection;
