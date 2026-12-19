"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, ChevronDown, MapPin } from "lucide-react";
import { FloatingPetals } from "./FloatingPetals";
import { FloralDivider } from "./BotanicalMotifs";

interface CinematicHeroProps {
  onEnter: () => void;
}

export function CinematicHero({ onEnter }: CinematicHeroProps) {
  return (
    <section
      id="top"
      aria-label="Cinematic Opening"
      className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-[#261A33] text-[#49305F]"
    >
      {/* Realistic Traditional South Indian Courtyard & Floral Arch Background (Preloaded AVIF/WebP) */}
      <div aria-hidden="true" className="absolute inset-0">
        <Image
          src="/images/hero-entrance.jpg"
          alt="Traditional South Indian floral arch entrance with hanging jasmine and brass lamps"
          fill
          priority
          quality={80}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1228]/20 via-transparent to-[#1E1228]/40" />
      </div>

      {/* Floating flower petals */}
      <FloatingPetals />

      <div className="relative z-30 mx-auto w-full max-w-[1320px] px-4 pt-12 pb-10 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 sm:gap-8 lg:gap-10">
          {/* Left: Ornate Scalloped Arch Gold Frame with Vandita Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.95, ease: "easeOut" }}
            className="lg:col-span-5 order-2 lg:order-1 flex justify-center"
          >
            <div className="relative w-full max-w-[270px] sm:max-w-[380px] lg:max-w-[420px]">
              {/* Scalloped Gold Temple-Arch Frame */}
              <div className="relative overflow-hidden rounded-t-[200px] rounded-b-2xl border-[3px] border-[#C7A76A] bg-[#FAF5EC] p-2 shadow-[0_24px_60px_rgba(20,10,30,0.48)]">
                <div className="overflow-hidden rounded-t-[190px] rounded-b-xl border border-[#C7A76A]/65">
                  <Image
                    src="/images/vandita-girl.jpg"
                    alt="Vandita Gokul in aqua and purple silk half-saree with jasmine braid"
                    width={840}
                    height={1024}
                    priority
                    quality={82}
                    sizes="(max-width: 640px) 270px, (max-width: 1024px) 380px, 420px"
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Ornate Scalloped Cream & Gold Title Cartouche */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.15 }}
            className="lg:col-span-7 order-1 lg:order-2 flex flex-col items-center text-center"
          >
            {/* Top Ribbon Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C7A76A] bg-[#FFFDF8]/96 px-6 py-1.5 shadow-[0_8px_24px_rgba(20,10,30,0.28)]">
              <span className="text-[10px] text-[#C7A76A]">✦</span>
              <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-[#49305F]">
                With the blessings of the Almighty
              </p>
              <span className="text-[10px] text-[#C7A76A]">✦</span>
            </div>

            {/* Ornate Scalloped Gold-Bordered Cartouche with Wide Shoulders (Zero Overlap) */}
            <div className="relative mt-4 w-full max-w-[600px] px-10 py-11 sm:px-16 sm:py-12">
              <svg
                viewBox="0 0 600 380"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full drop-shadow-[0_24px_55px_rgba(20,10,30,0.45)]"
              >
                <path
                  d="M300 10 C348 28, 436 30, 504 48 C564 64, 588 122, 594 190 C588 258, 564 316, 504 332 C436 350, 348 352, 300 370 C252 352, 164 350, 96 332 C36 316, 12 258, 6 190 C12 122, 36 64, 96 48 C164 30, 252 28, 300 10 Z"
                  fill="#FFFDF8"
                  fillOpacity="0.97"
                  stroke="#C7A76A"
                  strokeWidth="3.2"
                />
                <path
                  d="M300 20 C346 37, 430 39, 496 56 C552 71, 576 126, 582 190 C576 254, 552 309, 496 324 C430 341, 346 343, 300 360 C254 343, 170 341, 104 324 C48 309, 24 254, 18 190 C24 126, 48 71, 104 56 C170 39, 254 37, 300 20 Z"
                  fill="none"
                  stroke="#C7A76A"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
              </svg>

              <div className="relative z-10 flex flex-col items-center">
                <h1 className="font-serif text-2xl sm:text-5xl md:text-[52px] font-semibold leading-[1.15] text-[#49305F]">
                  <span className="block italic font-medium text-[#6B4A99] text-xl sm:text-4xl mb-1">
                    Vandita Gokul&apos;s
                  </span>
                  Puberty Ceremony
                </h1>

                <FloralDivider className="my-3.5 sm:my-4" />

                <p className="max-w-[260px] sm:max-w-md font-serif italic text-xs sm:text-lg text-[#331E47]">
                  A beautiful new chapter, a celebration of grace and tradition.
                </p>

                {/* Date & Venue Pill */}
                <div className="mt-4 sm:mt-5 inline-flex max-w-[230px] sm:max-w-none flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl sm:rounded-full border border-[#C7A76A]/65 bg-[#FAF5EC] px-3.5 py-1.5 sm:px-5 sm:py-2 text-[9px] sm:text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#49305F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#8060B0]" />
                    22 December 2026
                  </span>
                  <span className="hidden sm:inline text-[#C7A76A]">◆</span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 text-[#8060B0]" />
                    The Story&apos;s, Pollachi
                  </span>
                </div>
              </div>
            </div>

            {/* Blessing & Grandmother Line Above Click Here */}
            <div className="mt-5 flex flex-col items-center gap-4">
              <p className="inline-block max-w-xl rounded-2xl sm:rounded-full border border-[#C7A76A] bg-[#FFFDF8]/97 px-6 py-2.5 text-center font-serif text-sm sm:text-base font-semibold tracking-wide text-[#2B193D] shadow-[0_8px_24px_rgba(20,10,30,0.32)]">
                With the divine blessings of{" "}
                <span className="font-bold text-[#49305F]">
                  Mr. A. Nagasubramaniam
                </span>
                , a loving invitation from{" "}
                <span className="font-bold text-[#49305F]">
                  Mrs. Sudharma Devi
                </span>
              </p>

              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="text-sm text-[#C7A76A] drop-shadow">
                  ✦
                </span>
                <button
                  type="button"
                  onClick={onEnter}
                  className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#C7A76A] bg-[#49305F] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#FFFDF8] shadow-[0_12px_32px_rgba(20,10,30,0.45)] transition-all duration-300 hover:bg-[#6B4A99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A9E3E9]"
                >
                  <span>Click Here</span>
                  <ChevronDown className="h-4 w-4 text-[#C8EAF2] transition-transform duration-300 group-hover:translate-y-0.5" />
                </button>
                <span aria-hidden="true" className="text-sm text-[#C7A76A] drop-shadow">
                  ✦
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
