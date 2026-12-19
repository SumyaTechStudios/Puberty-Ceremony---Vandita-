"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { EVENT_INFO } from "@/lib/event-data";
import { CornerFloral, FloralDivider } from "./BotanicalMotifs";

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLiveOrPassed: boolean;
}

function computeRemainingIST(): TimeRemaining {
  const targetMs = new Date(EVENT_INFO.eventIsoIST).getTime();
  const diff = targetMs - Date.now();

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isLiveOrPassed: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    isLiveOrPassed: false,
  };
}

function OrnateMedallion({ value, label }: { value: number; label: string }) {
  const formatted = String(value).padStart(2, "0");

  return (
    <div className="group relative flex h-40 w-36 sm:h-48 sm:w-44 items-center justify-center">
      {/* Soft Warm Champagne-Gold & Lavender Aura Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-1 rounded-full bg-gradient-to-tr from-[#A9E3E9]/38 via-[#C7A76A]/32 to-[#C9B8E8]/42 blur-2xl opacity-85 transition-opacity duration-500 group-hover:opacity-100"
      />
      {/* Ornate Scalloped Gold-Bordered Medallion SVG */}
      <svg
        viewBox="0 0 180 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full drop-shadow-[0_0_22px_rgba(199,167,106,0.45)] transition-all duration-300 group-hover:drop-shadow-[0_0_32px_rgba(199,167,106,0.70)]"
      >
        {/* Outer scalloped ivory plaque with gold border */}
        <path
          d="M90 14 C106 25, 128 27, 144 40 C160 53, 165 76, 165 102 C165 128, 160 151, 144 164 C128 177, 106 179, 90 190 C74 179, 52 177, 36 164 C20 151, 15 128, 15 102 C15 76, 20 53, 36 40 C52 27, 74 25, 90 14 Z"
          fill="#FFFDF8"
          stroke="#C7A76A"
          strokeWidth="2.4"
        />
        {/* Inner fine gold hairline */}
        <path
          d="M90 21 C104 30, 124 32, 138 44 C152 56, 157 78, 157 102 C157 126, 152 148, 138 160 C124 172, 104 174, 90 183 C76 174, 56 172, 42 160 C28 148, 23 126, 23 102 C23 78, 28 56, 42 44 C56 32, 76 30, 90 21 Z"
          fill="none"
          stroke="#C7A76A"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Top Gold Jewel & Lotus Finial */}
        <circle cx="90" cy="14" r="4.5" fill="#E2A4CE" stroke="#C7A76A" strokeWidth="1.2" />
        <circle cx="90" cy="14" r="1.6" fill="#FFFDF8" />

        {/* Bottom Hydrangea, Jasmine & Botanical Garland */}
        <circle cx="90" cy="182" r="7.5" fill="#C9B8E8" stroke="#8060B0" strokeWidth="0.7" />
        <circle cx="80" cy="180" r="5" fill="#E2A4CE" fillOpacity="0.9" />
        <circle cx="100" cy="180" r="5" fill="#E2A4CE" fillOpacity="0.9" />
        <circle cx="71" cy="176" r="3.5" fill="#FFFDF8" stroke="#C7A76A" strokeWidth="0.7" />
        <circle cx="109" cy="176" r="3.5" fill="#FFFDF8" stroke="#C7A76A" strokeWidth="0.7" />
        <path
          d="M68 179 C60 177, 54 172, 50 166 C58 167, 64 172, 68 179 Z"
          fill="#91B69A"
          fillOpacity="0.88"
        />
        <path
          d="M112 179 C120 177, 126 172, 130 166 C122 167, 116 172, 112 179 Z"
          fill="#91B69A"
          fillOpacity="0.88"
        />
      </svg>

      {/* Number & Uppercase Label Inside Medallion */}
      <div className="relative z-10 flex flex-col items-center justify-center pb-2">
        <div className="h-12 sm:h-14 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={formatted}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="font-serif text-4xl sm:text-5xl font-semibold text-[#49305F] tabular-nums leading-none"
            >
              {formatted}
            </motion.span>
          </AnimatePresence>
        </div>
        <span className="mt-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#49305F]/85">
          {label}
        </span>
      </div>
    </div>
  );
}

function GoldStarSeparator() {
  return (
    <span
      aria-hidden="true"
      className="hidden sm:flex items-center justify-center text-[#C7A76A] px-0.5"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
      </svg>
    </span>
  );
}

const FLORAL_SPARKLE_ITEMS = [
  { id: 1, left: "6%", top: "14%", size: 18, color: "#F4C95D", kind: "flower", delay: 0.0, duration: 6.8, drift: 20 },
  { id: 2, left: "14%", top: "8%", size: 14, color: "#8060B0", kind: "sparkle", delay: 0.25, duration: 5.4, drift: -16 },
  { id: 3, left: "22%", top: "18%", size: 16, color: "#C9B8E8", kind: "flower", delay: 0.1, duration: 7.2, drift: 24 },
  { id: 4, left: "30%", top: "10%", size: 15, color: "#E8B84B", kind: "sparkle", delay: 0.4, duration: 5.8, drift: -18 },
  { id: 5, left: "40%", top: "12%", size: 18, color: "#9C73D1", kind: "flower", delay: 0.15, duration: 6.9, drift: 16 },
  { id: 6, left: "50%", top: "7%", size: 16, color: "#F4C95D", kind: "sparkle", delay: 0.3, duration: 5.2, drift: -20 },
  { id: 7, left: "60%", top: "15%", size: 18, color: "#C9B8E8", kind: "flower", delay: 0.2, duration: 7.1, drift: 18 },
  { id: 8, left: "69%", top: "9%", size: 14, color: "#F4C95D", kind: "flower", delay: 0.45, duration: 6.4, drift: -14 },
  { id: 9, left: "77%", top: "16%", size: 16, color: "#8060B0", kind: "sparkle", delay: 0.12, duration: 5.6, drift: 22 },
  { id: 10, left: "85%", top: "11%", size: 18, color: "#E8B84B", kind: "flower", delay: 0.35, duration: 6.7, drift: -20 },
  { id: 11, left: "92%", top: "18%", size: 14, color: "#C9B8E8", kind: "sparkle", delay: 0.5, duration: 5.9, drift: 14 },
  { id: 12, left: "10%", top: "48%", size: 15, color: "#F4C95D", kind: "sparkle", delay: 0.55, duration: 6.2, drift: 18 },
  { id: 13, left: "88%", top: "52%", size: 16, color: "#8060B0", kind: "flower", delay: 0.6, duration: 6.6, drift: -18 },
  { id: 14, left: "48%", top: "38%", size: 14, color: "#F4C95D", kind: "flower", delay: 0.28, duration: 7.0, drift: 14 },
];

