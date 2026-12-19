"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function VanditaShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
    mass: 0.4,
  });

  // Distinct multi-layer parallax travel for each collage frame
  const yLeft = useTransform(smoothProgress, [0, 1], [64, -64]);
  const yTopRight = useTransform(smoothProgress, [0, 1], [-56, 56]);
  const yBottomRight = useTransform(smoothProgress, [0, 1], [72, -52]);

  // Subtle inner-image depth parallax inside each cropped frame
  const imgShiftA = useTransform(smoothProgress, [0, 1], [-18, 18]);
  const imgShiftB = useTransform(smoothProgress, [0, 1], [16, -16]);

  return (
    <motion.div
      ref={containerRef}
      id="vandita"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.8, delay: 0.1 }}
      className="paper-texture relative flex h-full min-h-[520px] flex-col justify-between overflow-hidden rounded-2xl border border-[#C7A76A]/55 p-5 sm:p-8 shadow-[0_16px_44px_rgba(73,48,95,0.10)]"
    >
      {/* Subtle inner gold hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C7A76A]/30"
      />

      {/* Soft ambient lavender & aqua washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-56 w-56 rounded-full bg-[#C9B8E8]/28 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-12 -left-12 h-56 w-56 rounded-full bg-[#A9E3E9]/28 blur-3xl"
      />

      {/* Multi-Layer Scroll Parallax Photo Collage */}
      <div className="relative z-10 grid flex-1 grid-cols-12 gap-3.5 sm:gap-5 items-center py-8">
        {/* Left Tall Feature Photo */}
        <motion.div
          style={{ y: yLeft }}
          className="col-span-7 overflow-hidden rounded-2xl border-2 border-[#C7A76A]/65 bg-[#FFFDF8] p-1.5 shadow-[0_18px_42px_rgba(73,48,95,0.16)]"
        >
          <div className="overflow-hidden rounded-xl aspect-[3/4]">
            <motion.img
              style={{ y: imgShiftA, scale: 1.12 }}
              src="/images/vandita-2.jpg"
              alt="Vandita Gokul seated in traditional silk pavadai"
              loading="lazy"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </motion.div>

        {/* Right Stacked Parallax Photos */}
        <div className="col-span-5 flex flex-col gap-4 sm:gap-5">
          <motion.div
            style={{ y: yTopRight }}
            className="overflow-hidden rounded-2xl border-2 border-[#C7A76A]/65 bg-[#FFFDF8] p-1.5 shadow-[0_16px_36px_rgba(73,48,95,0.14)]"
          >
            <div className="overflow-hidden rounded-xl aspect-[3/4]">
              <motion.img
                style={{ y: imgShiftB, scale: 1.12 }}
                src="/images/vandita-1.jpg"
                alt="Vandita Gokul beside traditional brass Krishna sculpture"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>

          <motion.div
            style={{ y: yBottomRight }}
            className="overflow-hidden rounded-2xl border-2 border-[#C7A76A]/65 bg-[#FFFDF8] p-1.5 shadow-[0_16px_36px_rgba(73,48,95,0.14)]"
          >
            <div className="overflow-hidden rounded-xl aspect-[4/5]">
              <motion.img
                style={{ y: imgShiftA, scale: 1.12 }}
                src="/images/vandita-3.jpg"
                alt="Vandita Gokul in festive red silk saree"
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Caption Bar */}
      <div className="relative z-20 mt-4 rounded-xl border border-[#C7A76A]/70 bg-[#FFFDF8] px-5 py-4 text-center shadow-sm">
        <p className="font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#2B193D]">
          Presenting Our Dearest Vandita
        </p>
        <p className="mt-1 font-sans text-sm sm:text-[15px] font-medium text-[#49305F]">
          A cherished moment, a beautiful beginning, and a lifetime of blessings.
        </p>
      </div>
    </motion.div>
  );
}
