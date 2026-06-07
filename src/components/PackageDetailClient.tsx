"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Clock01Icon,
  Train01Icon,
  BedIcon,
  Car01Icon,
  UserCheck01Icon,
  RestaurantIcon,
  ArrowLeft01Icon,
  Location01Icon,
  CheckIcon,
  Shield01Icon
} from "@hugeicons/core-free-icons";
import { ImageGallery } from "@/components/ImageGallery";
import { Itinerary } from "@/components/Itinerary";
import type { PackageData } from "@/lib/packages";

const getInclusionIcon = (label: string) => {
  const norm = label.toLowerCase();
  if (norm.includes("train")) return Train01Icon;
  if (norm.includes("hotel") || norm.includes("homestay") || norm.includes("stay")) return BedIcon;
  if (norm.includes("vehicle") || norm.includes("car") || norm.includes("transfer") || norm.includes("transport")) return Car01Icon;
  if (norm.includes("guide") || norm.includes("captain")) return UserCheck01Icon;
  if (norm.includes("meal") || norm.includes("food") || norm.includes("breakfast") || norm.includes("dinner")) return RestaurantIcon;
  if (norm.includes("toll")) return Shield01Icon;
  if (norm.includes("sightseeing") || norm.includes("siteseeing")) return Location01Icon;
  return CheckIcon;
};

