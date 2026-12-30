"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DRIVE_SYSTEMS } from "@/data/jacquardData";
import { MachineImage } from "@/components/jacquard/MachineImage";
import {
  ScrollSectionBand,
  ScrollWords,
  ScrollSlide,
} from "@/components/jacquard/ScrollMotion";

interface JacquardSpotlightProps {
  onOpenQuote: (machineName?: string) => void;
}

const WEAVING_APPLICATIONS = [
  {
    id: "silk-saree",
    label: "Silk & Zari Saree Weaving",
    spec: "TYPE - 1 • EIGHT CAM DRIVE (1536+ HOOKS)",
    desc: "High-speed performance with precision and durability for intricate saree motifs.",
    image: "/type-1-eight-cam.jpg",
  },
  {
    id: "versatile-chain",
    label: "Versatile Saree & Compact Looms",
    spec: "TYPE - 2 • CAM WITH CHAIN DRIVE (960+ HOOKS)",
    desc: "Ideal for versatile weaving needs with compact performance and smooth chain-cam shedding.",
    image: "/type-2-cam-chain.jpg",
  },
  {
    id: "gear-powerloom",
    label: "Heavy-Duty & Manual Looms",
    spec: "TYPE - 3 • GEAR DRIVE (640+ HOOKS)",
    desc: "Manual operation with robust build for consistent weaving results.",
    image: "/type-3-gear-drive.jpg",
  },
  {
    id: "wide-furnishing",
    label: "Wide Textiles & Custom Builds",
    spec: "AVAILABLE HOOKS UP TO 5000+",
    desc: "Custom configurations from 640, 960, 1536, 2048, 3072 up to 5000+ hooks.",
    image: "/type-1-eight-cam.jpg",
  },
];

