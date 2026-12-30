"use client";

import React from "react";
import { motion } from "framer-motion";
import { JACQUARD_BUSINESS } from "@/data/jacquardData";

export const FloatingWhatsApp: React.FC = () => {
  const whatsappNumber = JACQUARD_BUSINESS.contacts[0].whatsappNumber;
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hello JACQUARD TECH, I would like to enquire about your Electronic Jacquard machines."
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with JACQUARD TECH on WhatsApp"
      title="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.4 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 group flex items-center gap-2.5"
    >
      {/* Desktop hover label pill */}
      <span className="hidden md:inline-block bg-neutral-950 text-white text-xs font-display font-semibold px-3.5 py-1.5 rounded-full shadow-lg border border-neutral-800 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 pointer-events-none">
        WhatsApp Us
      </span>

      <span className="relative flex items-center justify-center w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white shadow-[0_8px_28px_rgba(37,211,102,0.45)] transition-colors p-3.5">
        {/* Subtle pulse halo */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25 pointer-events-none" />

        {/* Official WhatsApp glyph SVG */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-7 h-7 relative z-10"
          aria-hidden="true"
        >
          <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.348.613 4.636 1.778 6.65L2.54 29.667l7.196-1.886A13.28 13.28 0 0 0 16.002 29.333C23.36 29.333 29.333 23.36 29.333 16S23.36 2.667 16.002 2.667zm0 24.222a10.88 10.88 0 0 1-5.545-1.518l-.397-.236-4.27 1.12 1.14-4.163-.259-.411A10.888 10.888 0 1 1 16.002 26.89zm5.968-8.15c-.327-.164-1.934-.954-2.234-1.063-.3-.109-.518-.164-.736.163-.218.328-.845 1.064-1.036 1.282-.191.218-.382.246-.709.082-.327-.164-1.38-.509-2.629-1.622-.972-.867-1.628-1.938-1.819-2.265-.191-.327-.02-.504.144-.667.147-.147.327-.382.491-.573.164-.191.218-.327.327-.545.109-.218.055-.409-.027-.573-.082-.164-.736-1.773-1.009-2.427-.265-.637-.535-.551-.736-.561l-.627-.011c-.218 0-.573.082-.873.409-.3.327-1.145 1.118-1.145 2.727s1.173 3.163 1.336 3.381c.164.218 2.309 3.527 5.595 4.945.782.338 1.392.54 1.868.691.785.25 1.5.215 2.065.131.63-.094 1.934-.791 2.207-1.555.273-.764.273-1.418.191-1.555-.082-.136-.3-.218-.627-.382z" />
        </svg>
      </span>
    </motion.a>
  );
};
