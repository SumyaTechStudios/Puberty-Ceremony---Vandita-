"use client";

import React from "react";

/**
 * Delicate traditional South Indian kolam-inspired floral divider
 * with champagne gold hairline and lavender/aqua lotus accents.
 */
export function FloralDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-4 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-[#C7A76A]/65 to-[#C7A76A]" />
      <svg
        width="44"
        height="28"
        viewBox="0 0 44 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        {/* Center lotus */}
        <path
          d="M22 3C24.2 8.2 26.5 12 22 18C17.5 12 19.8 8.2 22 3Z"
          fill="#C9B8E8"
          fillOpacity="0.65"
          stroke="#C7A76A"
          strokeWidth="0.9"
        />
        <path
          d="M22 18C16.5 16.5 13 13 12 8.5C16.2 9.5 19.5 12.8 22 18Z"
          fill="#A9E3E9"
          fillOpacity="0.55"
          stroke="#C7A76A"
          strokeWidth="0.85"
        />
        <path
          d="M22 18C27.5 16.5 31 13 32 8.5C27.8 9.5 24.5 12.8 22 18Z"
          fill="#A9E3E9"
          fillOpacity="0.55"
          stroke="#C7A76A"
          strokeWidth="0.85"
        />
        {/* Botanical leaves */}
        <path
          d="M22 19C17 20 11.5 22 7 20.5C10.5 17.8 16 17.5 22 19Z"
          fill="#91B69A"
          fillOpacity="0.55"
        />
        <path
          d="M22 19C27 20 32.5 22 37 20.5C33.5 17.8 28 17.5 22 19Z"
          fill="#91B69A"
          fillOpacity="0.55"
        />
        <circle cx="22" cy="23" r="1.4" fill="#C7A76A" />
      </svg>
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-[#C7A76A]/65 to-[#C7A76A]" />
    </div>
  );
}

/**
 * Corner botanical & floral filigree for the Grandmother's invitation letter.
 */
export function CornerFloral({
  position,
}: {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const transforms: Record<typeof position, string> = {
    "top-left": "",
    "top-right": "scale-x-[-1]",
    "bottom-left": "scale-y-[-1]",
    "bottom-right": "scale-[-1]",
  };

  const placements: Record<typeof position, string> = {
    "top-left": "top-3 left-3",
    "top-right": "top-3 right-3",
    "bottom-left": "bottom-3 left-3",
    "bottom-right": "bottom-3 right-3",
  };

  return (
    <svg
      width="110"
      height="110"
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none absolute ${placements[position]} ${transforms[position]} opacity-85 w-16 h-16 sm:w-24 sm:h-24`}
    >
      {/* Gold architectural corner bracket */}
      <path
        d="M4 52V14C4 8.47715 8.47715 4 14 4H52"
        stroke="#C7A76A"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      {/* Botanical stem */}
      <path
        d="M12 68C14 42 28 20 64 12"
        stroke="#91B69A"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />
      {/* Leaves */}
      <path
        d="M21 48C14 45 11 38 14 33C20 35 23 41 21 48Z"
        fill="#91B69A"
        fillOpacity="0.45"
      />
      <path
        d="M36 28C32 21 36 14 42 15C44 20 41 26 36 28Z"
        fill="#91B69A"
        fillOpacity="0.45"
      />
      {/* Lavender blossom */}
      <circle cx="24" cy="24" r="6" fill="#C9B8E8" fillOpacity="0.7" />
      <circle cx="18" cy="30" r="4.5" fill="#A9E3E9" fillOpacity="0.75" />
      <circle cx="31" cy="18" r="4.2" fill="#8060B0" fillOpacity="0.45" />
      <circle cx="24" cy="24" r="1.8" fill="#C7A76A" />
      {/* Jasmine buds */}
      <circle cx="52" cy="14" r="2.2" fill="#FFFDF8" stroke="#C7A76A" strokeWidth="0.7" />
      <circle cx="14" cy="54" r="2.2" fill="#FFFDF8" stroke="#C7A76A" strokeWidth="0.7" />
    </svg>
  );
}

/**
 * Traditional South Indian Brass Kuthuvilakku (ceremonial oil lamp) icon
 * with gentle warm flame glow.
 */
export function KuthuvilakkuAccent({ className = "" }: { className?: string }) {
  return (
    <svg
      width="32"
      height="44"
      viewBox="0 0 32 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Flame */}
      <path
        d="M16 3C18.2 6.8 19.2 9.4 16 12.5C12.8 9.4 13.8 6.8 16 3Z"
        fill="#E9B863"
        className="animate-lamp-glow"
      />
      <path
        d="M16 6C17 7.8 17.3 9.2 16 11C14.7 9.2 15 7.8 16 6Z"
        fill="#FFFDF8"
      />
      {/* Lamp bowl & stem */}
      <path
        d="M9 14H23L20.5 18.5H11.5L9 14Z"
        fill="#C7A76A"
        fillOpacity="0.85"
      />
      <path
        d="M15 18.5H17V34H15V18.5Z"
        fill="#C7A76A"
        fillOpacity="0.8"
      />
      <ellipse cx="16" cy="24" rx="2.5" ry="1.3" fill="#C7A76A" />
      <ellipse cx="16" cy="29" rx="2.2" ry="1.2" fill="#C7A76A" />
      {/* Base */}
      <path
        d="M10 38C10 35.8 12.5 34.5 16 34.5C19.5 34.5 22 35.8 22 38H10Z"
        fill="#C7A76A"
        fillOpacity="0.9"
      />
      <rect x="8" y="38" width="16" height="2" rx="1" fill="#C7A76A" />
    </svg>
  );
}
