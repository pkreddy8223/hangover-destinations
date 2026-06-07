"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import dynamic from "next/dynamic";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  StarIcon,
  Location01Icon,
  ChevronDownIcon,
  Calendar01Icon,
  ArrowRight01Icon,
  FallingStarIcon,
  StarsIcon,
} from "@hugeicons/core-free-icons";
import Link from "next/link";

const GlobeMapDynamic = dynamic(
  () => import("@/components/GlobeMap").then((mod) => mod.GlobeMap),
  { ssr: false }
);

const destinations = [
  { value: "coastal-forest-escape", label: "Gokarna, Dandeli & Murudeshwar" },
  { value: "manali-kasol-shimla", label: "Manali, Kasol & Shimla" },
  { value: "harishchandragad-kedareshwar", label: "Harishchandragad & Kedareshwar Trek" },
];

const months = [
  { value: "june-2026", label: "June 2026" },
  { value: "july-2026", label: "July 2026" },
  { value: "august-2026", label: "August 2026" },
  { value: "sept-2026", label: "September 2026" },
];

export function HeroSection() {
  const [destination, setDestination] = useState("coastal-forest-escape");
  const [month, setMonth] = useState("june-2026");
  const [plannerMessage, setPlannerMessage] = useState("");

  const [isDestOpen, setIsDestOpen] = useState(false);
  const [isWhenOpen, setIsWhenOpen] = useState(false);

  const destRef = useRef<HTMLDivElement>(null);
  const whenRef = useRef<HTMLDivElement>(null);

  // Click outside listener for dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (destRef.current && !destRef.current.contains(event.target as Node)) {
        setIsDestOpen(false);
      }
      if (whenRef.current && !whenRef.current.contains(event.target as Node)) {
        setIsWhenOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Close dropdowns on search
    setIsDestOpen(false);
    setIsWhenOpen(false);

    if (["coastal-forest-escape", "manali-kasol-shimla", "harishchandragad-kedareshwar"].includes(destination)) {
      const el = document.getElementById("packages");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      setPlannerMessage("This package is currently being crafted! Booking requests are open.");
      setTimeout(() => setPlannerMessage(""), 5000);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gray-950 pt-24 pb-12 sm:pt-28 sm:pb-16 md:pt-32 md:pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
      {/* Subtle ambient background glow */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A3D62]/30 via-gray-950 to-[#1D9E75]/10" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-[#1D9E75]/5 blur-3xl" />
        <div className="absolute bottom-1/3 left-1/4 w-80 h-80 rounded-full bg-[#0A3D62]/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          
          {/* Left Column: Typography, Trip Planner, Trust Badge */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left text-white">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              className="text-4xl sm:text-[3rem] md:text-[3.5rem] lg:text-[4.75rem] font-bold leading-[1.2] tracking-normal mb-4"
              style={{ fontFamily: "var(--font-chalisa)" }}
            >
              Wander without limits.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="max-w-2xl text-base sm:text-lg leading-relaxed text-white/80 mb-6"
            >
              Handcrafted travel experiences — from train tickets to tour guides, we
              handle everything so you can focus on making memories.
            </motion.p>

            {/* Quick Trip Planner */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="w-full max-w-2xl bg-white/10 backdrop-blur-md border border-white/20 p-4 sm:p-5 rounded-2xl shadow-2xl mb-4 sm:mb-6 relative"
            >
              <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-row gap-3 sm:gap-4 items-end">
                {/* Destination Custom Dropdown */}
                <div className="w-full lg:flex-1 min-w-0 flex flex-col gap-2 relative" ref={destRef}>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/70 flex items-center gap-1">
                    <HugeiconsIcon icon={Location01Icon} size={12} /> Destination
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setIsDestOpen(!isDestOpen);
                      setIsWhenOpen(false);
                    }}
                    className="w-full min-w-0 flex items-center justify-between bg-white/15 border border-white/20 text-white rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer text-left transition-all hover:bg-white/20"
                  >
                    <span className="truncate pr-2">
                      {destinations.find((d) => d.value === destination)?.label}
                    </span>
                    <HugeiconsIcon icon={ChevronDownIcon} size={16} className={`transition-transform duration-300 shrink-0 text-white/70 ${isDestOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isDestOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 right-0 mt-2 z-50 bg-[#0A3D62]/95 backdrop-blur-md border border-white/15 rounded-xl shadow-2xl overflow-hidden py-1"
                      >
                        {destinations.map((dest) => (
                          <button
                            key={dest.value}
                            type="button"
                            onClick={() => {
                              setDestination(dest.value);
                              setIsDestOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between text-white hover:bg-white/10 cursor-pointer ${
                              destination === dest.value ? "bg-white/15 font-semibold text-amber-300" : ""
                            }`}
                          >
                            <span>{dest.label}</span>
                            {destination === dest.value && <span className="text-amber-400 font-bold">✓</span>}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* When Custom Dropdown */}
                <div className="w-full lg:flex-1 min-w-0 flex flex-col gap-2 relative" ref={whenRef}>
                  <span className="text-xs font-semibold uppercase tracking-wider text-white/70 flex items-center gap-1">
                    <HugeiconsIcon icon={Calendar01Icon} size={12} /> When
                  </span>
                  
                  <button
                    type="button"
                    onClick={() => {
                      setIsWhenOpen(!isWhenOpen);
                      setIsDestOpen(false);
                    }}
                    className="w-full min-w-0 flex items-center justify-between bg-white/15 border border-white/20 text-white rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-white/50 cursor-pointer text-left transition-all hover:bg-white/20"
                  >
                    <span className="truncate pr-2">
                      {months.find((m) => m.value === month)?.label}
                    </span>
                    <HugeiconsIcon icon={ChevronDownIcon} size={16} className={`transition-transform duration-300 shrink-0 text-white/70 ${isWhenOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isWhenOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 right-0 mt-2 z-50 bg-[#0A3D62]/95 backdrop-blur-md border border-white/15 rounded-xl shadow-2xl overflow-hidden py-1"
                      >
                        {months.map((m) => (
                          <button
                            key={m.value}
                            type="button"
                            onClick={() => {
                               setMonth(m.value);
                              setIsWhenOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between text-white hover:bg-white/10 cursor-pointer ${
                              month === m.value ? "bg-white/15 font-semibold text-amber-300" : ""
                            }`}
                          >
                            <span>{m.label}</span>
                            {month === m.value && <span className="text-amber-400 font-bold">✓</span>}
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <button
                  type="submit"
                  className="w-full md:col-span-2 lg:w-auto bg-white hover:bg-gray-100 text-gray-900 font-bold px-6 py-2.5 sm:py-3.5 rounded-xl transition-all shadow-md text-sm shrink-0 flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                >
                  Search Trips <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
                </button>
              </form>

              {/* Toast / Message indicator */}
              <AnimatePresence>
                {plannerMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute -bottom-14 left-0 right-0 bg-amber-500 text-white text-xs font-semibold px-4 py-2.5 rounded-xl text-center shadow-lg border border-amber-400"
                  >
                    {plannerMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>


          </div>

          {/* Right Column: Interactive 3D Globe */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative w-full max-w-[440px] md:max-w-2xl lg:max-w-full aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
            >
              <GlobeMapDynamic />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
