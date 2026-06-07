"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Location01Icon, Sun01Icon, PineTreeIcon, LandmarkIcon } from "@hugeicons/core-free-icons";
import type { ItineraryDay } from "@/lib/packages";
import type { ThemeName } from "@/lib/themes";

const themeIcons: Record<ThemeName, any> = {
  global: Sun01Icon,
  beach: Sun01Icon,
  forest: PineTreeIcon,
  temple: LandmarkIcon,
};

const themeLabels: Record<ThemeName, string> = {
  global: "Explore",
  beach: "Beach Adventure",
  forest: "Jungle Trek & Rafting",
  temple: "Temple Visit",
};

// Activity-specific color system for premium aesthetics
const themeStyles: Record<ThemeName, { bg: string; text: string; badge: string; border: string }> = {
  global: {
    bg: "bg-[#1D9E75]", // Brand Tropical Teal
    text: "text-[#1D9E75]",
    badge: "bg-[#1D9E75]/10 text-[#1D9E75]",
    border: "border-[#1D9E75]/20",
  },
  beach: {
    bg: "bg-blue-600",
    text: "text-blue-600",
    badge: "bg-blue-50 text-blue-600",
    border: "border-blue-100",
  },
  forest: {
    bg: "bg-emerald-600",
    text: "text-emerald-600",
    badge: "bg-emerald-50 text-emerald-600",
    border: "border-emerald-100",
  },
  temple: {
    bg: "bg-amber-500",
    text: "text-amber-600",
    badge: "bg-amber-50 text-amber-600",
    border: "border-amber-100",
  },
};

function StarNode() {
  return (
    <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#FAC775] text-gray-900 shadow-[0_0_15px_rgba(250,199,117,0.8)] border-2 border-white transition-all duration-300 hover:scale-125 z-20">
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4 text-amber-950"
      >
        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
      </svg>
    </div>
  );
}

function ItineraryCard({ day, style }: { day: ItineraryDay; style: typeof themeStyles[ThemeName] }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="relative rounded-2xl bg-black/45 backdrop-blur-md border border-white/10 p-5 md:p-6 shadow-[0_4px_30px_rgba(0,0,0,0.3)] hover:border-white/20 hover:bg-black/50 transition-all duration-300 max-w-md w-full text-left"
    >
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 bg-[#FAC775] text-amber-950 rounded-md">
          Day {day.day}
        </span>
        <span className={`text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border ${style.badge} ${style.border}`}>
          {themeLabels[day.theme] || themeLabels.global}
        </span>
      </div>

      <h3
        className="text-lg md:text-xl font-bold text-white mb-1 tracking-wide"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        {day.title}
      </h3>
      
      <p className="flex items-center gap-1 text-xs font-semibold text-white/50 mb-3">
        <HugeiconsIcon icon={Location01Icon} size={12} className="text-[#FAC775]" /> {day.location}
      </p>

      {/* Normal default highly readable body font (var(--font-inter)) */}
      <p className="text-sm md:text-base text-stone-200 leading-relaxed font-medium">
        {day.description}
      </p>
    </motion.div>
  );
}

interface ItineraryProps {
  days: ItineraryDay[];
  itineraryBgImage?: string;
}

export function Itinerary({ days, itineraryBgImage }: ItineraryProps) {
  return (
    <section className="py-20 bg-[#F7F4EE]/50 rounded-3xl border border-[#0A3D62]/5 mt-16 relative overflow-hidden">
      {/* Single Large Background Image covering the entire itinerary */}
      {itineraryBgImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={itineraryBgImage}
            alt="Itinerary Background Backdrop"
            className="w-full h-full object-cover filter brightness-[0.45] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-black/45 to-stone-950/80 z-[1]" />
        </div>
      )}

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 text-center px-4 relative z-10"
      >
        <p
          className="text-sm font-medium uppercase tracking-widest mb-2"
          style={{ color: "#FAC775" }}
        >
          Day by Day
        </p>
        <h2
          className="text-3xl font-bold sm:text-4xl text-white"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Detailed Itinerary
        </h2>
      </motion.div>

      {/* Timeline List Wrapper */}
      <div className="w-full relative z-10 max-w-5xl mx-auto pl-0 pr-4 md:px-8">
        
        {/* Single straight dashed line connecting all stars: centered on desktop, left-aligned on mobile */}
        <div className="absolute left-[30px] md:left-1/2 top-10 bottom-10 w-0 border-l-2 border-dashed border-[#FAC775]/40 -translate-x-1/2 z-0" />

        <div className="space-y-4 relative z-10">
          {days.map((day, i) => {
            const style = themeStyles[day.theme] || themeStyles.global;
            const isEven = i % 2 === 0;

            return (
              <div key={day.day} className="relative w-full border-none">
                
                {/* DESKTOP ROW LAYOUT (md and up) */}
                <div className="hidden md:grid md:grid-cols-[1fr_120px_1fr] items-center w-full min-h-[160px]">
                  {/* Left Column Card */}
                  <div className="w-full flex justify-end pr-8">
                    {!isEven && <ItineraryCard day={day} style={style} />}
                  </div>

                  {/* Center Column with Star Milestone */}
                  <div className="relative w-[120px] self-stretch flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0, rotate: -30 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                    >
                      <StarNode />
                    </motion.div>
                  </div>

                  {/* Right Column Card */}
                  <div className="w-full flex justify-start pl-8">
                    {isEven && <ItineraryCard day={day} style={style} />}
                  </div>
                </div>

                {/* MOBILE ROW LAYOUT (less than md) */}
                <div className="grid grid-cols-[60px_1fr] items-center w-full py-6 md:hidden">
                  {/* Left Column with Star Milestone */}
                  <div className="relative w-[60px] self-stretch flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0, rotate: -30 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true, margin: "-30px" }}
                      transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.05 }}
                    >
                      <StarNode />
                    </motion.div>
                  </div>

                  {/* Right Column Card */}
                  <div className="w-full pr-2">
                    <ItineraryCard day={day} style={style} />
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
