"use client";

import React from "react";
import { motion } from "framer-motion";
import { Eye, ArrowRight } from "lucide-react";
import { DRIVE_SYSTEMS } from "@/data/jacquardData";
import { MachineImage } from "@/components/jacquard/MachineImage";
import {
  ScrollSectionBand,
  ScrollWords,
  ScrollSlide,
} from "@/components/jacquard/ScrollMotion";

interface MachineGalleryProps {
  onOpenQuote: (machineName?: string) => void;
}

export const MachineGallery: React.FC<MachineGalleryProps> = ({
  onOpenQuote,
}) => {
  return (
    <ScrollSectionBand direction="left">
      <section
        id="gallery"
        className="py-10 sm:py-20 bg-white border-b border-neutral-200 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6 sm:mb-10">
            <div className="space-y-1.5 sm:space-y-2 max-w-2xl">
              <ScrollSlide direction="left">
                <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A120D]">
                  <Eye className="w-3.5 h-3.5 text-amber-500" />
                  <span>Machine Gallery</span>
                </div>
              </ScrollSlide>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                <ScrollWords
                  text="Unobstructed Mechanical Architecture"
                  delay={0.26}
                />
              </h2>
              <ScrollSlide direction="up" delay={0.1}>
                <p className="text-xs sm:text-sm text-neutral-600">
                  Inspect the full precision frame, drive shafts, cam pulleys, chain drive, and hook modules.{" "}
                  <span className="lg:hidden text-[#4A120D] font-semibold">
                    Swipe horizontally to view all 3 models →
                  </span>
                </p>
              </ScrollSlide>
            </div>
          </div>

          {/* Mobile: Horizontal Snap Swipe Carousel | Desktop: 3-Column Grid */}
          <div className="flex lg:grid lg:grid-cols-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory gap-4 lg:gap-6 pb-3 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
            {DRIVE_SYSTEMS.map((machine, idx) => (
              <motion.div
                key={machine.id}
                initial={{ opacity: 0, x: idx === 0 ? -30 : idx === 2 ? 30 : 0, y: 14 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  type: "spring",
                  stiffness: 95,
                  damping: 17,
                  delay: idx * 0.08,
                }}
                className="w-[84vw] sm:w-[68vw] lg:w-full shrink-0 snap-center bg-[#FAFAFA] border border-neutral-200 hover:border-amber-400 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
              >
                {/* Clean Unobstructed Image Frame */}
                <div className="relative w-full aspect-[4/3] bg-neutral-950 p-2 sm:p-4">
                  <MachineImage
                    src={machine.image}
                    alt={`${machine.typeLabel} ${machine.title}`}
                    fallbackTitle={machine.fallbackTitle}
                  />
                </div>

                {/* Clean Caption & CTA Below Image */}
                <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-xs font-display font-bold text-[#4A120D]">
                        {machine.typeLabel}
                      </span>
                      <span className="text-neutral-300">•</span>
                      <span className="text-xs font-semibold text-neutral-700">
                        {machine.hooks}
                      </span>
                    </div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-neutral-950 truncate">
                      {machine.title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote(`${machine.typeLabel}: ${machine.title}`)
                    }
                    className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-bold text-xs px-3.5 py-2 rounded-full transition-colors flex items-center gap-1 shrink-0"
                  >
                    <span>Specs</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </ScrollSectionBand>
  );
};
