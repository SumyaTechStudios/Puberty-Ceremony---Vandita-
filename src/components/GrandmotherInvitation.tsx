"use client";

import React from "react";
import { motion } from "framer-motion";
import { CornerFloral, FloralDivider } from "./BotanicalMotifs";
import { EVENT_INFO } from "@/lib/event-data";

export function GrandmotherInvitation() {
  return (
    <motion.div
      id="invitation"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="paper-texture relative flex h-full flex-col justify-center rounded-2xl border border-[#C7A76A]/50 p-7 sm:p-12 shadow-[0_16px_44px_rgba(73,48,95,0.07)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#C7A76A]/30"
      />
      <CornerFloral position="top-left" />
      <CornerFloral position="top-right" />
      <CornerFloral position="bottom-left" />
      <CornerFloral position="bottom-right" />

      <div className="relative z-10 mx-auto max-w-lg text-center">
        <h2 className="font-serif text-3xl sm:text-4xl italic font-semibold text-[#331E47] leading-snug">
          A Loving Invitation
          <span className="block">from the Grandmother</span>
        </h2>

        <FloralDivider className="my-5" />

        <div className="space-y-4 font-sans text-[15px] sm:text-[16px] font-medium leading-[1.8] text-[#2B193D]">
          <p className="font-serif italic text-lg sm:text-xl font-medium text-[#6B4A99]">
            With immense joy and a heart full of blessings,
          </p>
          <p>
            I,{" "}
            <span className="font-bold text-[#2B193D]">
              {EVENT_INFO.hostName}
            </span>
            , warmly invite you and your family to join us as we celebrate a
            beautiful milestone in my beloved granddaughter{" "}
            <span className="font-bold text-[#2B193D]">
              {EVENT_INFO.celebrantFirstName}&apos;s
            </span>{" "}
            life.
          </p>
          <p>
            As she steps into a new chapter, we would be delighted to have your
            presence, blessings, and love to make this occasion even more
            memorable.
          </p>
          <p>Your presence will mean the world to our family.</p>
        </div>

        <div className="mt-7 border-t border-[#C7A76A]/45 pt-4 text-center">
          <p className="font-serif italic text-base font-medium text-[#6B4A99]">
            With love and blessings,
          </p>
          <p className="font-script text-4xl sm:text-[42px] text-[#331E47] leading-none mt-1">
            {EVENT_INFO.hostName}
          </p>
          <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em] text-[#557A5E]">
            {EVENT_INFO.hostRole}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
