"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, UtensilsCrossed } from "lucide-react";
import { EVENT_INFO } from "@/lib/event-data";
import { CornerFloral, FloralDivider } from "./BotanicalMotifs";

export function EventDetails() {
  const scheduleColumns = [
    {
      label: "Date",
      value: EVENT_INFO.dateDisplay,
      sub: "Tuesday Morning",
      icon: Calendar,
      href: undefined,
    },
    {
      label: "Time",
      value: EVENT_INFO.timeDisplay,
      sub: "Oonjal & Blessings",
      icon: Clock,
      href: undefined,
    },
    {
      label: "Venue",
      value: EVENT_INFO.venueName,
      sub: "View on Google Maps →",
      icon: MapPin,
      href: EVENT_INFO.googleMapsUrl,
    },
    {
      label: "Followed By",
      value: "Traditional Lunch",
      sub: "With Family & Loved Ones",
      icon: UtensilsCrossed,
      href: undefined,
    },
  ];

  return (
    <section
      id="details"
      aria-labelledby="details-heading"
      className="paper-texture relative overflow-hidden rounded-2xl border border-[#C7A76A]/60 px-5 py-12 sm:px-10 sm:py-16 shadow-[0_18px_48px_rgba(73,48,95,0.08)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-xl border border-[#C7A76A]/35"
      />
      <CornerFloral position="top-left" />
      <CornerFloral position="top-right" />
      <CornerFloral position="bottom-left" />
      <CornerFloral position="bottom-right" />

      <div className="relative z-10 mx-auto max-w-6xl text-center">
        <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#49305F]">
          <span className="text-[#C7A76A]">✦</span>
          <span>Ceremony Itinerary</span>
          <span className="text-[#C7A76A]">✦</span>
        </div>

        <h2
          id="details-heading"
          className="mt-2 font-serif text-3xl sm:text-5xl italic font-semibold text-[#49305F]"
        >
          The Day of Celebration
        </h2>

        <FloralDivider className="my-5" />

        {/* Featured Occasion Plaque */}
        <div className="mx-auto max-w-2xl border-y border-[#C7A76A]/50 py-4 px-4">
          <div className="flex items-center justify-center gap-3">
            <span className="h-[1px] w-10 bg-[#C7A76A]/60" />
            <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#49305F]/80">
              Occasion
            </p>
            <span className="h-[1px] w-10 bg-[#C7A76A]/60" />
          </div>
          <p className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-[#49305F]">
            {EVENT_INFO.eventTitle}
          </p>
        </div>

        {/* 4 Ornate Scalloped Medallions */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-6">
          {scheduleColumns.map((col, idx) => {
            const Icon = col.icon;
            const inner = (
              <div className="group relative mx-auto flex h-64 w-64 sm:w-full max-w-[260px] flex-col items-center justify-center px-5 pt-6 pb-8 text-center">
                {/* Soft Warm Champagne-Gold & Lavender Aura Glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-full bg-gradient-to-tr from-[#A9E3E9]/35 via-[#C7A76A]/30 to-[#C9B8E8]/40 blur-2xl opacity-85 transition-opacity duration-500 group-hover:opacity-100"
                />
                {/* Ornate Scalloped Ivory & Gold Medallion Background */}
                <svg
                  viewBox="0 0 260 250"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full drop-shadow-[0_0_22px_rgba(199,167,106,0.42)] transition-all duration-300 group-hover:-translate-y-1 group-hover:drop-shadow-[0_0_32px_rgba(199,167,106,0.68)]"
                >
                  <path
                    d="M130 18 C154 32, 188 34, 212 48 C236 62, 244 92, 244 125 C244 158, 236 188, 212 202 C188 216, 154 218, 130 232 C106 218, 72 216, 48 202 C24 188, 16 158, 16 125 C16 92, 24 62, 48 48 C72 34, 106 32, 130 18 Z"
                    fill="#FFFDF8"
                    stroke="#C7A76A"
                    strokeWidth="2.4"
                  />
                  <path
                    d="M130 26 C152 38, 184 40, 206 53 C228 66, 235 94, 235 125 C235 156, 228 184, 206 197 C184 210, 152 212, 130 224 C108 212, 76 210, 54 197 C32 184, 25 156, 25 125 C25 94, 32 66, 54 53 C76 40, 108 38, 130 26 Z"
                    fill="none"
                    stroke="#C7A76A"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  {/* Bottom Floral & Botanical Flourish */}
                  <path
                    d="M130 210 C135 217, 136 224, 130 232 C124 224, 125 217, 130 210 Z"
                    fill="#E2A4CE"
                    stroke="#8060B0"
                    strokeWidth="0.7"
                  />
                  <path
                    d="M130 226 C121 224, 114 219, 111 213 C119 215, 126 219, 130 226 Z"
                    fill="#C9B8E8"
                  />
                  <path
                    d="M130 226 C139 224, 146 219, 149 213 C141 215, 134 219, 130 226 Z"
                    fill="#C9B8E8"
                  />
                  <path
                    d="M108 222 C98 221, 90 217, 85 211 C94 211, 102 215, 108 222 Z"
                    fill="#91B69A"
                    fillOpacity="0.85"
                  />
                  <path
                    d="M152 222 C162 221, 170 217, 175 211 C166 211, 158 215, 152 222 Z"
                    fill="#91B69A"
                    fillOpacity="0.85"
                  />
                </svg>

                {/* Top Scalloped Icon Badge */}
                <div className="relative z-10 -mt-10 mb-4 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#C7A76A] bg-[#FFFDF8] text-[#49305F] shadow-[0_0_18px_rgba(199,167,106,0.55)]">
                  <Icon className="h-5 w-5 text-[#49305F]" />
                </div>

                {/* Label flanked by gold hairlines */}
                <div className="relative z-10 flex items-center justify-center gap-2">
                  <span className="h-[1px] w-4 bg-[#C7A76A]/70" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#49305F]/80">
                    {col.label}
                  </p>
                  <span className="h-[1px] w-4 bg-[#C7A76A]/70" />
                </div>

                {/* Main Value */}
                <p className="relative z-10 mt-2.5 font-serif text-xl sm:text-[22px] font-semibold text-[#49305F] leading-snug">
                  {col.value}
                </p>

                {/* Subtitle or Map Pill */}
                {col.href ? (
                  <span className="relative z-10 mt-3 inline-flex items-center rounded-full border border-[#49305F]/45 bg-[#FFFDF8] px-3.5 py-1 text-[11px] font-semibold text-[#49305F] transition-colors group-hover:bg-[#49305F] group-hover:text-[#FFFDF8]">
                    {col.sub}
                  </span>
                ) : (
                  <p className="relative z-10 mt-2 font-serif italic text-xs sm:text-sm text-[#49305F]/80">
                    {col.sub}
                  </p>
                )}
              </div>
            );

            return (
              <motion.div
                key={col.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="pt-4"
              >
                {col.href ? (
                  <a
                    href={col.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8060B0] rounded-2xl"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
