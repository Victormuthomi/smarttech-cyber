"use client";
import Link from "next/link";

const services = [
  {
    title: "Printing & Photocopy",
    description:
      "High-quality printing and photocopy services with fast turnaround.",
  },
  {
    title: "Scanning Services",
    description: "Fast, secure, and high-resolution document scanning.",
  },
  {
    title: "CV & Document Editing",
    description: "Professional CV and document editing for career growth.",
  },
  {
    title: "Online Applications",
    description: "Assistance with government and private online applications.",
  },
  {
    title: "Internet Access",
    description: "High-speed internet for browsing, research, and gaming.",
  },
  {
    title: "Technical Assistance",
    description: "Expert help for software, hardware, and troubleshooting.",
  },
];

const ServicesPreview = () => {
  return (
    <section className="py-20 px-6 bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-white mb-12">
          Our Services
        </h2>
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-gradient-to-br from-gray-800 to-gray-700 p-6 rounded-2xl shadow-2xl hover:scale-105 transform transition duration-300 flex flex-col justify-between"
            >
              <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-200 mb-6">{service.description}</p>
              <Link
                href="/book"
                className="mt-auto inline-block bg-yellow-400 text-gray-900 px-6 py-3 rounded-xl font-semibold text-center shadow hover:bg-yellow-500 transition"
              >
                Book Now
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
