import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ServicesPreview from "../components/ServicesPreview";
import HowItWorks from "../components/HowItWorks";
import CTASection from "../components/CTASection";

export default function Home() {
  return (
    <div className="bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Services */}
      <ServicesPreview />

      {/* How It Works */}
      <HowItWorks />

      {/* Call To Action */}
      <CTASection />
    </div>
  );
}
