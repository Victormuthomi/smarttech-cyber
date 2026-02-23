"use client";

import Link from "next/link";
import Image from "next/image";

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white min-h-screen flex items-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/25"></div>

      <div className="relative max-w-7xl mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center">
        {/* Left Content */}
        <div className="md:w-1/2 text-center md:text-left space-y-6 z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
            Fast & Reliable Cyber Café Services
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-200">
            Book your service online, get documents scanned, printed, or
            digitally delivered. Enjoy convenience and speed like never before.
          </p>
          <div>
            <Link
              href="/book"
              className="inline-block bg-yellow-400 text-gray-900 px-10 py-4 rounded-3xl font-semibold shadow-xl hover:bg-yellow-500 transform hover:scale-105 transition"
            >
              Book Service Now
            </Link>
          </div>
        </div>

        {/* Right Content (Hero Image) */}
        <div className="md:w-1/2 w-full mb-8 md:mb-0 flex justify-center z-10">
          <div className="w-full h-[250px] sm:h-[350px] md:h-[600px] relative rounded-3xl shadow-2xl overflow-hidden">
            <Image
              src="/hero.jpg"
              alt="Hero Image"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
