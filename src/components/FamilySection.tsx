"use client";

import React from "react";
import { motion } from "framer-motion";
import { EVENT_INFO } from "@/lib/event-data";
import { CornerFloral, FloralDivider } from "./BotanicalMotifs";

interface FamilyMember {
  id: string;
  name?: string;
  role?: string;
}

const FAMILY_MEMBERS: FamilyMember[] = [
  {
    id: "grandmother",
    name: EVENT_INFO.hostName,
    role: "Grandmother",
  },
  {
    id: "parents",
    name: `${EVENT_INFO.fatherName} & ${EVENT_INFO.motherName}`,
    role: "Parents",
  },
  {
    id: "mamas",
    name: "S. Lalith Akshanth &\nR. Krithikk",
    role: "Mamas",
  },
  {
    id: "well-wishers",
    name: "Our Families,\nFriends & Well Wishers",
  },
];

function FamilyMedallion({
  name,
  role,
  index,
}: FamilyMember & { index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: index * 0.1 }}
      className="relative mx-auto flex h-56 w-64 sm:h-60 sm:w-full max-w-[260px] items-center justify-center"
    >
      {/* Ornate Scalloped Gold-Bordered Medallion SVG */}
      <svg
        viewBox="0 0 260 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full drop-shadow-[0_14px_30px_rgba(73,48,95,0.10)]"
      >
        {/* Outer scalloped ivory plaque with gold border */}
        <path
          d="M130 14 C150 28, 184 30, 208 44 C232 58, 240 82, 240 110 C240 138, 232 162, 208 176 C184 190, 150 192, 130 206 C110 192, 76 190, 52 176 C28 162, 20 138, 20 110 C20 82, 28 58, 52 44 C76 30, 110 28, 130 14 Z"
          fill="#FFFDF8"
          stroke="#C7A76A"
          strokeWidth="2.4"
        />
        {/* Inner fine gold hairline */}
        <path
          d="M130 22 C148 34, 180 36, 202 49 C224 62, 231 84, 231 110 C231 136, 224 158, 202 171 C180 184, 148 186, 130 198 C112 186, 80 184, 58 171 C36 158, 29 136, 29 110 C29 84, 36 62, 58 49 C80 36, 112 34, 130 22 Z"
          fill="none"
          stroke="#C7A76A"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Top Gold Lotus Crest */}
        <g transform="translate(114, 42)" stroke="#C7A76A" strokeWidth="1.2">
          <path d="M16 2 C19 8, 20 13, 16 18 C12 13, 13 8, 16 2 Z" fill="#FFFDF8" />
          <path d="M16 18 C10 16, 6 12, 5 7 C10 8, 13 12, 16 18 Z" fill="#FFFDF8" />
          <path d="M16 18 C22 16, 26 12, 27 7 C22 8, 19 12, 16 18 Z" fill="#FFFDF8" />
        </g>

        {/* Bottom Lotus & Botanical Flourish */}
        <path
          d="M130 186 C135 192, 136 199, 130 206 C124 199, 125 192, 130 186 Z"
          fill="#E2A4CE"
          stroke="#8060B0"
          strokeWidth="0.7"
        />
        <path
          d="M130 201 C121 199, 114 194, 111 188 C119 190, 126 194, 130 201 Z"
          fill="#C9B8E8"
        />
        <path
          d="M130 201 C139 199, 146 194, 149 188 C141 190, 134 194, 130 201 Z"
          fill="#C9B8E8"
        />
        <path
          d="M108 197 C99 196, 91 192, 87 187 C95 187, 103 191, 108 197 Z"
          fill="#91B69A"
          fillOpacity="0.82"
        />
        <path
          d="M152 197 C161 196, 169 192, 173 187 C165 187, 157 191, 152 197 Z"
          fill="#91B69A"
          fillOpacity="0.82"
        />
      </svg>

      {/* Member Name & Role */}
      <div className="relative z-10 flex flex-col items-center px-8 pt-5 text-center">
        {name ? (
          <>
            <h3 className="font-serif text-[17px] sm:text-lg font-semibold text-[#49305F] leading-snug whitespace-pre-line">
              {name}
            </h3>
            {role && (
              <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#49305F]/80">
                {role}
              </p>
            )}
          </>
        ) : (
          <div className="h-10" aria-hidden="true" />
        )}
        <div className="mt-3 flex items-center gap-2">
          <span className="h-[1px] w-6 bg-[#C7A76A]/65" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#C7A76A]" />
          <span className="h-[1px] w-6 bg-[#C7A76A]/65" />
        </div>
      </div>
    </motion.div>
  );
}

export function FamilySection() {
  return (
    <section
      id="family"
      aria-labelledby="family-heading"
      className="relative overflow-hidden rounded-2xl border border-[#C7A76A]/55 bg-gradient-to-br from-[#F4ECF8] via-[#FFFDF8] to-[#E8F4F8] px-6 py-12 sm:px-10 sm:py-16 text-center shadow-[0_16px_44px_rgba(73,48,95,0.08)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-xl border border-[#C7A76A]/35"
      />
      <CornerFloral position="top-left" />
      <CornerFloral position="top-right" />
      <CornerFloral position="bottom-left" />
      <CornerFloral position="bottom-right" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <h2
          id="family-heading"
          className="font-serif text-2xl sm:text-3xl italic font-medium text-[#49305F]"
        >
          With the Love and Blessings of
          <span className="block font-script not-italic text-5xl sm:text-6xl text-[#B88B4A] mt-1 leading-none">
            Family
          </span>
        </h2>

        <FloralDivider className="my-6" />

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          {FAMILY_MEMBERS.map((member, idx) => (
            <FamilyMedallion
              key={member.id}
              id={member.id}
              name={member.name}
              role={member.role}
              index={idx}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
