"use client";

import React, { useState, useEffect } from "react";
import { X, MessageSquare, Mail, Cog } from "lucide-react";
import { DRIVE_SYSTEMS, JACQUARD_BUSINESS } from "@/data/jacquardData";

interface JacquardQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillMachine?: string;
}

export const JacquardQuoteModal: React.FC<JacquardQuoteModalProps> = ({
  isOpen,
  onClose,
  prefillMachine = "",
}) => {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [machine, setMachine] = useState(
    `${DRIVE_SYSTEMS[0].typeLabel}: ${DRIVE_SYSTEMS[0].title}`
  );
  const [hooks, setHooks] = useState("640 / 960 / 1536+ Custom");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (prefillMachine) {
      setMachine(prefillMachine);
      if (prefillMachine.includes("TYPE - 1")) {
        setHooks("1536+ Hooks (Up to 5000)");
      } else if (prefillMachine.includes("TYPE - 2")) {
        setHooks("960+ Hooks (Customizable)");
      } else if (prefillMachine.includes("TYPE - 3")) {
        setHooks("640+ Hooks (Customizable)");
      }
    }
  }, [prefillMachine]);

  if (!isOpen) return null;

  const buildMessage = () =>
    `Hello JACQUARD TECH,%0A%0A*Machine Quote Request*%0A- *Name:* ${name}%0A- *Phone:* ${phone}%0A- *Machine Model:* ${machine}%0A- *Hook Requirement:* ${hooks}%0A- *Notes:* ${
      notes || "Please share pricing & delivery details."
    }`;

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const waNumber = JACQUARD_BUSINESS.contacts[0].whatsappNumber;
    window.open(`https://wa.me/${waNumber}?text=${buildMessage()}`, "_blank");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-neutral-900 border border-amber-400/50 rounded-2xl shadow-2xl overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-neutral-950 p-5 border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400 text-neutral-950 flex items-center justify-center">
              <Cog className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Request Jacquard Quote
              </h3>
              <p className="text-xs text-amber-400">
                {JACQUARD_BUSINESS.name} • Sankari, Salem
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote modal"
            className="text-neutral-400 hover:text-white p-1.5 rounded-lg hover:bg-neutral-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleWhatsAppSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-neutral-300">
                Your Name *
              </label>
              <input
                type="text"
                required
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-neutral-950 text-white text-xs px-3.5 py-2.5 rounded-lg border border-neutral-800 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-neutral-300">
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 99651 05205"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-neutral-950 text-white text-xs px-3.5 py-2.5 rounded-lg border border-neutral-800 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="text-xs font-medium text-neutral-300">
                Drive System
              </label>
              <select
                value={machine}
                onChange={(e) => setMachine(e.target.value)}
                className="w-full bg-neutral-950 text-white text-xs px-3.5 py-2.5 rounded-lg border border-neutral-800 focus:border-amber-400 focus:outline-none"
              >
                {DRIVE_SYSTEMS.map((sys) => {
                  const label = `${sys.typeLabel}: ${sys.title}`;
                  return (
                    <option key={sys.id} value={label}>
                      {label}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-neutral-300">
                Hook Configuration
              </label>
              <input
                type="text"
                value={hooks}
                onChange={(e) => setHooks(e.target.value)}
                placeholder="640+ / 1536+ / Custom"
                className="w-full bg-neutral-950 text-white text-xs px-3.5 py-2.5 rounded-lg border border-neutral-800 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-neutral-300">
              Loom Type / Quantity / Notes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share your loom width, hook count, or delivery city..."
              className="w-full bg-neutral-950 text-white text-xs px-3.5 py-2.5 rounded-lg border border-neutral-800 focus:border-amber-400 focus:outline-none resize-none"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <button
              type="submit"
              className="flex-1 bg-amber-400 hover:bg-amber-300 text-neutral-950 font-display font-bold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Send on WhatsApp</span>
            </button>

            <a
              href={`mailto:${JACQUARD_BUSINESS.email}?subject=${encodeURIComponent(
                `Quote Request: ${machine}`
              )}`}
              className="bg-neutral-950 hover:bg-neutral-800 text-white border border-neutral-700 font-display font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
            >
              <Mail className="w-4 h-4 text-amber-400" />
              <span>Email Us</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