export const JacquardSpotlight: React.FC<JacquardSpotlightProps> = ({
  onOpenQuote,
}) => {
  const [idx, setIdx] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const [appIdx, setAppIdx] = useState(0);
  const [appDir, setAppDir] = useState(1);

  const current = DRIVE_SYSTEMS[idx];
  const other = DRIVE_SYSTEMS[(idx + 1) % DRIVE_SYSTEMS.length];
  const activeApp = WEAVING_APPLICATIONS[appIdx];

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideDir(1);
      setIdx((prev) => (prev + 1) % DRIVE_SYSTEMS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const stepMachine = (dir: number) => {
    setSlideDir(dir);
    setIdx((prev) => (prev + dir + DRIVE_SYSTEMS.length) % DRIVE_SYSTEMS.length);
  };

  const selectApp = (nextAppIdx: number) => {
    setAppDir(nextAppIdx >= appIdx ? 1 : -1);
    setAppIdx(nextAppIdx);
  };

  const carouselVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 110 : -110,
      opacity: 0,
      scale: 0.94,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: { type: "spring" as const, stiffness: 120, damping: 18 },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -110 : 110,
      opacity: 0,
      scale: 0.94,
      transition: { duration: 0.25 },
    }),
  };

  return (
    <div className="w-full overflow-hidden">
      {/* 1. LIGHT CENTERPIECE MODEL SPOTLIGHT (Desktop/Tablet) */}
      <ScrollSectionBand direction="right" className="hidden md:block">
        <section className="relative bg-white py-16 sm:py-20 border-b border-neutral-200 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center mb-3">
              <ScrollSlide direction="up">
                <span className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#4A120D]">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  Our Jacquard Tech Solutions
                </span>
              </ScrollSlide>
            </div>

            <div className="relative flex items-center justify-center min-h-[320px]">
              <motion.button
                type="button"
                onClick={() => stepMachine(-1)}
                whileHover={{ opacity: 0.45, scale: 1.05 }}
                aria-label="Previous machine preview"
                className="hidden lg:block absolute -left-6 w-44 h-44 rounded-full overflow-hidden opacity-20 grayscale transition-all bg-neutral-950 p-3 border border-neutral-200"
              >
                <div className="relative w-full h-full">
                  <MachineImage
                    src={other.image}
                    alt={other.title}
                    fallbackTitle={other.fallbackTitle}
                  />
                </div>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => stepMachine(1)}
                whileHover={{ opacity: 0.45, scale: 1.05 }}
                aria-label="Next machine preview"
                className="hidden lg:block absolute -right-6 w-44 h-44 rounded-full overflow-hidden opacity-20 grayscale transition-all bg-neutral-950 p-3 border border-neutral-200"
              >
                <div className="relative w-full h-full">
                  <MachineImage
                    src={other.image}
                    alt={other.title}
                    fallbackTitle={other.fallbackTitle}
                  />
                </div>
              </motion.button>

              <AnimatePresence mode="wait" custom={slideDir}>
                <motion.div
                  key={current.id}
                  custom={slideDir}
                  initial={{ opacity: 0, x: slideDir > 0 ? 70 : -70 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: slideDir > 0 ? -70 : 70 }}
                  transition={{ duration: 0.38 }}
                  className="absolute inset-x-0 top-1/2 -translate-y-[80%] flex justify-center pointer-events-none select-none"
                >
                  <span className="font-display font-medium tracking-[-0.03em] text-[110px] lg:text-[138px] leading-none text-[#4A120D]/20">
                    {current.typeLabel}
                  </span>
                </motion.div>
              </AnimatePresence>

              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => stepMachine(-1)}
                aria-label="Previous machine"
                className="relative z-30 mr-10 w-10 h-10 rounded-full bg-white border border-neutral-300 shadow-sm flex items-center justify-center text-neutral-900 hover:bg-amber-400 hover:border-amber-400 transition-colors shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
              </motion.button>

              <div className="relative z-20 w-80 h-60 flex items-center justify-center">
                <AnimatePresence mode="wait" custom={slideDir}>
                  <motion.div
                    key={current.id}
                    custom={slideDir}
                    variants={carouselVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    whileHover={{ y: -4 }}
                    className="relative w-full h-full rounded-2xl bg-neutral-950 border border-neutral-200 shadow-2xl overflow-hidden p-3"
                  >
                    <MachineImage
                      src={current.image}
                      alt={`${current.typeLabel} ${current.title}`}
                      fallbackTitle={current.fallbackTitle}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => stepMachine(1)}
                aria-label="Next machine"
                className="relative z-30 ml-10 w-10 h-10 rounded-full bg-white border border-neutral-300 shadow-sm flex items-center justify-center text-neutral-900 hover:bg-amber-400 hover:border-amber-400 transition-colors shrink-0"
              >
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>

            <AnimatePresence mode="wait" custom={slideDir}>
              <motion.div
                key={current.id}
                custom={slideDir}
                initial={{ opacity: 0, x: slideDir > 0 ? 35 : -35 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: slideDir > 0 ? -35 : 35 }}
                transition={{ duration: 0.3 }}
                className="max-w-xl mx-auto text-center space-y-2.5 mt-5"
              >
                <div className="font-display font-bold text-xl text-neutral-950">
                  {current.typeLabel}: {current.title}
                </div>
                <div className="text-xs font-semibold text-[#4A120D]">
                  {current.hooks} • {current.hookNote}
                </div>
                <p className="text-sm text-neutral-600 leading-relaxed max-w-md mx-auto">
                  {current.subtitle}
                </p>

                <div className="pt-3 flex items-center justify-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    type="button"
                    onClick={() =>
                      onOpenQuote(`${current.typeLabel}: ${current.title}`)
                    }
                    className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-bold text-xs px-7 py-3 rounded-full shadow-sm transition-all"
                  >
                    Request Machine Quote
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.08, rotate: -12 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() =>
                      onOpenQuote(`${current.typeLabel}: ${current.title}`)
                    }
                    aria-label="Request quote"
                    className="w-10 h-10 rounded-full bg-[#4A120D] hover:bg-[#681A13] text-amber-400 flex items-center justify-center shadow-sm transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </section>
      </ScrollSectionBand>

      {/* 2. DEEP BROWN & CHARCOAL APPLICATIONS SPLIT (Desktop/Tablet only to avoid duplicating Catalog on mobile) */}
      <ScrollSectionBand direction="left" className="hidden md:block">
        <section className="bg-[#180705] text-white border-b border-[#4A120D]/60">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sliding Visual (Desktop) */}
            <div className="hidden lg:flex lg:col-span-6 relative min-h-[400px] bg-neutral-950 p-8 items-center justify-center overflow-hidden">
              <div className="relative w-full h-full min-h-[260px] rounded-xl overflow-hidden">
                <AnimatePresence mode="wait" custom={appDir}>
                  <motion.div
                    key={activeApp.id}
                    custom={appDir}
                    variants={carouselVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="relative w-full h-full"
                  >
                    <MachineImage
                      src={activeApp.image}
                      alt={activeApp.label}
                      fallbackTitle={activeApp.label}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right List with Rich Brown Surface */}
            <div className="lg:col-span-6 bg-gradient-to-br from-[#2F0906] via-[#1C0705] to-[#111317] px-4 sm:px-12 lg:px-16 py-8 sm:py-12 lg:py-16 flex flex-col justify-center">
              <div className="max-w-lg w-full mx-auto lg:mx-0">
                <ScrollSlide direction="left">
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-300/90 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span>Weaving Applications</span>
                  </div>
                </ScrollSlide>

                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight leading-tight mb-2">
                  <ScrollWords text="Built For Every Textile Loom" delay={0.25} />
                </h2>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeApp.id}
                    initial={{ opacity: 0, x: 14 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -14 }}
                    transition={{ duration: 0.22 }}
                    className="text-xs sm:text-sm text-neutral-300 mb-4 sm:mb-6"
                  >
                    {activeApp.desc}
                  </motion.p>
                </AnimatePresence>

                <div className="divide-y divide-white/10 border-t border-b border-white/10">
                  {WEAVING_APPLICATIONS.map((app, i) => {
                    const isActive = i === appIdx;
                    return (
                      <button
                        key={app.id}
                        type="button"
                        onMouseEnter={() => selectApp(i)}
                        onClick={() => selectApp(i)}
                        className={`relative w-full py-2.5 sm:py-3.5 px-3 flex items-center justify-between text-left transition-colors ${
                          isActive ? "bg-white/[0.06]" : "hover:bg-white/[0.03]"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="active-app-bar"
                            className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-amber-400 rounded-full"
                          />
                        )}
                        <div>
                          <span
                            className={`font-display text-xs sm:text-base block transition-colors ${
                              isActive
                                ? "text-white font-semibold"
                                : "text-neutral-300/80 font-normal"
                            }`}
                          >
                            {app.label}
                          </span>
                          <span className="text-[10px] text-amber-400 font-medium">
                            {app.spec}
                          </span>
                        </div>

                        <ArrowRight
                          className={`w-4 h-4 transition-all ${
                            isActive
                              ? "text-amber-400 translate-x-0 opacity-100"
                              : "text-neutral-500 -translate-x-2 opacity-0"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </ScrollSectionBand>
    </div>
  );
};
