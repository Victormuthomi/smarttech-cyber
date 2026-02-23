"use client";

export default function AboutPage() {
  return (
    <main className="bg-gray-900 text-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
          About SmartTech Cyber
        </h1>
        <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
          SmartTech Cyber is your one-stop cyber café and tech service hub. We
          provide fast, reliable, and professional services for students,
          businesses, and professionals.
        </p>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid gap-12 sm:grid-cols-1 md:grid-cols-2">
        <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-105 transform transition hover:shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-200">
            To provide high-quality cyber services and tech support with
            professionalism, speed, and a customer-first mindset.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-105 transform transition hover:shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
          <p className="text-gray-200">
            To become the most trusted cyber café and tech services provider,
            known for excellence and innovation.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-12">
          Why Choose Us
        </h2>
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Fast & Reliable",
              description: "Quick service with guaranteed satisfaction.",
            },
            {
              title: "Professional Staff",
              description: "Experienced and friendly team ready to assist.",
            },
            {
              title: "Affordable Prices",
              description: "Premium services at competitive rates.",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-xl hover:scale-105 transform transition hover:shadow-2xl text-center"
            >
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-gray-200">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
