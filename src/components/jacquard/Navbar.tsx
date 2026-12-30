"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, PhoneCall, ArrowRight } from "lucide-react";
import { JACQUARD_BUSINESS } from "@/data/jacquardData";

interface NavbarProps {
  onOpenQuote: (machineName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenQuote }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Machines", href: "#machines" },
    { label: "Gallery", href: "#gallery" },
    { label: "Why Us", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md border-b border-neutral-200 shadow-sm py-2.5"
          : "bg-white border-b border-neutral-200 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* JT Monogram Badge + Brand Name */}
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <div className="w-10 h-10 rounded-full bg-[#2F0906] border-2 border-amber-400 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <span className="font-display font-extrabold text-sm tracking-tighter">
              <span className="text-amber-400">J</span>
              <span className="text-white">T</span>
            </span>
          </div>
          <div className="leading-tight">
            <span className="font-display text-base sm:text-lg font-bold tracking-tight text-neutral-950 block">
              {JACQUARD_BUSINESS.name}
            </span>
            <span className="text-[10px] sm:text-[11px] text-neutral-500 font-medium tracking-wide block">
              {JACQUARD_BUSINESS.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3.5 py-2 text-xs font-medium text-neutral-600 hover:text-neutral-950 hover:bg-neutral-100 rounded-full transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden sm:flex items-center gap-2.5 shrink-0">
          <a
            href={JACQUARD_BUSINESS.contacts[0].telHref}
            className="hidden lg:inline-flex items-center gap-1.5 text-xs font-medium text-neutral-700 hover:text-neutral-950 px-3 py-2 rounded-full transition-colors"
          >
            <PhoneCall className="w-3.5 h-3.5 text-amber-500" />
            <span>{JACQUARD_BUSINESS.contacts[0].displayPhone}</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-bold text-xs px-5 py-2.5 rounded-full shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>Get Quote</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="bg-amber-400 text-neutral-950 font-display font-bold text-xs px-3.5 py-1.5 rounded-full sm:hidden"
          >
            Get Quote
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            className="p-2 rounded-full bg-neutral-100 border border-neutral-200 text-neutral-800 hover:text-neutral-950"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-neutral-200 mt-2 px-4 py-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs font-medium text-neutral-800 hover:text-neutral-950 bg-neutral-100 px-3 py-2.5 rounded-xl text-center"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={JACQUARD_BUSINESS.contacts[0].telHref}
            className="w-full flex items-center justify-center gap-2 text-xs font-semibold text-neutral-950 bg-amber-400 py-2.5 rounded-full"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Call {JACQUARD_BUSINESS.contacts[0].displayPhone}</span>
          </a>
        </div>
      )}
    </header>
  );
};
