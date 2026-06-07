"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Menu01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";

const navLinks = [
  { label: "Packages", href: "/#packages" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!navRef.current) return;
    const rect = navRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    navRef.current.style.setProperty("--mouse-x", `${x}px`);
    navRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-4 left-0 right-0 z-50 px-4 w-full pointer-events-none"
    >
      <motion.div
        ref={navRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`mx-auto max-w-7xl relative overflow-hidden pointer-events-auto transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 border rounded-3xl py-3 px-6 ${
          scrolled || mobileOpen
            ? "bg-[#F7F4EE]/55 border-white/30 backdrop-blur-xl"
            : "bg-[#F7F4EE]/0 border-white/0 backdrop-blur-none"
        }`}
        style={{
          boxShadow: (scrolled || mobileOpen)
            ? "inset 0 1.5px 0 0 rgba(255, 255, 255, 0.55), inset 0 -1px 0 0 rgba(255, 255, 255, 0.15), 0 8px 32px 0 rgba(10, 61, 98, 0.12)"
            : "none",
          transform: "translateZ(0)",
          WebkitTransform: "translateZ(0)",
        }}
      >
        <nav className="flex items-center justify-between">
          {/* Brand */}
          <Link href="/" className="flex items-center">
            <img
              src="/logo.png"
              alt="Hangover Destinations Logo"
              className="h-11 md:h-12 lg:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-4 lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-xs lg:text-sm font-medium transition-all duration-300 rounded-full px-3 lg:px-4 py-1.5 lg:py-2 border border-transparent ${
                    scrolled || mobileOpen
                      ? "text-[#0A3D62] md:hover:bg-white/65 md:hover:border-white/80 md:hover:shadow-sm"
                      : "text-white/90 hover:opacity-80"
                  }`}
                >
                  {navLinks.find((l) => l.href === link.href)?.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/#contact"
                className="rounded-full bg-accent px-4 lg:px-5 py-1.5 lg:py-2 text-xs lg:text-sm font-semibold text-white transition-transform hover:scale-105 inline-block"
                style={{ backgroundColor: "var(--accent)" }}
              >
                Book Now
              </Link>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 transition-colors ${
              scrolled || mobileOpen ? "text-[#0A3D62]" : "text-white"
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <HugeiconsIcon icon={Cancel01Icon} size={24} /> : <HugeiconsIcon icon={Menu01Icon} size={24} />}
          </button>
        </nav>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden mt-4 pt-4 border-t border-[#0A3D62]/10"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 text-[#0A3D62] font-medium border-b border-black/5 last:border-0 hover:bg-white/40 hover:shadow-sm rounded-xl px-4 transition-all border border-transparent hover:border-white/60"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <Link
                    href="/#contact"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full rounded-full py-3 text-center text-white font-semibold gradient-bg"
                  >
                    Book Now
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Specular Light Highlight overlay */}
        <div
          className={`absolute inset-0 pointer-events-none transition-opacity duration-500 mix-blend-overlay hidden md:block ${
            hovered && scrolled ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background: `radial-gradient(130px circle at var(--mouse-x, -1000px) var(--mouse-y, -1000px), rgba(255, 255, 255, 0.45) 0%, transparent 80%)`,
          }}
        />
      </motion.div>
    </motion.header>
  );
}
