"use client";

import React from "react";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { EVENT_INFO } from "@/lib/event-data";
import { FloralDivider } from "./BotanicalMotifs";

export function VenueSection() {
  const mapEmbedUrl =
    "https://maps.google.com/maps?q=The%20Storys%20Pollachi%20Kovilpalayam%20Tamil%20Nadu%20642110&t=&z=15&ie=UTF8&iwloc=&output=embed";

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="flex h-full flex-col justify-center rounded-2xl border border-[#C7A76A]/45 bg-[#FFFDF8] p-6 sm:p-8 shadow-[0_14px_40px_rgba(73,48,95,0.06)]"
    >
      <div className="text-center">
        <h2
          id="venue-heading"
          className="font-serif text-3xl sm:text-4xl italic font-medium text-[#49305F]"
        >
          Where We Celebrate
        </h2>
        <FloralDivider className="mt-3 mb-6" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8">
        {/* Left: Venue Photograph (1:1 natural aspect ratio, uncropped) */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[420px] aspect-square overflow-hidden rounded-xl border border-[#C7A76A]/55 bg-[#FAF5EC] shadow-sm">
            <Image
              src="/images/venue-pollachi.jpg"
              alt="The Story's, Pollachi — Celebration Venue"
              fill
              quality={82}
              sizes="(max-width: 640px) 92vw, 420px"
              className="object-cover object-bottom transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* Right: Venue Info + Embedded Interactive Map */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-5 text-center lg:text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#8060B0]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Pollachi</span>
            </div>
            <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-medium text-[#49305F]">
              {EVENT_INFO.venueName}
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#49305F]/80">
              {EVENT_INFO.venueAddress}
            </p>
          </div>

          {/* Embedded Google Map */}
          <div className="relative h-[260px] sm:h-[280px] w-full overflow-hidden rounded-xl border border-[#C7A76A]/55 shadow-sm bg-[#FAF5EC]">
            <iframe
              title="Map of The Story's, Pollachi"
              src={mapEmbedUrl}
              style={{ width: "100%", height: "100%", border: 0 }}
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 block h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
