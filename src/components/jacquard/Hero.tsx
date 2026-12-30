"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  ArrowRight,
  Cog,
  ShieldCheck,
  Sliders,
} from "lucide-react";
import { DRIVE_SYSTEMS, JACQUARD_BUSINESS } from "@/data/jacquardData";
import { MachineImage } from "@/components/jacquard/MachineImage";
import {
  ScrollSectionBand,
  ScrollWords,
  ScrollSlide,
} from "@/components/jacquard/ScrollMotion";

interface HeroProps {
  onOpenQuote: (machineName?: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenQuote }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selectedMachine = DRIVE_SYSTEMS[selectedIdx];

  return (
    <ScrollSectionBand direction="left">
      <section className="relative bg-[#FAFAFA] bg-light-grid border-b border-neutral-200 overflow-hidden pt-6 sm:pt-12 pb-8 sm:pb-14">
        <motion.div
          animate={{ opacity: [0.16, 0.28, 0.16], scale: [1, 1.08, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-amber-400/20 blur-3xl pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center">
            {/* Left Column */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-5">
              {/* Status / Rating Pill */}
              <ScrollSlide direction="left">
                <div className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 bg-white border border-[#4A120D]/25 shadow-sm px-3 py-1 rounded-full text-[11px] sm:text-xs">
                  <span className="flex items-center gap-1 font-semibold text-[#4A120D]">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {JACQUARD_BUSINESS.rating} / 5
                  </span>
                  <span className="text-neutral-300">•</span>
                  <span className="text-neutral-600">
                    {JACQUARD_BUSINESS.reviewCount}
                  </span>
                  <span className="text-neutral-300">•</span>
                  <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Open Now
                  </span>
                </div>
              </ScrollSlide>

              {/* Word-by-Word Kinetic Headline */}
              <div className="space-y-2 sm:space-y-3">
                <h1 className="font-display text-3xl sm:text-4xl xl:text-[48px] font-bold tracking-tight leading-[1.06] text-neutral-950">
                  <ScrollWords text="Precision Technology." delay={0.22} />{" "}
                  <ScrollWords
                    text="Proven Performance."
                    wordClassName="text-[#4A120D]"
                    delay={0.38}
                  />
                </h1>

                <ScrollSlide direction="up" delay={0.15}>
                  <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed max-w-lg">
                    Manufactured in Sankari, Salem —{" "}
                    <strong className="text-[#4A120D] font-semibold">
                      JACQUARD TECH
                    </strong>{" "}
                    builds Electronic Jacquard systems across{" "}
                    <span className="text-neutral-950 font-semibold">
                      TYPE - 1, TYPE - 2 & TYPE - 3
                    </span>{" "}
                    with hooks up to{" "}
                    <span className="text-neutral-950 font-semibold">5000+</span>.
                  </p>
                </ScrollSlide>
              </div>

              {/* Dual CTAs */}
              <ScrollSlide direction="up" delay={0.2}>
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <div className="flex items-center gap-1.5">
                    <motion.a
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      href="#machines"
                      className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-bold text-xs sm:text-sm px-5 sm:px-6 py-2.5 sm:py-3 rounded-full shadow-sm transition-all"
                    >
                      Explore Drive Systems
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.08, rotate: -12 }}
                      whileTap={{ scale: 0.95 }}
                      href="#machines"
                      aria-label="Explore drive systems"
                      className="hidden sm:flex w-10 h-10 rounded-full bg-[#4A120D] hover:bg-[#681A13] text-amber-400 items-center justify-center shadow-sm transition-all"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </motion.a>
                  </div>

                  <motion.a
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    href={JACQUARD_BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white hover:bg-neutral-100 text-neutral-900 font-display font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2.5 sm:py-3 rounded-full border border-neutral-300 transition-all flex items-center gap-1.5"
                  >
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#4A120D]" />
                    <span>Google Maps</span>
                  </motion.a>
                </div>
              </ScrollSlide>

              {/* 3-Stat Strip */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-0.5">
                {[
                  {
                    value: JACQUARD_BUSINESS.experience,
                    title: "Years",
                    sub: `Since ${JACQUARD_BUSINESS.sinceYear}`,
                    star: false,
                  },
                  {
                    value: JACQUARD_BUSINESS.machinesRunning,
                    title: "Machines",
                    sub: "Running",
                    star: false,
                  },
                  {
                    value: JACQUARD_BUSINESS.rating,
                    title: "Rating",
                    sub: "7 Reviews",
                    star: true,
                  },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.2 }}
                    transition={{
                      type: "spring",
                      stiffness: 110,
                      damping: 16,
                      delay: i * 0.06,
                    }}
                    className="bg-white border border-neutral-200 rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 shadow-sm"
                  >
                    <div className="font-display text-lg sm:text-2xl font-bold text-[#4A120D] flex items-center gap-1">
                      <span>{stat.value}</span>
                      {stat.star && (
                        <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                      )}
                    </div>
                    <div className="text-[11px] sm:text-xs font-semibold text-neutral-800">
                      {stat.title}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-neutral-500">
                      {stat.sub}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column: ALL 3 MACHINE IMAGES SIDE-BY-SIDE AT ONCE */}
            <ScrollSlide direction="right" className="lg:col-span-7">
              <div className="relative bg-white border border-neutral-200 rounded-2xl p-3.5 sm:p-5 shadow-xl overflow-hidden">
                {/* Header Bar */}
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <span className="inline-flex items-center gap-2 bg-[#4A120D] text-amber-300 font-display font-bold text-[10px] sm:text-[11px] uppercase tracking-wider px-3 py-1 rounded-full">
                    <Cog
                      className="w-3.5 h-3.5 text-amber-400 animate-spin"
                      style={{ animationDuration: "8s" }}
                    />
                    Our Jacquard Tech Solutions
                  </span>
                </div>

                {/* All 3 Machines Displayed Simultaneously */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3.5">
                  {DRIVE_SYSTEMS.map((machine, idx) => {
                    const isSelected = idx === selectedIdx;
                    return (
                      <motion.div
                        key={machine.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: false, amount: 0.2 }}
                        transition={{
                          type: "spring",
                          stiffness: 105,
                          damping: 16,
                          delay: 0.15 + idx * 0.08,
                        }}
                        whileHover={{ y: -4 }}
                        onClick={() => setSelectedIdx(idx)}
                        className={`cursor-pointer rounded-xl border transition-all overflow-hidden flex flex-col justify-between bg-[#FAFAFA] ${
                          isSelected
                            ? "border-amber-400 ring-2 ring-amber-400/35 shadow-md"
                            : "border-neutral-200 hover:border-amber-400/70"
                        }`}
                      >
                        {/* Clean Unobstructed Image Frame */}
                        <div className="relative w-full aspect-square sm:aspect-[4/3] bg-neutral-950 p-1.5 sm:p-2">
                          <MachineImage
                            src={machine.image}
                            alt={`${machine.typeLabel} - ${machine.title}`}
                            fallbackTitle={machine.fallbackTitle}
                            priority
                          />
                        </div>

                        {/* Label Below Image */}
                        <div className="p-2 sm:p-3 text-center">
                          <span
                            className={`inline-block font-display font-bold text-[9px] sm:text-[11px] uppercase px-2 py-0.5 rounded-full mb-1 ${
                              isSelected
                                ? "bg-amber-400 text-neutral-950"
                                : "bg-[#4A120D] text-amber-300"
                            }`}
                          >
                            {machine.typeLabel}
                          </span>
                          <h3 className="font-display font-bold text-[10px] sm:text-xs text-neutral-950 leading-tight line-clamp-2">
                            {machine.title}
                          </h3>
                          <p className="text-[9px] sm:text-[11px] font-semibold text-[#4A120D] mt-0.5">
                            {machine.hooks}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Selected Machine Quick Action Bar */}
                <div className="mt-3.5 pt-3.5 border-t border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-950">
                      <span className="text-[#4A120D] font-display font-bold">
                        {selectedMachine.typeLabel}
                      </span>
                      <span className="text-neutral-300">•</span>
                      <span className="truncate">{selectedMachine.title}</span>
                    </div>
                    <p className="text-[11px] text-neutral-500 truncate mt-0.5">
                      {selectedMachine.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote(
                        `${selectedMachine.typeLabel}: ${selectedMachine.title}`
                      )
                    }
                    className="bg-[#4A120D] hover:bg-[#681A13] text-white font-display font-semibold text-xs px-4 py-2 rounded-full transition-colors shrink-0 flex items-center justify-center gap-1.5"
                  >
                    <span>Quote {selectedMachine.typeLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </button>
                </div>
              </div>
            </ScrollSlide>
          </div>

          {/* 3-Card Feature Strip (Desktop/Tablet only) */}
          <div className="hidden md:grid grid-cols-3 gap-4 mt-10">
            <motion.div
              initial={{ opacity: 0, x: -35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ type: "spring", stiffness: 100, damping: 16 }}
              whileHover={{ y: -5, scale: 1.015 }}
              className="bg-amber-400 rounded-2xl p-6 flex flex-col justify-between min-h-[145px] shadow-sm transition-shadow"
            >
              <Sliders className="w-6 h-6 text-neutral-950 stroke-[1.75]" />
              <div>
                <h3 className="font-display font-bold text-base text-neutral-950">
                  Hooks Up To 640 – 5000+
                </h3>
                <p className="text-xs text-neutral-900/80 mt-1">
                  Customizable TYPE - 1, TYPE - 2 & TYPE - 3 builds.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 16,
                delay: 0.08,
              }}
              whileHover={{ y: -5, scale: 1.015 }}
              className="relative rounded-2xl overflow-hidden min-h-[145px] bg-neutral-950 shadow-md group"
            >
              <MachineImage
                src="/type-2-cam-chain.jpg"
                alt="TYPE - 2 Cam With Chain Drive System"
                fallbackTitle="TYPE - 2"
                fit="cover"
                className="opacity-70 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/25" />
              <div className="relative z-10 h-full p-6 flex flex-col justify-between text-white">
                <Cog className="w-6 h-6 text-amber-400 stroke-[1.75]" />
                <div>
                  <h3 className="font-display font-bold text-base text-white">
                    500+ Machines Running
                  </h3>
                  <p className="text-xs text-neutral-200 mt-1">
                    Proven field performance across weaving hubs.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 35 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 16,
                delay: 0.16,
              }}
              whileHover={{ y: -5, scale: 1.015 }}
              className="bg-[#4A120D] rounded-2xl p-6 flex flex-col justify-between min-h-[145px] shadow-md transition-shadow text-white"
            >
              <ShieldCheck className="w-6 h-6 text-amber-400 stroke-[1.75]" />
              <div>
                <h3 className="font-display font-bold text-base text-white">
                  Precision. Performance. Perfection.
                </h3>
                <p className="text-xs text-amber-200/85 mt-1">
                  Sankari, Salem manufacturing precision since 2011.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </ScrollSectionBand>
  );
};
