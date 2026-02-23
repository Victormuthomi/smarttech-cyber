"use client";
import Link from "next/link";
import {
  FaPrint,
  FaFileAlt,
  FaLaptop,
  FaInternetExplorer,
  FaTools,
  FaFileSignature,
} from "react-icons/fa";

const services = [
  {
    title: "Printing & Photocopy",
    description: "High-quality printing with fast turnaround.",
    price: "Ksh 10/page",
    icon: <FaPrint size={32} />,
  },
  {
    title: "Scanning Services",
    description: "Secure, high-resolution scanning.",
    price: "Ksh 30/page",
    icon: <FaFileAlt size={32} />,
  },
  {
    title: "CV & Document Editing",
    description: "Professional editing for career growth.",
    price: "Ksh 300",
    icon: <FaFileSignature size={32} />,
  },
  {
    title: "Online Applications",
    description: "Assistance with online forms & applications.",
    price: "Ksh 300",
    icon: <FaLaptop size={32} />,
  },
  {
    title: "Internet Access",
    description: "High-speed internet for browsing & gaming.",
    price: "Ksh 50/hr",
    icon: <FaInternetExplorer size={32} />,
  },
  {
    title: "Technical Assistance",
    description: "Expert help for software, hardware & troubleshooting.",
    price: "Ksh 800",
    icon: <FaTools size={32} />,
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-gray-900 text-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
          Our Services
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          Explore all the services we offer at SmartTech Cyber. Book online or
          come in for fast, reliable service.
        </p>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-105 transform transition flex flex-col items-center text-center hover:shadow-2xl"
            >
              {/* Icon */}
              <div className="mb-4 text-yellow-400">{service.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-bold mb-2">{service.title}</h3>

              {/* Description */}
              <p className="text-gray-200 mb-4">{service.description}</p>

              {/* Price */}
              <p className="text-yellow-400 font-semibold mb-6">
                {service.price}
              </p>

              {/* CTA Button */}
              <Link
                href="/book"
                className="inline-block bg-yellow-400 text-gray-900 px-8 py-3 rounded-2xl font-semibold shadow hover:bg-yellow-500 transition"
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