export function PackageDetailClient({ pkg }: { pkg: PackageData }) {
  const whatsappUrl = `https://wa.me/919490672887?text=Hi!%20I%27m%20interested%20in%20the%20${encodeURIComponent(pkg.title)}%20package.`;

  return (
    <div className="bg-[#F7F4EE]/40 min-h-screen pb-16">
      {/* Hero Banner Section */}
      <section className="relative h-[55vh] min-h-[380px] overflow-visible">
        <Image
          src={pkg.heroImage}
          alt={pkg.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-950/35 to-transparent" />

        {/* Hero Details Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pt-10 px-6 text-center text-white pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl flex flex-col items-center justify-center"
          >
            <Link
              href="/#packages"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-4 py-2 text-xs font-semibold text-white border border-white/20 hover:bg-white/25 active:scale-95 transition-all outline-none mb-6 pointer-events-auto"
            >
              <HugeiconsIcon icon={ArrowLeft01Icon} size={14} /> Back to Packages
            </Link>

            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 tracking-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {pkg.title}
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-white/80 font-medium tracking-wide uppercase">
              {pkg.subtitle}
            </p>
          </motion.div>
        </div>

        {/* Desktop floating highlight capsule bar */}
        <div className="absolute bottom-0 left-0 right-0 transform translate-y-1/2 z-20 px-6 hidden md:block">
          <div
            className="max-w-4xl mx-auto rounded-2xl bg-white/80 backdrop-blur-xl border border-white/60 p-5 shadow-lg shadow-[#0A3D62]/5 flex items-center justify-around text-center gap-6"
            style={{ boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.45)" }}
          >
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Duration</span>
              <span className="flex items-center gap-1.5 text-sm font-bold text-[#0A3D62]">
                <HugeiconsIcon icon={Clock01Icon} size={16} className="text-[#1D9E75]" /> {pkg.duration}
              </span>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Destinations</span>
              <span className="flex items-center gap-1.5 text-sm font-bold text-[#0A3D62]">
                <HugeiconsIcon icon={Location01Icon} size={16} className="text-[#1D9E75]" /> {pkg.subtitle}
              </span>
            </div>
            <div className="h-8 w-px bg-gray-200" />
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">Pricing</span>
              <span className="inline-block rounded-full bg-[#FAC775]/25 border border-[#FAC775]/40 px-3.5 py-1 text-xs font-bold text-[#9E732D]">
                {pkg.price}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile highlight inline capsule bar (sits right below Hero on small viewports) */}
      <div className="px-6 mt-6 md:hidden">
        <div
          className="rounded-xl bg-white/70 backdrop-blur-md border border-white p-4 shadow-sm flex flex-col gap-3.5 text-center"
        >
          <div className="flex items-center justify-between border-b border-black/5 pb-2.5">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Duration</span>
            <span className="flex items-center gap-1 text-sm font-bold text-[#0A3D62]">
              <HugeiconsIcon icon={Clock01Icon} size={14} className="text-[#1D9E75]" /> {pkg.duration}
            </span>
          </div>
          <div className="flex items-center justify-between border-b border-black/5 pb-2.5">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Destinations</span>
            <span className="flex items-center gap-1 text-sm text-right font-bold text-[#0A3D62]">
              <HugeiconsIcon icon={Location01Icon} size={14} className="text-[#1D9E75] inline shrink-0 mr-1" /> {pkg.subtitle}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Pricing</span>
            <span className="rounded-full bg-[#FAC775]/20 border border-[#FAC775]/40 px-3 py-1 text-xs font-bold text-[#9E732D]">
              {pkg.price}
            </span>
          </div>
        </div>
      </div>

      {/* Main Two-Column Layout Grid */}
      <div className="mx-auto max-w-6xl px-6 pt-10 md:pt-20">
        <div className="grid gap-8 lg:grid-cols-3 items-start">

          {/* Left Column - Overview, Inclusions, Gallery (2/3 width) */}
          <div className="lg:col-span-2 space-y-12 order-2 lg:order-1">

            {/* Overview Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white/75 backdrop-blur-md border border-white/60 p-6 md:p-8 shadow-[0_4px_24px_rgba(10,61,98,0.03)]"
            >
              <h2 className="text-xl font-bold text-[#0A3D62] mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                Trip Overview
              </h2>
              <p className="text-gray-600 leading-relaxed font-medium text-base sm:text-lg">
                {pkg.shortDescription}
              </p>
            </motion.div>

            {/* Inclusions Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white/75 backdrop-blur-md border border-white/60 p-6 md:p-8 shadow-[0_4px_24px_rgba(10,61,98,0.03)]"
            >
              <h2 className="text-xl font-bold text-[#0A3D62] mb-6" style={{ fontFamily: "var(--font-heading)" }}>
                What&apos;s Included in Your Package
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {pkg.inclusions.map((label) => {
                  const Icon = getInclusionIcon(label);
                  return (
                    <div
                      key={label}
                      className="flex flex-col items-center gap-2 rounded-xl bg-white/90 p-4 border border-[#0A3D62]/5 shadow-sm text-center"
                    >
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-[#1D9E75]"
                      >
                        <HugeiconsIcon icon={Icon} size={20} />
                      </div>
                      <span className="text-xs font-semibold text-gray-700 leading-snug">{label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Photo Gallery Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white/75 backdrop-blur-md border border-white/60 p-6 md:p-8 shadow-[0_4px_24px_rgba(10,61,98,0.03)]"
            >
              <div className="mb-6 flex items-center justify-between border-b border-black/5 pb-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#1D9E75]">Glimpses</span>
                  <h2 className="text-xl font-bold text-[#0A3D62]" style={{ fontFamily: "var(--font-heading)" }}>
                    Photo Gallery
                  </h2>
                </div>
              </div>
              <ImageGallery images={pkg.images} alt={pkg.title} />
            </motion.div>

          </div>

          {/* Right Column - Sticky Quick Inquire / Booking Widget (1/3 width) */}
          <div className="lg:col-span-1 lg:sticky lg:top-28 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl bg-white border border-[#0A3D62]/10 p-6 md:p-8 shadow-[0_12px_40px_rgba(10,61,98,0.08)] flex flex-col gap-6"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">All-Inclusive Price</span>
                <div className="flex items-baseline gap-2 mt-1.5">
                  <span className="text-3xl font-extrabold text-[#0A3D62] tracking-tight">{pkg.price}</span>
                  <span className="text-xs text-gray-500 font-semibold">/ person</span>
                </div>
              </div>

              <div className="h-px bg-gray-200" />

              <div className="space-y-4">
                <span className="block text-xs font-bold text-[#0A3D62] uppercase tracking-wide">Key Features</span>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2.5 text-sm font-medium text-gray-600">
                    <HugeiconsIcon icon={CheckIcon} size={16} className="text-[#1D9E75] shrink-0 mt-0.5" />
                    <span>Instant WhatsApp reservation Support</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm font-medium text-gray-600">
                    <HugeiconsIcon icon={CheckIcon} size={16} className="text-[#1D9E75] shrink-0 mt-0.5" />
                    <span>100% Customizable itineraries</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm font-medium text-gray-600">
                    <HugeiconsIcon icon={CheckIcon} size={16} className="text-[#1D9E75] shrink-0 mt-0.5" />
                    <span>All-inclusive transport & vehicle guide</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-3 mt-2">
                {/* Custom Branded WhatsApp Inquiry */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] py-3.5 text-sm font-bold text-white transition-all duration-300 md:hover:scale-[1.02] active:scale-95 shadow-lg shadow-green-500/15 cursor-pointer text-center text-wrap px-2"
                >
                  <img src="/images/whatsapp-icon.png" alt="WhatsApp" className="h-[18px] w-[18px] object-contain shrink-0" /> Inquire via WhatsApp
                </a>

                {/* Submit Form Anchor */}
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#0A3D62]/10 py-3.5 text-sm font-bold text-[#0A3D62] md:hover:bg-[#F7F4EE] active:scale-95 transition-all text-center"
                >
                  Book Online Form
                </Link>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-gray-400 text-center uppercase tracking-wide">
                <HugeiconsIcon icon={Shield01Icon} size={14} className="text-[#1D9E75]" /> Secure Booking Verification
              </div>
            </motion.div>
          </div>

        </div>

        {/* Full-width Timeline Itinerary below the main overview */}
        <Itinerary days={pkg.itinerary} itineraryBgImage={pkg.heroImage || pkg.images[0]} />
      </div>
    </div>
  );
}