function CountdownConfetti({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
    >
      {FLORAL_SPARKLE_ITEMS.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: -24, x: 0, opacity: 0, scale: 0.4, rotate: 0 }}
          animate={{
            y: ["0%", "420%"],
            x: [0, item.drift, -item.drift * 0.6, item.drift * 0.5],
            opacity: [0, 0.95, 0.9, 0],
            scale: [0.5, 1.15, 0.95, 0.7],
            rotate: [0, 140, 280, 360],
          }}
          transition={{
            duration: item.duration,
            delay: item.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{ left: item.left, top: item.top }}
          className="absolute"
        >
          {item.kind === "flower" ? (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 24 24"
              fill="none"
              className="drop-shadow-[0_0_8px_rgba(244,201,93,0.55)]"
            >
              <circle cx="12" cy="5.5" r="4" fill={item.color} fillOpacity="0.92" />
              <circle cx="18.2" cy="10" r="4" fill={item.color} fillOpacity="0.92" />
              <circle cx="15.8" cy="17.2" r="4" fill={item.color} fillOpacity="0.92" />
              <circle cx="8.2" cy="17.2" r="4" fill={item.color} fillOpacity="0.92" />
              <circle cx="5.8" cy="10" r="4" fill={item.color} fillOpacity="0.92" />
              <circle cx="12" cy="12" r="3" fill="#FFFDF8" />
              <circle cx="12" cy="12" r="1.5" fill="#C7A76A" />
            </svg>
          ) : (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 20 20"
              fill="none"
              className="drop-shadow-[0_0_8px_rgba(128,96,176,0.55)]"
            >
              <path
                d="M10 0L12.2 7.8L20 10L12.2 12.2L10 20L7.8 12.2L0 10L7.8 7.8L10 0Z"
                fill={item.color}
              />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export function CountdownTimer() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.25 });
  const [remaining, setRemaining] = useState<TimeRemaining | null>(null);

  useEffect(() => {
    setRemaining(computeRemainingIST());
    const interval = window.setInterval(() => {
      setRemaining(computeRemainingIST());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const units = remaining
    ? [
        { value: remaining.days, label: "Days" },
        { value: remaining.hours, label: "Hours" },
        { value: remaining.minutes, label: "Minutes" },
        { value: remaining.seconds, label: "Seconds" },
      ]
    : [
        { value: 0, label: "Days" },
        { value: 0, label: "Hours" },
        { value: 0, label: "Minutes" },
        { value: 0, label: "Seconds" },
      ];

  return (
    <section
      ref={sectionRef}
      id="countdown"
      aria-labelledby="countdown-heading"
      className="relative overflow-hidden rounded-2xl border border-[#C7A76A]/60 bg-gradient-to-br from-[#F3EBF8] via-[#FFFDF8] to-[#E6F4F8] px-4 py-12 sm:px-10 sm:py-16 text-center shadow-[0_16px_44px_rgba(73,48,95,0.08)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-xl border border-[#C7A76A]/35"
      />
      <CountdownConfetti active={isInView} />
      <CornerFloral position="top-left" />
      <CornerFloral position="top-right" />
      <CornerFloral position="bottom-left" />
      <CornerFloral position="bottom-right" />

      <div className="relative z-10 mx-auto max-w-4xl">
        <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#49305F]">
          <span className="h-[1px] w-6 bg-[#C7A76A]/70" />
          <span>22 December 2026 • 10:30 AM IST</span>
          <span className="h-[1px] w-6 bg-[#C7A76A]/70" />
        </div>

        <h2
          id="countdown-heading"
          className="mt-2 font-serif text-3xl sm:text-5xl italic font-semibold text-[#49305F]"
        >
          Counting Down to the Beautiful Day
        </h2>
        <FloralDivider className="my-5" />

        {remaining?.isLiveOrPassed ? (
          <div className="mx-auto max-w-lg rounded-2xl border border-[#C7A76A]/55 bg-[#FFFDF8]/92 px-8 py-8 shadow-sm">
            <p className="font-script text-4xl text-[#8060B0]">
              The Celebration Has Begun
            </p>
            <p className="mt-2 font-serif text-base text-[#49305F]/90">
              We joyfully welcome you to The Story&apos;s, Pollachi!
            </p>
          </div>
        ) : (
          <div
            className="mt-4 grid grid-cols-2 sm:flex sm:flex-nowrap items-center justify-items-center justify-center gap-4 sm:gap-2 md:gap-4 max-w-sm sm:max-w-none mx-auto"
            role="timer"
            aria-live="off"
          >
            {units.map((unit, index) => (
              <React.Fragment key={unit.label}>
                <OrnateMedallion value={unit.value} label={unit.label} />
                {index < units.length - 1 && <GoldStarSeparator />}
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
