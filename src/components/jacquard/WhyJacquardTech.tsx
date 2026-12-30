"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sliders,
  Award,
  Wrench,
  BadgeIndianRupee,
  ShieldCheck,
  Zap,
  Cog,
  Cpu,
  Grid,
  TrendingUp,
  Gauge,
  Hand,
} from "lucide-react";
import {
  JACQUARD_BUSINESS,
  WHY_JACQUARD_TECH,
  ELECTRONIC_JACQUARD_DETAILS,
  ENGINEERING_ADVANTAGES,
} from "@/data/jacquardData";
import { MachineImage } from "@/components/jacquard/MachineImage";
import {
  ScrollSectionBand,
  ScrollWords,
  ScrollSlide,
} from "@/components/jacquard/ScrollMotion";

export const WhyJacquardTech: React.FC = () => {
  const icons = [
    <Sliders key="sliders" className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-950" />,
    <Award key="award" className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-950" />,
    <Wrench key="wrench" className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-950" />,
    <BadgeIndianRupee key="price" className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-950" />,
  ];

  const detailIcons: Record<string, React.ReactNode> = {
    Cpu: <Cpu className="w-4 h-4 sm:w-5 sm:h-5 text-[#4A120D]" />,
    Grid: <Grid className="w-4 h-4 sm:w-5 sm:h-5 text-[#4A120D]" />,
    TrendingUp: <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-[#4A120D]" />,
    Award: <Award className="w-4 h-4 sm:w-5 sm:h-5 text-[#4A120D]" />,
  };

  const advantageIcons = [
    <Gauge key="spd" className="w-4 h-4 text-[#4A120D]" />,
    <Cog key="prc" className="w-4 h-4 text-[#4A120D]" />,
    <Zap key="pwr" className="w-4 h-4 text-[#4A120D]" />,
    <Hand key="usr" className="w-4 h-4 text-[#4A120D]" />,
    <Wrench key="mnt" className="w-4 h-4 text-[#4A120D]" />,
    <ShieldCheck key="dur" className="w-4 h-4 text-[#4A120D]" />,
  ];

  const commitmentCards = [
    {
      title: "Low Power Consumption",
      desc: "Optimized cam and gear kinematics minimize electrical load across 24/7 weaving shifts.",
      icon: Zap,
    },
    {
      title: "Easy Maintenance",
      desc: "Compact frame architecture and modular hook assemblies enable fast technician access.",
      icon: Wrench,
    },
    {
      title: "Long Life Durability",
      desc: "Heavy-duty machined steel shafts and precision bearings built for years of service.",
      icon: ShieldCheck,
    },
  ];

  const ribbonLoop = [
    ...JACQUARD_BUSINESS.highlightsRibbon,
    ...JACQUARD_BUSINESS.highlightsRibbon,
    ...JACQUARD_BUSINESS.highlightsRibbon,
  ];

  return (
    <>
      {/* Light Why Jacquard Tech & Electronic Jacquard Details (#about) */}
      <ScrollSectionBand direction="right">
        <section
          id="about"
          className="py-10 sm:py-20 bg-[#FAFAFA] border-b border-neutral-200 relative overflow-hidden"
        >
          {/* Continuous Sliding Highlights Marquee Ribbon in Rich Brown */}
          <div className="bg-[#2F0906] border-y-2 border-amber-400 py-2.5 sm:py-3.5 mb-8 sm:mb-12 overflow-hidden select-none">
            <motion.div
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              className="flex items-center gap-8 sm:gap-10 w-max"
            >
              {ribbonLoop.map((item, idx) => (
                <div
                  key={`${item}-${idx}`}
                  className="flex items-center gap-2 text-[11px] sm:text-xs font-display font-semibold uppercase tracking-wider text-amber-300 shrink-0"
                >
                  {item.includes("Power") ? (
                    <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  ) : item.includes("Engineering") ? (
                    <Cog className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  ) : (
                    <ShieldCheck className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                  )}
                  <span>{item}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10 sm:space-y-14">
            {/* Electronic Jacquard Details + Brochure Deep-Brown Advantages Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Deep Brown Engineering Advantages Card */}
              <div className="lg:col-span-5 bg-gradient-to-b from-[#4A120D] to-[#260705] text-white rounded-2xl p-5 sm:p-7 border border-amber-400/35 shadow-xl flex flex-col justify-between">
                <div>
                  <span className="inline-block bg-amber-400 text-neutral-950 font-display font-bold text-[10px] uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                    Performance Standards
                  </span>

                  <div className="space-y-3">
                    {ENGINEERING_ADVANTAGES.map((adv, idx) => (
                      <div
                        key={adv.title}
                        className="flex items-start gap-3 pb-2.5 border-b border-white/10 last:border-b-0 last:pb-0"
                      >
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                          {advantageIcons[idx]}
                        </div>
                        <div>
                          <h4 className="font-display font-bold text-xs sm:text-sm text-amber-300 uppercase tracking-wide">
                            {adv.title}
                          </h4>
                          <p className="text-[11px] sm:text-xs text-neutral-200 leading-snug">
                            {adv.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Electronic Jacquard Details (4 Pillars + Excellence Ribbon) */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
                <div className="space-y-2">
                  <ScrollSlide direction="left">
                    <div className="inline-flex items-center gap-2 bg-[#4A120D] text-white px-3.5 py-1 rounded-full text-[10px] font-display font-bold uppercase tracking-widest">
                      Electronic Jacquard Details
                    </div>
                  </ScrollSlide>
                  <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                    <ScrollWords
                      text="Built For Performance. Engineered For Excellence."
                      delay={0.26}
                    />
                  </h2>
                  <ScrollSlide direction="up" delay={0.1}>
                    <p className="text-xs sm:text-sm text-neutral-600">
                      Trusted by weaving mills since {JACQUARD_BUSINESS.sinceYear} across Sankari, Salem, and major textile hubs.
                    </p>
                  </ScrollSlide>
                </div>

                {/* 4 Electronic Jacquard Details Grid */}
                <div className="grid grid-cols-2 gap-3 sm:gap-4">
                  {ELECTRONIC_JACQUARD_DETAILS.map((detail, idx) => (
                    <motion.div
                      key={detail.title}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{ duration: 0.4, delay: idx * 0.06 }}
                      className="bg-white border border-neutral-200 hover:border-[#4A120D]/50 rounded-2xl p-4 sm:p-5 shadow-sm transition-colors"
                    >
                      <div className="w-9 h-9 rounded-full bg-amber-400/20 border border-amber-400/50 flex items-center justify-center mb-3">
                        {detailIcons[detail.icon]}
                      </div>
                      <h3 className="font-display font-bold text-xs sm:text-sm uppercase text-[#4A120D] mb-1">
                        {detail.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs text-neutral-600 leading-relaxed">
                        {detail.description}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Amber + Brown Slogan Strip */}
                <div className="bg-amber-400 text-neutral-950 font-display font-bold text-xs sm:text-sm tracking-wide uppercase px-5 py-3 rounded-xl flex items-center justify-between gap-2 shadow-sm">
                  <span>{JACQUARD_BUSINESS.excellenceSlogan}</span>
                  <span className="hidden sm:inline-block text-[#4A120D] font-black">
                    ///
                  </span>
                </div>
              </div>
            </div>

            {/* 4 Why Jacquard Tech Cards (2x2 on Mobile, 4-Col on Desktop) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
              {WHY_JACQUARD_TECH.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: false, amount: 0.15 }}
                  transition={{
                    type: "spring",
                    stiffness: 95,
                    damping: 16,
                    delay: idx * 0.06,
                  }}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white border border-neutral-200 hover:border-amber-400 rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 group"
                >
                  <div className="flex items-center justify-between mb-3 sm:mb-5">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-amber-400 flex items-center justify-center shadow-sm group-hover:rotate-6 transition-transform">
                      {icons[idx]}
                    </div>
                    <span className="font-mono text-[11px] sm:text-xs font-bold text-[#4A120D]/70 group-hover:text-[#4A120D]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="font-display text-sm sm:text-lg font-bold text-neutral-950 mb-1 sm:mb-2 leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-[11px] sm:text-sm text-neutral-600 leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ScrollSectionBand>

      {/* Dark Precision Commitment Block */}
      <ScrollSectionBand direction="left">
        <section className="relative bg-[#090A0D] text-white pt-10 sm:pt-20 pb-12 sm:pb-24 overflow-hidden">
          <div className="bg-industrial-grid absolute inset-0 opacity-45 pointer-events-none" />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-2xl mx-auto space-y-2 sm:space-y-3 mb-6 sm:mb-14">
              <ScrollSlide direction="up">
                <div className="inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.2em] text-amber-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                  <span>{JACQUARD_BUSINESS.heroTrio}</span>
                </div>
              </ScrollSlide>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold text-white tracking-tight">
                <ScrollWords
                  text="Robust Construction & Reliable Output"
                  className="justify-center"
                  delay={0.26}
                />
              </h2>

              <ScrollSlide direction="up" delay={0.1}>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  Precision machining, stable drive mechanics, and low-maintenance electronics for uninterrupted production.
                </p>
              </ScrollSlide>
            </div>

            <div className="relative pt-14 sm:pt-32">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-36 h-36 sm:w-[320px] sm:h-[320px] rounded-full pointer-events-none select-none z-0">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                  className="relative w-full h-full rounded-full overflow-hidden border border-amber-400/25 bg-neutral-950 p-4 sm:p-6 shadow-[0_0_80px_rgba(251,191,36,0.12)]"
                >
                  <MachineImage
                    src="/type-3-gear-drive.jpg"
                    alt="Gear Drive Architecture"
                    fallbackTitle="Gear Drive Core"
                    className="opacity-75"
                  />
                </motion.div>
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-5">
                {commitmentCards.map((card, idx) => {
                  const IconComp = card.icon;
                  return (
                    <motion.div
                      key={card.title}
                      initial={{ opacity: 0, y: 24, scale: 0.96 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: false, amount: 0.2 }}
                      transition={{
                        type: "spring",
                        stiffness: 95,
                        damping: 16,
                        delay: idx * 0.08,
                      }}
                      whileHover={{ y: -5, borderColor: "rgba(251,191,36,0.65)" }}
                      className="bg-[#1A0907]/90 backdrop-blur-md border border-[#681A13]/50 rounded-2xl p-4 sm:p-7 flex sm:block items-start gap-3.5 text-left sm:text-center shadow-2xl transition-colors group"
                    >
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/5 border border-white/10 group-hover:border-amber-400/60 flex items-center justify-center sm:mx-auto sm:mb-4 shrink-0 transition-colors">
                        <IconComp className="w-4 h-4 text-neutral-200 group-hover:text-amber-400 transition-colors" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-sm sm:text-lg text-white mb-1 sm:mb-2 group-hover:text-amber-400 transition-colors">
                          {card.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-neutral-300 leading-relaxed">
                          {card.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </ScrollSectionBand>
    </>
  );
};
