"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon, ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  function openLightbox(i: number) {
    setLightboxIndex(i);
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    setLightboxIndex(null);
    document.body.style.overflow = "";
  }

  function navigate(dir: -1 | 1) {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + dir + images.length) % images.length);
  }

  return (
    <>
      {/* Mathematically Aligned Responsive Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {images.map((src, i) => (
          <motion.button
            key={src}
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            whileHover={{ scale: 1.02 }}
            onClick={() => openLightbox(i)}
            className={`relative overflow-hidden rounded-2xl cursor-pointer shadow-sm border border-[#0A3D62]/5 outline-none transition-all duration-300 ${
              i === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
            }`}
          >
            <Image
              src={src}
              alt={`${alt} - Photo ${i + 1}`}
              fill
              className="object-cover transition-transform duration-500 hover:scale-105"
              sizes={i === 0 ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 768px) 50vw, 25vw"}
            />
          </motion.button>
        ))}
      </div>

      {/* Lightbox Overlay using React Portal */}
      {mounted && typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black/95 p-4 md:p-8 backdrop-blur-sm"
              onClick={closeLightbox}
            >
              {/* Close Header */}
              <div className="absolute top-4 right-4 z-50 flex items-center gap-4">
                {/* Counter */}
                <span className="text-sm font-semibold text-white/70">
                  {lightboxIndex + 1} / {images.length}
                </span>
                <button
                  onClick={closeLightbox}
                  className="rounded-full bg-white/10 p-2.5 text-white md:hover:bg-white/20 transition-colors cursor-pointer"
                  aria-label="Close lightbox"
                >
                  <HugeiconsIcon icon={Cancel01Icon} size={20} />
                </button>
              </div>

              {/* Navigation buttons + Photo Slider Container */}
              <div className="relative w-full max-w-5xl flex items-center justify-between gap-4" onClick={(e) => e.stopPropagation()}>
                {/* Prev Button */}
                <button
                  onClick={() => navigate(-1)}
                  className="shrink-0 z-10 rounded-full bg-white/10 p-3 text-white md:hover:bg-white/20 active:scale-90 transition-all cursor-pointer hidden sm:flex"
                  aria-label="Previous image"
                >
                  <HugeiconsIcon icon={ChevronLeftIcon} size={24} />
                </button>

                {/* Central image wrapper */}
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                  className="relative flex-grow aspect-[4/3] md:aspect-video max-h-[80vh] overflow-hidden"
                >
                  <Image
                    src={images[lightboxIndex]}
                    alt={`${alt} - Photo ${lightboxIndex + 1}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 1024px) 90vw, 1024px"
                    priority
                  />
                </motion.div>

                {/* Next Button */}
                <button
                  onClick={() => navigate(1)}
                  className="shrink-0 z-10 rounded-full bg-white/10 p-3 text-white md:hover:bg-white/20 active:scale-90 transition-all cursor-pointer hidden sm:flex"
                  aria-label="Next image"
                >
                  <HugeiconsIcon icon={ChevronRightIcon} size={24} />
                </button>
              </div>

              {/* Mobile Swipe / Click Navigation Area */}
              <div className="flex sm:hidden items-center gap-6 mt-6 z-10">
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(-1); }}
                  className="rounded-full bg-white/10 p-3 text-white active:scale-90 transition-all cursor-pointer"
                  aria-label="Previous image"
                >
                  <HugeiconsIcon icon={ChevronLeftIcon} size={20} />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate(1); }}
                  className="rounded-full bg-white/10 p-3 text-white active:scale-90 transition-all cursor-pointer"
                  aria-label="Next image"
                >
                  <HugeiconsIcon icon={ChevronRightIcon} size={20} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </>
  );
}
