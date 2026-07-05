import React from "react";
import Hero from "@/components/Hero";
import ServicesGrid from "@/components/ServicesGrid";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";

export default function Home() {
  return (
    <main data-testid="home-page" className="pt-0">
      <Hero />
      <ServicesGrid />
      <AboutSection />
      <Testimonials />
    </main>
  );
}
