import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import OpenSourceSection from "@/components/OpenSourceSection";
import FocusSection from "@/components/FocusSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#12233f] text-[#f8fafc] flex flex-col font-sans">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectsSection />
        <OpenSourceSection />
        <FocusSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
