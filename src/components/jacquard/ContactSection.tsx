"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  PhoneCall,
  Mail,
  Clock,
  ExternalLink,
  MessageSquare,
  Star,
} from "lucide-react";
import { JACQUARD_BUSINESS } from "@/data/jacquardData";
import {
  ScrollSectionBand,
  ScrollWords,
  ScrollSlide,
} from "@/components/jacquard/ScrollMotion";

interface ContactSectionProps {
  onOpenQuote: (machineName?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenQuote,
}) => {
  return (
    <ScrollSectionBand direction="right">
      <section
        id="contact"
        className="py-10 sm:py-20 bg-white border-b border-neutral-200 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Heading */}
          <div className="max-w-2xl space-y-1.5 sm:space-y-2 mb-6 sm:mb-10">
            <ScrollSlide direction="left">
              <div className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Location & Direct Contacts</span>
              </div>
            </ScrollSlide>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-neutral-950">
              <ScrollWords text="Connect With Jacquard Tech" delay={0.26} />
            </h2>
            <ScrollSlide direction="up" delay={0.1}>
              <p className="text-xs sm:text-sm text-neutral-600">
                Reach our Sankari, Salem facility directly by phone, WhatsApp, or email for machine specifications and custom hook pricing.
              </p>
            </ScrollSlide>
          </div>

          {/* Two-Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8">
            {/* Left Column */}
            <ScrollSlide direction="left" className="lg:col-span-7 space-y-4">
              {/* Address Card */}
              <div className="bg-[#FAFAFA] border border-neutral-200 rounded-2xl p-4 sm:p-6 space-y-3 sm:space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-950" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-neutral-950">
                      Manufacturing Facility Address
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed mt-0.5">
                      {JACQUARD_BUSINESS.address}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <a
                    href={JACQUARD_BUSINESS.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-bold text-xs px-4 py-2 rounded-full transition-colors shadow-sm"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onOpenQuote()}
                    className="inline-flex items-center gap-1.5 bg-[#4A120D] hover:bg-[#681A13] text-white font-display font-semibold text-xs px-4 py-2 rounded-full transition-colors"
                  >
                    <span>Request Quote</span>
                  </button>
                </div>
              </div>

              {/* Clickable Phone Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {JACQUARD_BUSINESS.contacts.map((person) => (
                  <div
                    key={person.displayPhone}
                    className="bg-[#FAFAFA] border border-neutral-200 hover:border-amber-400 rounded-2xl p-4 sm:p-5 transition-all space-y-2.5"
                  >
                    <div>
                      <h4 className="font-display text-sm sm:text-base font-bold text-neutral-950">
                        {person.name}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-neutral-500">
                        {person.role}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={person.telHref}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#4A120D] hover:bg-amber-400 text-white hover:text-neutral-950 font-display font-bold text-xs py-2 px-3 rounded-full transition-colors"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-amber-400" />
                        <span>{person.displayPhone}</span>
                      </a>

                      <a
                        href={`https://wa.me/${person.whatsappNumber}?text=${encodeURIComponent(
                          "Hello JACQUARD TECH, I would like information on your Electronic Jacquard machines."
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${person.name}`}
                        className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-500 text-white p-2 rounded-full transition-colors"
                      >
                        <MessageSquare className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Email Card */}
              <a
                href={`mailto:${JACQUARD_BUSINESS.email}`}
                className="flex items-center justify-between bg-[#FAFAFA] border border-neutral-200 hover:border-amber-400 rounded-2xl p-4 sm:p-5 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-400 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-950" />
                  </div>
                  <div>
                    <span className="text-[11px] sm:text-xs text-neutral-500 block">
                      Official Email
                    </span>
                    <span className="font-display text-sm sm:text-base font-bold text-neutral-950 group-hover:text-amber-600 transition-colors">
                      {JACQUARD_BUSINESS.email}
                    </span>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-neutral-950 transition-colors" />
              </a>
            </ScrollSlide>

            {/* Right Column: Business Hours Table in Rich Brown-Charcoal */}
            <ScrollSlide direction="right" delay={0.08} className="lg:col-span-5">
              <div className="bg-gradient-to-b from-[#2F0906] to-neutral-950 text-white rounded-2xl p-5 sm:p-8 h-full flex flex-col justify-between shadow-xl border border-[#681A13]/40">
                <div>
                  <div className="flex items-center gap-3 mb-4 sm:mb-6">
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-400 flex items-center justify-center">
                      <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-neutral-950" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                        Business Hours
                      </h3>
                      <p className="text-[11px] sm:text-xs text-neutral-400">
                        Sankari, Salem District • IST
                      </p>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-xl border border-neutral-800">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-neutral-900 text-[11px] sm:text-xs uppercase text-neutral-400">
                        <tr>
                          <th className="py-2.5 sm:py-3 px-3.5 sm:px-4 font-semibold">
                            Day
                          </th>
                          <th className="py-2.5 sm:py-3 px-3.5 sm:px-4 font-semibold text-right">
                            Hours
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-800">
                        {JACQUARD_BUSINESS.hours.map((row) => (
                          <tr key={row.day} className="bg-neutral-950">
                            <td className="py-2.5 sm:py-3.5 px-3.5 sm:px-4 font-medium text-white">
                              {row.day}
                            </td>
                            <td
                              className={`py-2.5 sm:py-3.5 px-3.5 sm:px-4 text-right font-semibold ${
                                row.open ? "text-amber-400" : "text-red-400"
                              }`}
                            >
                              {row.time}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-4 sm:mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
                  <span className="flex items-center gap-1 text-amber-400 font-semibold">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    {JACQUARD_BUSINESS.rating} / 5 Rating
                  </span>
                  <span>{JACQUARD_BUSINESS.reviewCount}</span>
                </div>
              </div>
            </ScrollSlide>
          </div>

          {/* Warm Amber Banner Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ type: "spring", stiffness: 95, damping: 16 }}
            className="mt-8 sm:mt-12 bg-amber-400 rounded-2xl p-5 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-sm"
          >
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-neutral-900">
                <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-neutral-950 text-neutral-950" />
                <span>
                  {JACQUARD_BUSINESS.rating} / 5 ({JACQUARD_BUSINESS.reviewCount}) •{" "}
                  {JACQUARD_BUSINESS.machinesRunning} Machines Running
                </span>
              </div>
              <h3 className="font-display text-base sm:text-2xl font-bold text-neutral-950">
                <ScrollWords text={JACQUARD_BUSINESS.closingSlogan} />
              </h3>
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="bg-neutral-950 hover:bg-neutral-800 text-white font-display font-bold text-xs px-6 py-3 rounded-full shrink-0 transition-colors"
            >
              Get Machine Quote
            </button>
          </motion.div>
        </div>
      </section>
    </ScrollSectionBand>
  );
};
