"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  PhoneCall,
  MessageSquare,
  Cog,
  Disc,
  Zap,
  Link2,
} from "lucide-react";
import { DRIVE_SYSTEMS, JACQUARD_BUSINESS, DriveSystem } from "@/data/jacquardData";
import {
  ScrollSectionBand,
  ScrollWords,
  ScrollSlide,
} from "@/components/jacquard/ScrollMotion";

interface ProductCatalogProps {
  onOpenQuote: (machineName?: string) => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onOpenQuote,
}) => {
  const [mobileTabIdx, setMobileTabIdx] = useState(0);
  const primaryWhatsapp = JACQUARD_BUSINESS.contacts[0].whatsappNumber;

  const renderMachineCard = (machine: DriveSystem, idx: number) => {
    const whatsappHref = `https://wa.me/${primaryWhatsapp}?text=${encodeURIComponent(
      machine.whatsappPrefill
    )}`;

    const renderIcon = () => {
      if (machine.id === "type-1") {
        return (
          <div className="flex items-center gap-0.5">
            <Disc
              className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 animate-spin"
              style={{ animationDuration: "4s" }}
            />
            <Disc
              className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-300 animate-spin"
              style={{
                animationDuration: "4s",
                animationDirection: "reverse",
              }}
            />
          </div>
        );
      }
      if (machine.id === "type-2") {
        return <Link2 className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400" />;
      }
      return (
        <Cog
          className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400 animate-spin"
          style={{ animationDuration: "6s" }}
        />
      );
    };

    return (
      <motion.article
        key={machine.id}
        initial={{ opacity: 0, x: idx === 0 ? -30 : idx === 2 ? 30 : 0, y: 18 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{
          type: "spring",
          stiffness: 95,
          damping: 18,
          delay: idx * 0.08,
        }}
        whileHover={{ y: -5 }}
        className="bg-white border border-neutral-200 hover:border-amber-400 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative overflow-hidden group"
      >
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#4A120D] via-amber-400 to-[#4A120D]" />

        <div>
          {/* Card Header */}
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="space-y-1.5">
              <span className="inline-block bg-amber-400 text-neutral-950 font-display font-bold text-[11px] uppercase tracking-wider px-3 py-1 rounded-full">
                {machine.typeLabel}
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-neutral-950 tracking-tight">
                {machine.title}
              </h3>
            </div>

            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-[#2F0906] flex items-center justify-center shrink-0 shadow-sm">
              {renderIcon()}
            </div>
          </div>

          {/* Hook Capacity Banner in Rich Brochure Brown */}
          <div className="bg-gradient-to-r from-[#2F0906] via-[#4A120D] to-[#2F0906] text-white rounded-xl p-3.5 mb-4 flex flex-wrap items-center justify-between gap-2 border-l-4 border-amber-400">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-amber-200/80 block">
                Hook Capacity
              </span>
              <span className="font-display text-xl font-bold text-amber-400">
                {machine.hooks}
              </span>
            </div>
            <span className="inline-flex items-center gap-1 bg-amber-400/15 border border-amber-400/40 text-amber-300 text-[11px] font-semibold px-2.5 py-1 rounded-full">
              <Zap className="w-3 h-3 text-amber-400" />
              Customizable
            </span>
          </div>

          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed mb-4">
            {machine.subtitle}
          </p>

          {/* Bulleted Feature List */}
          <ul className="space-y-2 mb-5">
            {machine.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-xs text-neutral-800"
              >
                <CheckCircle2 className="w-4 h-4 text-[#4A120D] shrink-0 mt-0.5" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Inquiry Actions */}
        <div className="pt-4 border-t border-neutral-100 flex flex-wrap gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-bold text-xs py-2.5 px-3 rounded-full transition-all flex items-center justify-center gap-1.5 shadow-sm whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>

          <a
            href={JACQUARD_BUSINESS.contacts[0].telHref}
            className="flex-1 bg-[#4A120D] hover:bg-[#681A13] text-white font-display font-semibold text-xs py-2.5 px-3 rounded-full transition-all flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() =>
              onOpenQuote(`${machine.typeLabel}: ${machine.title}`)
            }
            className="w-full bg-white hover:bg-neutral-100 text-neutral-950 font-display font-semibold text-xs py-2.5 px-4 rounded-full border border-neutral-300 transition-all"
          >
            Get Quote
          </button>
        </div>
      </motion.article>
    );
  };

  return (
    <ScrollSectionBand direction="right">
      <section
        id="machines"
        className="py-10 sm:py-20 bg-[#FAFAFA] border-b border-neutral-200 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Heading + Available Hooks Upto Strip from Brochure */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6 sm:mb-10">
            <div className="max-w-xl space-y-2">
              <ScrollSlide direction="left">
                <div className="inline-flex items-center gap-2 bg-[#4A120D] text-amber-300 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider">
                  <Cog
                    className="w-3.5 h-3.5 text-amber-400 animate-spin"
                    style={{ animationDuration: "8s" }}
                  />
                  <span>Our Jacquard Tech Solutions</span>
                </div>
              </ScrollSlide>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-neutral-950">
                <ScrollWords
                  text="TYPE - 1, TYPE - 2 & TYPE - 3 Drive Systems"
                  delay={0.26}
                />
              </h2>
              <ScrollSlide direction="up" delay={0.1}>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  Precision-built in Sankari, Salem with customizable hook capacities and low power consumption.
                </p>
              </ScrollSlide>
            </div>

            {/* Available Hooks Upto (From Brochure 2) */}
            <ScrollSlide direction="right" delay={0.12}>
              <div className="bg-white border border-[#4A120D]/25 rounded-2xl p-3.5 sm:p-4 shadow-sm">
                <div className="text-[10px] font-display font-bold uppercase tracking-widest text-[#4A120D] mb-2">
                  Available Hooks Up To :
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {JACQUARD_BUSINESS.availableHooks.map((hook) => (
                    <span
                      key={hook}
                      className="bg-amber-400 text-neutral-950 font-display font-bold text-xs px-2.5 py-1 rounded-md shadow-xs"
                    >
                      {hook}
                    </span>
                  ))}
                  <span className="text-xs font-semibold text-[#4A120D] pl-1">
                    etc.,
                  </span>
                </div>
              </div>
            </ScrollSlide>
          </div>

          {/* Mobile 3-Tab Switcher */}
          <div className="lg:hidden space-y-4">
            <div className="grid grid-cols-3 gap-1.5 bg-neutral-200/80 p-1 rounded-full">
              {DRIVE_SYSTEMS.map((sys, i) => (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setMobileTabIdx(i)}
                  className={`py-2 px-2 rounded-full text-[11px] font-display font-bold transition-all ${
                    mobileTabIdx === i
                      ? "bg-[#4A120D] text-amber-400 shadow-sm"
                      : "text-neutral-700"
                  }`}
                >
                  {sys.typeLabel}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={DRIVE_SYSTEMS[mobileTabIdx].id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.22 }}
              >
                {renderMachineCard(DRIVE_SYSTEMS[mobileTabIdx], mobileTabIdx)}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop 3-Column Grid */}
          <div className="hidden lg:grid grid-cols-3 gap-6">
            {DRIVE_SYSTEMS.map((machine, idx) =>
              renderMachineCard(machine, idx)
            )}
          </div>
        </div>
      </section>
    </ScrollSectionBand>
  );
};
