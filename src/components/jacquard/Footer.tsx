"use client";

import React from "react";
import { JACQUARD_BUSINESS } from "@/data/jacquardData";
import { ScrollSectionBand } from "@/components/jacquard/ScrollMotion";

export const Footer: React.FC = () => {
  return (
    <ScrollSectionBand direction="left">
      <footer className="bg-neutral-950 text-white border-t border-neutral-800 py-8 text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="bg-amber-400 text-neutral-950 font-display font-bold text-xs sm:text-sm tracking-wider uppercase px-5 py-2.5 rounded-full inline-block shadow-sm">
            {JACQUARD_BUSINESS.closingSlogan}
          </div>

          <p className="text-xs text-neutral-400 pt-1">
            &copy; {new Date().getFullYear()} {JACQUARD_BUSINESS.name} —{" "}
            {JACQUARD_BUSINESS.tagline}. Sankari, Salem District, Tamil Nadu.
          </p>
        </div>
      </footer>
    </ScrollSectionBand>
  );
};
