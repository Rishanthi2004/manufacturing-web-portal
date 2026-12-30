"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/jacquard/Navbar";
import { Hero } from "@/components/jacquard/Hero";
import { JacquardSpotlight } from "@/components/jacquard/JacquardSpotlight";
import { ProductCatalog } from "@/components/jacquard/ProductCatalog";
import { MachineGallery } from "@/components/jacquard/MachineGallery";
import { WhyJacquardTech } from "@/components/jacquard/WhyJacquardTech";
import { ContactSection } from "@/components/jacquard/ContactSection";
import { Footer } from "@/components/jacquard/Footer";
import { JacquardQuoteModal } from "@/components/jacquard/JacquardQuoteModal";
import { FloatingWhatsApp } from "@/components/jacquard/FloatingWhatsApp";

export default function JacquardTechPage() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedMachine, setSelectedMachine] = useState<string>("");

  const handleOpenQuote = (machineName?: string) => {
    setSelectedMachine(machineName || "");
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-neutral-950 overflow-x-hidden">
      {/* 1. Sticky Light Navbar */}
      <Navbar onOpenQuote={handleOpenQuote} />

      <main className="flex-1 overflow-x-hidden">
        {/* 2. Light Hero Section + 3-Card Feature Strip */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* 3. Light Model Spotlight Carousel + Dark Weaving Applications Split */}
        <JacquardSpotlight onOpenQuote={handleOpenQuote} />

        {/* 4. Light Product Catalog (#machines) */}
        <ProductCatalog onOpenQuote={handleOpenQuote} />

        {/* 5. Clean Unobstructed Machine Gallery (#gallery) */}
        <MachineGallery onOpenQuote={handleOpenQuote} />

        {/* 6. Light Why Jacquard Tech (#about) + Dark Precision Commitment */}
        <WhyJacquardTech />

        {/* 7. Light Location, Contacts, Business Hours & Amber Trust Banner (#contact) */}
        <ContactSection onOpenQuote={handleOpenQuote} />
      </main>

      {/* 8. Footer */}
      <Footer />

      {/* Interactive Quote Modal */}
      <JacquardQuoteModal
        isOpen={quoteOpen}
        onClose={() => setQuoteOpen(false)}
        prefillMachine={selectedMachine}
      />

      {/* Floating WhatsApp Button (Bottom Right) */}
      <FloatingWhatsApp />
    </div>
  );
}
