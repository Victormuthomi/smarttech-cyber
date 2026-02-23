"use client";

const steps = [
  {
    number: 1,
    title: "Choose Service",
    description:
      "Select the service you need from our offerings quickly and easily.",
  },
  {
    number: 2,
    title: "Book Online",
    description:
      "Fill out our simple booking form to reserve your service instantly.",
  },
  {
    number: 3,
    title: "Pick Up / Receive",
    description:
      "Collect your items or receive them digitally — fast and hassle-free.",
  },
];

const HowItWorks = () => {
  return (
    <section className="py-20 px-6 bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-12">How It Works</h2>
        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-gradient-to-br from-gray-700 to-gray-600 p-8 rounded-2xl shadow-2xl hover:scale-105 transform transition duration-300 flex flex-col items-center"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-yellow-400 text-gray-900 rounded-full flex items-center justify-center mb-4 font-bold text-lg md:text-xl shadow">
                {step.number}
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                {step.title}
              </h3>
              <p className="text-gray-200">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
