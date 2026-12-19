"use client";

import React from "react";
import { motion } from "framer-motion";

interface PetalConfig {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  color: string;
}

const PETALS: PetalConfig[] = [
  { id: 1, left: "8%", size: 12, delay: 0, duration: 14, drift: 36, color: "#FFFDF8" },
  { id: 2, left: "18%", size: 10, delay: 2.5, duration: 16, drift: -28, color: "#C9B8E8" },
  { id: 3, left: "29%", size: 14, delay: 5, duration: 15, drift: 42, color: "#A9E3E9" },
  { id: 4, left: "42%", size: 9, delay: 1.2, duration: 13, drift: -24, color: "#FFFDF8" },
  { id: 5, left: "56%", size: 13, delay: 3.8, duration: 17, drift: 30, color: "#C9B8E8" },
  { id: 6, left: "68%", size: 11, delay: 0.6, duration: 14.5, drift: -35, color: "#A9E3E9" },
  { id: 7, left: "79%", size: 12, delay: 4.4, duration: 15.5, drift: 25, color: "#FFFDF8" },
  { id: 8, left: "90%", size: 10, delay: 2.1, duration: 16.5, drift: -30, color: "#C9B8E8" },
];

export function FloatingPetals() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-20"
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -40, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, petal.drift, -petal.drift * 0.6, petal.drift * 0.4],
            opacity: [0, 0.75, 0.75, 0],
            rotate: [0, 120, 240, 360],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: petal.left, top: "-20px" }}
          className="absolute"
        >
          <svg
            width={petal.size}
            height={petal.size * 1.35}
            viewBox="0 0 16 22"
            fill="none"
          >
            <path
              d="M8 1C12.5 5.5 14.5 11.5 8 20.5C1.5 11.5 3.5 5.5 8 1Z"
              fill={petal.color}
              fillOpacity="0.82"
              stroke="#C7A76A"
              strokeOpacity="0.35"
              strokeWidth="0.6"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
