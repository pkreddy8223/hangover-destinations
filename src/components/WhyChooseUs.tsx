"use client";

import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  PackageIcon,
  UserCheck01Icon,
  RestaurantIcon,
  UserGroupIcon,
  BadgeIndianRupeeIcon,
} from "@hugeicons/core-free-icons";

const features = [
  {
    icon: PackageIcon,
    title: "All-Inclusive Packages",
    description:
      "Train tickets, hotel accommodation, sight-seeing vehicles, and excursions — all sorted. Just pack your bags.",
  },
  {
    icon: UserCheck01Icon,
    title: "Personal Travel Guide",
    description:
      "A dedicated local guide accompanies you throughout the journey, ensuring you never miss a hidden gem.",
  },
  {
    icon: RestaurantIcon,
    title: "Flexible Dining",
    description:
      "Choose your meals your way — we keep food flexible so every traveler's palate is happy.",
  },
  {
    icon: UserGroupIcon,
    title: "Group & Family Friendly",
    description:
      "Designed for stress-free travel, whether you're solo, a couple, or a large family group.",
  },
  {
    icon: BadgeIndianRupeeIcon,
    title: "Transparent Pricing",
    description:
      "What you see is what you pay. No hidden costs, no last-minute surprises, fully honest rates.",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-[#F7F4EE] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#1D9E75]/3 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p
            className="text-sm font-medium uppercase tracking-widest mb-2"
            style={{ color: "var(--accent)" }}
          >
            The Hangover Destinations Difference
          </p>
          <h2
            className="text-3xl font-bold sm:text-4xl md:text-5xl text-[#0A3D62]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Why Travel With Us
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            We obsess over every detail so you can obsess over the views.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, index) => {
            const isLarge = index === 0;
            return (
              <motion.div
                key={feature.title}
                variants={cardVariants}
                className={`group rounded-3xl bg-white/55 backdrop-blur-md border border-white/40 p-8 shadow-[0_4px_20px_-1px_rgba(10,61,98,0.04)] hover:shadow-[0_12px_28px_-5px_rgba(10,61,98,0.1)] transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                  isLarge ? "lg:col-span-2 lg:flex-row gap-8 items-start" : "lg:col-span-1"
                }`}
                style={{
                  boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.45)"
                }}
              >
                <div className="flex-1 flex flex-col h-full justify-between">
                  <div>
                    <div
                      className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl transition-all duration-300 bg-[#D1F2E5]"
                      style={{ backgroundColor: "var(--accent-light)" }}
                    >
                      <HugeiconsIcon
                        icon={feature.icon}
                        size={28}
                        className="transition-transform duration-500 ease-out group-hover:scale-110 group-hover:rotate-12"
                        style={{ color: "var(--accent)" }}
                      />
                    </div>
                    <h3
                      className="text-xl font-bold mb-2 text-[#0A3D62]"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>

                {isLarge && (
                  <div className="hidden sm:flex flex-col gap-2.5 bg-[#F7F4EE]/50 border border-white/50 rounded-2xl p-5 w-64 mt-4 lg:mt-0 shadow-sm pointer-events-none">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#0A3D62]/40 mb-1">
                      What&apos;s Covered
                    </span>
                    {[
                      "Train & Transit Bookings",
                      "Handpicked Stays & Hotels",
                      "Experienced Driver & Cab",
                      "Daily Guided Excursions",
                    ].map((inc, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#0A3D62]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#1D9E75]" style={{ backgroundColor: "var(--accent)" }} />
                        {inc}
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
