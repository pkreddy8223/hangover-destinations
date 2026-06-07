"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { ChevronRightIcon, Home01Icon } from "@hugeicons/core-free-icons";

interface InfoPageLayoutProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function InfoPageLayout({ title, description, children }: InfoPageLayoutProps) {
  return (
    <div className="min-h-screen bg-[#F7F4EE] flex flex-col">
      {/* Hero Banner Header */}
      <div className="relative bg-[#0A3D62] text-white overflow-hidden pt-36 pb-16 px-6">
        {/* Background Decorative Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent opacity-60 pointer-events-none" />
        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-sm text-gray-300 mb-6 font-medium">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1.5">
              <HugeiconsIcon icon={Home01Icon} size={14} />
              Home
            </Link>
            <HugeiconsIcon icon={ChevronRightIcon} size={14} className="text-gray-500" />
            <span className="text-accent-light font-semibold">{title}</span>
          </nav>

          {/* Heading with Motion */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {title}
          </motion.h1>

          {description && (
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-lg text-gray-300 max-w-2xl font-light leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
