"use client";

import React from "react";
import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { FloralDivider } from "./BotanicalMotifs";

export function ClosingSection({ onBackToTop }: { onBackToTop: () => void }) {
  return (
    <footer
      aria-label="Closing Blessings"
      className="relative w-full overflow-hidden border-t border-[#C7A76A]/60 bg-gradient-to-r from-[#F4ECF8]/88 via-[#FFFDF8]/92 to-[#E6F4F8]/88 backdrop-blur-[2px] px-5 pt-10 pb-16 sm:px-10 sm:py-16 shadow-[0_-8px_32px_rgba(73,48,95,0.06)]"
    >
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        {/* Left: Ornate Scalloped Cartouche with Wide Shoulders + Back to Beginning Button */}
        <div className="lg:col-span-7 flex flex-col items-center text-center">
          <div className="relative w-full max-w-[660px] px-10 py-11 sm:px-16 sm:py-12">
            <svg
              viewBox="0 0 660 360"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
              className="absolute inset-0 h-full w-full drop-shadow-[0_18px_42px_rgba(73,48,95,0.12)]"
            >
              <path
                d="M330 10 C382 28, 480 30, 554 46 C620 62, 646 118, 652 180 C646 242, 620 298, 554 314 C480 330, 382 332, 330 350 C278 332, 180 330, 106 314 C40 298, 14 242, 8 180 C14 118, 40 62, 106 46 C180 30, 278 28, 330 10 Z"
                fill="#FFFDF8"
                stroke="#C7A76A"
                strokeWidth="2.8"
              />
              <path
                d="M330 19 C380 36, 474 38, 546 53 C608 68, 634 122, 640 180 C634 238, 608 292, 546 307 C474 322, 380 324, 330 341 C280 324, 186 322, 114 307 C52 292, 26 238, 20 180 C26 122, 52 68, 114 53 C186 38, 280 36, 330 19 Z"
                fill="none"
                stroke="#C7A76A"
                strokeOpacity="0.45"
                strokeWidth="1.1"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-center px-2">
              <h2 className="font-serif text-xl sm:text-4xl italic font-semibold text-[#49305F] leading-snug">
                Your Presence Is Our Greatest Blessing
              </h2>

              <p className="mt-3 max-w-[260px] sm:max-w-md font-serif italic text-xs sm:text-base text-[#49305F]/88 leading-relaxed">
                We eagerly await your presence to share the joy, love and
                blessings on this special day.
              </p>

              <FloralDivider className="my-4 sm:my-5" />

              <p className="font-serif italic text-xs sm:text-base text-[#6B4A99]">
                With love,
              </p>
              <p className="font-script text-3xl sm:text-5xl text-[#49305F] mt-1 leading-none">
                The Gokul Family
              </p>
            </div>
          </div>

          {/* Deep Purple Pill CTA with Gold Flanks */}
          <div className="mt-4 flex items-center gap-3">
            <span aria-hidden="true" className="text-sm text-[#C7A76A]">
              ✦
            </span>
            <button
              type="button"
              onClick={onBackToTop}
              className="group inline-flex items-center gap-2.5 rounded-full border-2 border-[#C7A76A] bg-[#49305F] px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#FFFDF8] shadow-[0_10px_28px_rgba(73,48,95,0.22)] transition-all duration-300 hover:bg-[#6B4A99] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8060B0]"
            >
              <ArrowUp className="h-3.5 w-3.5 text-[#C8EAF2] transition-transform duration-300 group-hover:-translate-y-0.5" />
              <span>Back to the Beginning</span>
            </button>
            <span aria-hidden="true" className="text-sm text-[#C7A76A]">
              ✦
            </span>
          </div>
        </div>

        {/* Right: Scalloped Temple-Arch Gold Frame with Vandita Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 sm:w-72">
            <div className="overflow-hidden rounded-t-[160px] rounded-b-2xl border-[3px] border-[#C7A76A] bg-[#FAF5EC] p-2 shadow-[0_20px_48px_rgba(73,48,95,0.18)]">
              <div className="overflow-hidden rounded-t-[150px] rounded-b-xl border border-[#C7A76A]/65">
                <Image
                  src="/images/vandita-girl.jpg"
                  alt="Vandita Gokul"
                  width={576}
                  height={700}
                  quality={80}
                  sizes="(max-width: 640px) 256px, 288px"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Studio Credit Bar */}
      <div className="mx-auto mt-10 max-w-[1200px] border-t border-[#C7A76A]/65 pt-6 text-center text-xs sm:text-sm text-[#241435]">
        <p className="font-serif text-base sm:text-lg font-semibold text-[#241435]">
          Invite made with love by :{" "}
          <span className="font-bold">Sumya Tech Studios</span>
        </p>
        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold tracking-wide text-[#241435]">
          <a
            href="https://www.sumyatechstudios.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#241435] hover:text-[#6B4A99] underline decoration-[#C7A76A] underline-offset-4"
          >
            https://www.sumyatechstudios.in/
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#C7A76A]">
            ✦
          </span>
          <a
            href="https://www.instagram.com/sumya.tech.studios/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#241435] hover:text-[#6B4A99] underline decoration-[#C7A76A] underline-offset-4"
          >
            Instagram : Sumya.tech.studios
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-[#C7A76A]">
            ✦
          </span>
          <a
            href="tel:+917867896369"
            className="text-[#241435] hover:text-[#6B4A99]"
          >
            Contact : +91 7867896369
          </a>
        </div>
      </div>
    </footer>
  );
}
