"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Clock01Icon, LockIcon } from "@hugeicons/core-free-icons";
import { packages } from "@/lib/packages";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const filterCategories = ["All", "beach", "forest", "temple"] as const;

export function PackagesSection() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredPackages = packages.filter((pkg) => {
    if (activeCategory === "All") return true;
    return pkg.categories.includes(activeCategory as any);
  });

  return (
    <section id="packages" className="bg-[#F7F4EE] py-24 relative overflow-hidden">
      {/* Subtle organic background decoration */}
      <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full bg-[#1D9E75]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-[#FAC775]/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-accent mb-2"
             style={{ color: "var(--accent)" }}>
            Handpicked Journeys
          </p>
          <h2
            className="text-3xl font-bold sm:text-4xl md:text-5xl text-[#0A3D62]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Our Packages
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Carefully curated travel experiences that take care of every detail —
            so you just show up and enjoy.
          </p>
        </motion.div>

        {/* Dynamic Category Filtering Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {filterCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`relative rounded-full px-5 py-2 text-sm font-semibold capitalize transition-colors duration-300 outline-none ${
                activeCategory === cat
                  ? "text-white"
                  : "text-[#0A3D62] hover:text-[#0A3D62] hover:bg-[#0A3D62]/5"
              }`}
            >
              {activeCategory === cat && (
                <motion.div
                  layoutId="activeCategoryPill"
                  className="absolute inset-0 rounded-full bg-accent"
                  style={{ backgroundColor: "var(--accent)" }}
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                />
              )}
              <span className="relative z-10">{cat === "All" ? "All Trips" : cat}</span>
            </button>
          ))}
        </div>

        {/* Dynamic Packages Grid */}
        <motion.div
          layout
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredPackages.map((pkg) =>
              pkg.active ? (
                <motion.div
                  key={pkg.slug}
                  layout
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{ duration: 0.4 }}
                  className="h-full"
                >
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="group flex flex-col h-full overflow-hidden rounded-2xl bg-white/50 backdrop-blur-md border border-white/40 hover:border-white/60 shadow-[0_4px_20px_-1px_rgba(10,61,98,0.06)] hover:shadow-[0_12px_30px_-5px_rgba(10,61,98,0.12)] hover:-translate-y-1.5 transition-all duration-500"
                    style={{
                      boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.45)"
                    }}
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden">
                      <Image
                        src={pkg.heroImage}
                        alt={pkg.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A3D62]/40 to-transparent" />
                      <div className="absolute bottom-3 left-4 flex items-center gap-2">
                        <span className="flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#0A3D62] shadow-sm">
                          <HugeiconsIcon icon={Clock01Icon} size={12} className="text-[#1D9E75]" /> {pkg.duration}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3
                        className="text-xl font-bold mb-1 text-[#0A3D62] group-hover:text-accent transition-colors"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {pkg.title}
                      </h3>
                      <p className="text-sm text-gray-500 mb-3">{pkg.subtitle}</p>
                      <p className="text-sm text-gray-600 leading-relaxed mb-6 flex-grow">
                        {pkg.shortDescription}
                      </p>
                      <div className="flex items-center justify-between mt-auto pt-4 border-t border-black/5">
                        <span
                          className="text-sm font-bold px-3 py-1.5 rounded-full shadow-[inset_0_1px_0_0_rgba(255,255,255,0.4),0_2px_4px_rgba(10,61,98,0.06)]"
                          style={{ backgroundColor: "var(--highlight)", color: "var(--foreground)" }}
                        >
                          {pkg.price}
                        </span>
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-[#1D9E75] transition-colors">
                          Explore{" "}
                          <HugeiconsIcon
                            icon={ArrowRight01Icon}
                            size={16}
                            className="transition-transform duration-300 group-hover:translate-x-1.5"
                          />
                        </span>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ) : (
                <motion.div
                  key={pkg.slug}
                  layout
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.9, y: 15 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#0A3D62]/15 bg-white/20 backdrop-blur-sm p-10 text-center h-full min-h-[380px]"
                >
                  <div className="mb-4 rounded-full bg-[#0A3D62]/5 p-4 text-[#0A3D62]/40">
                    <HugeiconsIcon icon={LockIcon} size={28} />
                  </div>
                  <h3
                    className="text-lg font-bold text-[#0A3D62]/50 mb-1"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {pkg.title}
                  </h3>
                  <p className="text-sm text-[#0A3D62]/40 max-w-[200px] mx-auto leading-relaxed">
                    {pkg.shortDescription}
                  </p>
                  <span className="mt-4 rounded-full bg-[#FAC775]/20 border border-[#FAC775]/40 px-4 py-1.5 text-xs font-semibold text-[#9E732D] uppercase tracking-wide">
                    Coming Soon
                  </span>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
