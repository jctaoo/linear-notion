"use client";

import Navigation from "./sections/navigation";
import Hero from "./sections/hero";
import BentoFeatures from "./sections/bento-features";
import HowToStart from "./sections/how-to-start";
import DemoSection from "./sections/demo-section";
import Comparison from "./sections/comparison";
import UseCases from "./sections/use-cases";
import Pricing from "./sections/pricing";
import FAQ from "./sections/faq";
import Footer from "./sections/footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <BentoFeatures />
      <HowToStart />
      <DemoSection />
      <Comparison />
      <UseCases />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
}
