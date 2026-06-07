"use client";

import { useState, type FormEvent, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { SentIcon, BadgeCheckIcon, ChevronDownIcon, Calendar01Icon, PlusSignIcon, MinusSignIcon } from "@hugeicons/core-free-icons";

const WHATSAPP_URL =
  "https://wa.me/919490672887?text=Hi%20Hangover%20Destinations!%20I%20would%20like%20to%20plan%20a%20custom%20trip.";

const packageOptions = [
  { slug: "coastal-forest-escape", title: "Coastal & Forest Escape", subtitle: "Gokarna · Dandeli · Murudeshwar" },
  { slug: "manali-kasol-shimla", title: "Manali, Kasol & Shimla", subtitle: "Kasol · Manali · Kullu · Shimla" },
  { slug: "harishchandragad-kedareshwar", title: "Harishchandragad & Kedareshwar Trek", subtitle: "Kalu Waterfalls · Harishchandragad" },
  { slug: "custom", title: "Custom Tailored Journey", subtitle: "Create your own dream itinerary" },
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("coastal-forest-escape");
  const [travelDate, setTravelDate] = useState("");
  const [travelers, setTravelers] = useState(2);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName("");
      setEmail("");
      setSelectedPackage("coastal-forest-escape");
      setTravelDate("");
      setTravelers(2);
      setMessage("");
    }, 4000);
  }

  return (
    <section id="contact" className="py-24 bg-[#F7F4EE] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-[#FAC775]/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-96 h-96 rounded-full bg-[#1D9E75]/5 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 relative z-10">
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
            Let&apos;s Plan Your Trip
          </p>
          <h2
            className="text-3xl font-bold sm:text-4xl md:text-5xl text-[#0A3D62]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Get In Touch
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Let us know your preferences. Fill out our custom booking planner below, or connect with our support agents instantly via WhatsApp.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch w-full max-w-full"
        >
          {/* Booking Planner Card — 3 cols */}
          <div className="lg:col-span-3 flex w-full min-w-0">
            <form
              onSubmit={handleSubmit}
              className="w-full rounded-2xl bg-white/60 backdrop-blur-md border border-white/50 p-4 sm:p-8 shadow-lg shadow-[#0A3D62]/5 flex flex-col justify-between relative min-w-0"
              style={{ boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.45)" }}
            >
              <div className="space-y-5">
                <h3 className="text-xl font-bold text-[#0A3D62] mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                  Travel Planner Dashboard
                </h3>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0A3D62]/75"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="e.g. John Doe"
                      className="w-full rounded-xl border border-[#0A3D62]/10 bg-white/50 px-4 py-3 text-sm text-[#0A3D62] placeholder:text-gray-400 outline-none transition-all focus:border-[#1D9E75] focus:ring-2 focus:ring-[#1D9E75]/10"
                    />
                  </div>
                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0A3D62]/75"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#0A3D62]/10 bg-white/50 px-4 py-3 text-sm text-[#0A3D62] placeholder:text-gray-400 outline-none transition-all focus:border-[#1D9E75] focus:ring-2 focus:ring-[#1D9E75]/10"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Package Selector */}
                  <div className="relative" ref={dropdownRef}>
                    <label
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0A3D62]/75"
                    >
                      Selected Journey <span className="text-red-500">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="flex w-full items-center justify-between rounded-xl border border-[#0A3D62]/10 bg-white/50 px-4 py-2.5 text-sm text-[#0A3D62] outline-none transition-all focus:border-[#1D9E75] focus:ring-2 focus:ring-[#1D9E75]/10 text-left min-h-[46px] min-w-0"
                    >
                      <div className="truncate pr-2 min-w-0">
                        <span className="block font-medium truncate">
                          {packageOptions.find((p) => p.slug === selectedPackage)?.title}
                        </span>
                        <span className="block text-[10px] text-[#0A3D62]/60 truncate">
                          {packageOptions.find((p) => p.slug === selectedPackage)?.subtitle}
                        </span>
                      </div>
                      <HugeiconsIcon icon={ChevronDownIcon} size={16} className={`text-[#0A3D62]/60 shrink-0 transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
                    </button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          transition={{ duration: 0.2 }}
                          className="absolute left-0 right-0 z-30 mt-2 max-h-60 overflow-y-auto rounded-xl border border-[#0A3D62]/10 bg-white p-2 shadow-xl backdrop-blur-lg"
                        >
                          {packageOptions.map((pkg) => (
                            <button
                              key={pkg.slug}
                              type="button"
                              onClick={() => {
                                setSelectedPackage(pkg.slug);
                                setIsDropdownOpen(false);
                              }}
                              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors duration-250 select-none ${selectedPackage === pkg.slug
                                  ? "bg-[#1D9E75]/10 text-[#1D9E75] font-semibold"
                                  : "text-[#0A3D62] hover:bg-[#F7F4EE]"
                                }`}
                            >
                              <span className="block font-medium truncate">{pkg.title}</span>
                              <span className="block text-[10px] opacity-75 truncate">{pkg.subtitle}</span>
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Travel Date */}
                  <div>
                    <label
                      htmlFor="travelDate"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0A3D62]/75"
                    >
                      Target Departure Date <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        id="travelDate"
                        value={travelDate}
                        onChange={(e) => setTravelDate(e.target.value)}
                        required
                        className="w-full rounded-xl border border-[#0A3D62]/10 bg-white/50 px-4 py-3 text-sm text-[#0A3D62] outline-none transition-all focus:border-[#1D9E75] focus:ring-2 focus:ring-[#1D9E75]/10"
                      />
                      <HugeiconsIcon icon={Calendar01Icon} size={16} className="absolute right-4 top-[15px] text-[#0A3D62]/50 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Travelers Counter */}
                  <div>
                    <label
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0A3D62]/75"
                    >
                      No. of Travelers <span className="text-red-500">*</span>
                    </label>
                    <div className="flex h-[46px] items-center justify-between rounded-xl border border-[#0A3D62]/10 bg-white/50 px-3">
                      <button
                        type="button"
                        onClick={() => setTravelers(Math.max(1, travelers - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm border border-[#0A3D62]/5 text-[#0A3D62] md:hover:bg-[#F7F4EE] transition-colors focus:outline-none"
                      >
                        <HugeiconsIcon icon={MinusSignIcon} size={14} />
                      </button>
                      <span className="text-sm font-semibold text-[#0A3D62] select-none">
                        {travelers} {travelers === 1 ? "Guest" : "Guests"}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTravelers(travelers + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm border border-[#0A3D62]/5 text-[#0A3D62] md:hover:bg-[#F7F4EE] transition-colors focus:outline-none"
                      >
                        <HugeiconsIcon icon={PlusSignIcon} size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Message Input */}
                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#0A3D62]/75"
                    >
                      Additional Requests
                    </label>
                    <input
                      type="text"
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="e.g. Flight pickups, dietary preferences"
                      className="w-full rounded-xl border border-[#0A3D62]/10 bg-white/50 px-4 py-3 text-sm text-[#0A3D62] placeholder:text-gray-400 outline-none transition-all focus:border-[#1D9E75] focus:ring-2 focus:ring-[#1D9E75]/10"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full px-3 sm:px-8 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white transition-all duration-300 md:hover:scale-[1.03] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed gradient-bg shadow-md shadow-[#1D9E75]/10 cursor-pointer"
                >
                  {submitted ? (
                    <>
                      <HugeiconsIcon icon={BadgeCheckIcon} size={16} /> Booking Request Sent!
                    </>
                  ) : (
                    <>
                      <HugeiconsIcon icon={SentIcon} size={16} /> Send Booking Plan
                    </>
                  )}
                </button>

                {submitted && (
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-sm font-medium text-[#1D9E75]"
                  >
                    Thanks! We will prepare your plan and contact you.
                  </motion.p>
                )}
              </div>
            </form>
          </div>

          {/* WhatsApp Chat Preview — 2 cols */}
          <div className="lg:col-span-2 flex w-full min-w-0">
            <div
              className="w-full rounded-2xl bg-white/70 backdrop-blur-md border border-white/50 shadow-lg shadow-[#0A3D62]/5 overflow-hidden flex flex-col justify-between min-w-0"
              style={{ boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.45)" }}
            >
              {/* WhatsApp Header */}
              <div className="flex items-center gap-3 bg-gradient-to-r from-[#0A3D62] to-[#1D9E75] px-4 py-3.5 sm:px-5 sm:py-4 text-white">
                <div className="relative h-10 w-10 flex items-center justify-center rounded-full bg-white shrink-0 p-1.5 shadow-sm animate-none">
                  <img src="/logo.png" alt="Hangover Destinations Logo" className="h-full w-full object-contain" />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500 animate-pulse" />
                </div>
                <div>
                  <h4 className="text-sm font-bold leading-tight">Hangover Destinations</h4>
                  <span className="text-[11px] sm:text-xs text-white/80 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-green-400 shrink-0" />
                    <span>Online • Typical reply under 5m</span>
                  </span>
                </div>
              </div>

              {/* Chat Messages Body */}
              <div className="flex-grow bg-[#efeae2] p-4 sm:p-5 flex flex-col gap-4 min-h-[280px] justify-end relative">
                {/* Subtle WhatsApp-style wallpaper texture */}
                <div
                  className="absolute inset-0 opacity-[0.05] pointer-events-none"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath fill='%230A3D62' fill-opacity='1' fill-rule='evenodd' d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm1-61c3.148 0 5.7-2.552 5.7-5.7 0-3.148-2.552-5.7-5.7-5.7-3.148 0-5.7 2.552-5.7 5.7 0 3.148 2.552 5.7 5.7 5.7zm4 41c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM69 11c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z'/%3E%3C/svg%3E")`,
                  }}
                />

                {/* Message 1 (System / Left) */}
                <div className="self-start max-w-[85%] rounded-2xl rounded-tl-none bg-white p-3 shadow-sm text-xs text-gray-800 relative z-10">
                  <p className="leading-relaxed">
                    Hey! 👋 Ready for your next big adventure? Let us know where you want to travel, and we'll design a custom itinerary just for you!
                  </p>
                  <span className="block text-[9px] text-gray-400 text-right mt-1">10:42 AM</span>
                </div>

                {/* Message 2 (User / Right) */}
                <div className="self-end max-w-[85%] rounded-2xl rounded-tr-none bg-[#d9fdd3] p-3 shadow-sm text-xs text-gray-800 relative z-10">
                  <p className="leading-relaxed">
                    Hi! I'm planning a trip for my friends and we'd love to customize the activities and stays.
                  </p>
                  <span className="text-[9px] text-[#1D9E75] text-right mt-1 font-semibold flex items-center justify-end gap-0.5">
                    10:43 AM
                    <span className="text-[#34b7f1] text-[10px] ml-1">✓✓</span>
                  </span>
                </div>

                {/* Message 3 (Agent / Left) */}
                <div className="self-start max-w-[85%] rounded-2xl rounded-tl-none bg-white p-3 shadow-sm text-xs text-gray-800 relative z-10">
                  <p className="leading-relaxed">
                    We'd love to help! Tell us your destination and preferences. Click Send below to chat directly with our planner!
                  </p>
                  <span className="block text-[9px] text-gray-400 text-right mt-1">10:43 AM</span>
                </div>
              </div>

              {/* Chat Input & CTA (Combined on the same line) */}
              <div className="bg-[#f0f2f5] p-2 sm:p-4 border-t border-gray-200/50 relative z-10">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  {/* Mock input field with static prefilled text */}
                  <div className="flex-grow flex items-center bg-white rounded-full px-2.5 sm:px-4 py-1.5 sm:py-2 border border-gray-200 min-h-[38px] sm:min-h-[40px] overflow-hidden min-w-0">
                    <span className="text-xs text-gray-700 select-none truncate">
                      Hi Hangover Destinations! I would like to plan a custom trip.
                    </span>
                  </div>

                  {/* Real CTA Button next to input (Send style with WhatsApp logo) */}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-full bg-[#25D366] px-3 sm:px-5 py-1.5 sm:py-2 text-[11px] sm:text-xs font-bold text-white transition-all duration-300 md:hover:scale-[1.03] active:scale-95 shadow-md shadow-green-500/15 cursor-pointer text-center min-h-[38px] sm:min-h-[40px] shrink-0"
                  >
                    <span>Send</span>
                    <img src="/images/whatsapp-icon.png" alt="WhatsApp" className="h-3.5 w-3.5 object-contain" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
