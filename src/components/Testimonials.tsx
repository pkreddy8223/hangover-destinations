"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HugeiconsIcon } from "@hugeicons/react";
import { StarIcon, QuoteUpIcon, ChevronLeftIcon, ChevronRightIcon } from "@hugeicons/core-free-icons";

const testimonials = [
  {
    name: "Priya S.",
    location: "Bangalore",
    quote:
      "The trip was seamless! Everything was planned perfectly — from the train to the hotel to the local guide. I didn't have to worry about a single thing.",
    rating: 5,
  },
  {
    name: "Rahul M.",
    location: "Hyderabad",
    quote:
      "Our guide made Dandeli unforgettable. The rafting, the wildlife walk, the bonfire — best family trip we've ever taken. Already planning the next one!",
    rating: 5,
  },
  {
    name: "Anjali K.",
    location: "Mumbai",
    quote:
      "Affordable, fun, and zero stress. The Murudeshwar temple at sunrise was magical. Highly recommend Hangover Destinations to anyone looking for hassle-free travel.",
    rating: 5,
  },
  {
    name: "Vikram D.",
    location: "Pune",
    quote:
      "Took my parents on the Gokarna trip. They loved how everything was taken care of. The sunset at Om Beach is something we'll never forget.",
    rating: 5,
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

export function Testimonials() {
  const [[page, direction], setPage] = useState([0, 0]);

  const index = Math.abs(page % testimonials.length);
  const currentTestimonial = testimonials[index];

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  return (
    <section id="reviews" className="py-24 bg-[#F7F4EE] relative overflow-hidden">
      {/* Background radial accent */}
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#FAC775]/4 blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6 relative z-10">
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
            Real Stories
          </p>
          <h2
            className="text-3xl font-bold sm:text-4xl md:text-5xl text-[#0A3D62]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            What Travelers Say
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-500">
            Don&apos;t just take our word for it — hear from those who&apos;ve
            traveled with us.
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          <div className="overflow-hidden min-h-[380px] sm:min-h-[320px] px-1 relative">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 350, damping: 30 },
                  opacity: { duration: 0.25 },
                }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.5}
                onDragEnd={(e, info) => {
                  const swipeThreshold = 50;
                  if (info.offset.x < -swipeThreshold) {
                    paginate(1);
                  } else if (info.offset.x > swipeThreshold) {
                    paginate(-1);
                  }
                }}
                className="w-full flex-shrink-0 cursor-grab active:cursor-grabbing select-none"
              >
                <div
                  className="relative rounded-3xl bg-white/55 backdrop-blur-md border border-white/40 p-8 sm:p-12 shadow-[0_4px_24px_rgba(10,61,98,0.04)] flex flex-col justify-between min-h-[300px]"
                  style={{
                    boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.45)"
                  }}
                >
                  <HugeiconsIcon
                    icon={QuoteUpIcon}
                    size={48}
                    className="absolute top-8 right-8 opacity-10 text-[#1D9E75]"
                    style={{ color: "var(--accent)" }}
                  />

                  <div>
                    {/* Star ratings with gold drop-shadow */}
                    <div className="mb-6 flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <HugeiconsIcon
                          key={i}
                          icon={StarIcon}
                          size={18}
                          className={
                            i < currentTestimonial.rating
                              ? "fill-[#FAC775] text-[#FAC775]"
                              : "text-gray-200"
                          }
                          style={{
                            filter: i < currentTestimonial.rating ? "drop-shadow(0 0 3px rgba(250, 199, 117, 0.6))" : "none"
                          }}
                        />
                      ))}
                    </div>

                    <p className="text-[#0A3D62] text-lg sm:text-xl font-medium leading-relaxed mb-8 italic">
                      &ldquo;{currentTestimonial.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-4 border-t border-black/5 pt-6">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-full text-white text-base font-bold shadow-sm"
                      style={{ backgroundColor: "var(--accent)" }}
                    >
                      {currentTestimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0A3D62]">{currentTestimonial.name}</p>
                      <p className="text-xs text-gray-400 font-medium">{currentTestimonial.location}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Desktop Arrow Navigation */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-2 hidden md:flex z-20">
            <button
              onClick={() => paginate(-1)}
              className="pointer-events-auto -translate-x-6 w-11 h-11 rounded-full bg-white/90 border border-white/40 shadow-sm flex items-center justify-center text-[#0A3D62] hover:bg-white hover:scale-105 active:scale-95 transition-all outline-none"
              aria-label="Previous review"
            >
              <HugeiconsIcon icon={ChevronLeftIcon} size={22} />
            </button>
            <button
              onClick={() => paginate(1)}
              className="pointer-events-auto translate-x-6 w-11 h-11 rounded-full bg-white/90 border border-white/40 shadow-sm flex items-center justify-center text-[#0A3D62] hover:bg-white hover:scale-105 active:scale-95 transition-all outline-none"
              aria-label="Next review"
            >
              <HugeiconsIcon icon={ChevronRightIcon} size={22} />
            </button>
          </div>
        </div>

        {/* Bullet Progress Indicator */}
        <div className="flex items-center justify-center gap-2.5 mt-8 relative z-20">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                const diff = i - index;
                if (diff !== 0) {
                  paginate(diff);
                }
              }}
              className={`h-2.5 rounded-full transition-all duration-300 outline-none cursor-pointer ${
                index === i ? "w-6 bg-accent" : "w-2.5 bg-[#0A3D62]/10"
              }`}
              style={{
                backgroundColor: index === i ? "var(--accent)" : undefined
              }}
              aria-label={`Go to review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
