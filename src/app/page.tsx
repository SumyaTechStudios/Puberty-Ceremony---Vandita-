"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Music, VolumeX } from "lucide-react";
import { CinematicHero } from "@/components/CinematicHero";
import { GrandmotherInvitation } from "@/components/GrandmotherInvitation";
import { VanditaShowcase } from "@/components/VanditaShowcase";
import { EventDetails } from "@/components/EventDetails";
import { CountdownTimer } from "@/components/CountdownTimer";
import { FamilySection } from "@/components/FamilySection";
import { VenueSection } from "@/components/VenueSection";
import { ClosingSection } from "@/components/ClosingSection";

export default function InvitationPage() {
  const invitationRef = useRef<HTMLDivElement | null>(null);
  const ytIframeRef = useRef<HTMLIFrameElement | null>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const sendYtCommand = (
    func: "playVideo" | "pauseVideo" | "unMute" | "mute" | "setVolume",
    args: unknown[] = []
  ) => {
    const win = ytIframeRef.current?.contentWindow;
    if (!win) return;
    win.postMessage(JSON.stringify({ event: "command", func, args }), "*");
  };

  useEffect(() => {
    const startMusicInstant = () => {
      // Because the iframe pre-buffers muted on load, unMute + playVideo starts audio immediately (<100ms)
      sendYtCommand("unMute");
      sendYtCommand("setVolume", [100]);
      sendYtCommand("playVideo");
      setIsMusicPlaying(true);
    };

    const stopMusic = () => {
      sendYtCommand("pauseVideo");
      setIsMusicPlaying(false);
    };

    const removeGestureUnlock = () => {
      window.removeEventListener("click", startOnFirstInteraction, true);
      window.removeEventListener("touchend", startOnFirstInteraction, true);
      window.removeEventListener("keydown", startOnFirstInteraction, true);
    };

    const startOnFirstInteraction = () => {
      startMusicInstant();
      removeGestureUnlock();
    };

    window.addEventListener("click", startOnFirstInteraction, {
      capture: true,
      passive: true,
    });
    window.addEventListener("touchend", startOnFirstInteraction, {
      capture: true,
      passive: true,
    });
    window.addEventListener("keydown", startOnFirstInteraction, {
      capture: true,
      passive: true,
    });

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopMusic();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", stopMusic);
    window.addEventListener("beforeunload", stopMusic);

    return () => {
      removeGestureUnlock();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", stopMusic);
      window.removeEventListener("beforeunload", stopMusic);
      stopMusic();
    };
  }, []);

  const toggleMusic = () => {
    if (isMusicPlaying) {
      sendYtCommand("pauseVideo");
      setIsMusicPlaying(false);
    } else {
      sendYtCommand("unMute");
      sendYtCommand("setVolume", [100]);
      sendYtCommand("playVideo");
      setIsMusicPlaying(true);
    }
  };

  const handleEnterCelebration = () => {
    sendYtCommand("unMute");
    sendYtCommand("setVolume", [100]);
    sendYtCommand("playVideo");
    setIsMusicPlaying(true);
    invitationRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen text-[#49305F]">
      {/* Fixed Floral Arch & Brass Lamp Border Frame Throughout the Entire Website (Desktop + Mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF6EF]"
      >
        {/* Desktop / Tablet: Preloaded AVIF/WebP 16:9 floral arch frame */}
        <Image
          src="/images/floral-frame-bg.jpg"
          alt=""
          fill
          priority
          quality={80}
          sizes="100vw"
          className="hidden md:block object-cover object-center"
        />

        {/* Mobile: Top & Bottom cropped floral arch + hanging lamps + lotus uruli */}
        <div className="md:hidden relative h-full w-full bg-gradient-to-b from-[#FAF5EC] via-[#FFFDF8] to-[#F3EDF8]">
          <div className="absolute top-0 inset-x-0 h-40">
            <Image
              src="/images/floral-frame-bg.jpg"
              alt=""
              fill
              priority
              quality={75}
              sizes="100vw"
              className="object-cover object-top opacity-95"
            />
          </div>
          <div className="absolute bottom-0 inset-x-0 h-36">
            <Image
              src="/images/floral-frame-bg.jpg"
              alt=""
              fill
              priority
              quality={75}
              sizes="100vw"
              className="object-cover object-bottom opacity-95"
            />
          </div>
        </div>
      </div>

      {/* Persistent Mobile & Desktop Top-Layer Gold Viewport Border + Mobile Corner Florals */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-1.5 sm:inset-3 z-40 rounded-2xl border-2 border-[#C7A76A]/75 shadow-[inset_0_0_24px_rgba(199,167,106,0.18)]"
      >
        <div className="absolute inset-1.5 rounded-xl border border-[#C7A76A]/40" />
        {/* Mobile floral corner clusters */}
        <svg
          width="76"
          height="76"
          viewBox="0 0 110 110"
          fill="none"
          className="md:hidden absolute top-0 left-0 opacity-95"
        >
          <path d="M12 68C14 42 28 20 64 12" stroke="#91B69A" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="24" r="9" fill="#C9B8E8" />
          <circle cx="16" cy="34" r="6" fill="#A9E3E9" />
          <circle cx="35" cy="17" r="6" fill="#8060B0" fillOpacity="0.65" />
          <circle cx="24" cy="24" r="2.5" fill="#C7A76A" />
        </svg>
        <svg
          width="76"
          height="76"
          viewBox="0 0 110 110"
          fill="none"
          className="md:hidden absolute top-0 right-0 scale-x-[-1] opacity-95"
        >
          <path d="M12 68C14 42 28 20 64 12" stroke="#91B69A" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="24" r="9" fill="#C9B8E8" />
          <circle cx="16" cy="34" r="6" fill="#A9E3E9" />
          <circle cx="35" cy="17" r="6" fill="#8060B0" fillOpacity="0.65" />
          <circle cx="24" cy="24" r="2.5" fill="#C7A76A" />
        </svg>
        <svg
          width="76"
          height="76"
          viewBox="0 0 110 110"
          fill="none"
          className="md:hidden absolute bottom-0 left-0 scale-y-[-1] opacity-95"
        >
          <path d="M12 68C14 42 28 20 64 12" stroke="#91B69A" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="24" r="9" fill="#C9B8E8" />
          <circle cx="16" cy="34" r="6" fill="#A9E3E9" />
          <circle cx="35" cy="17" r="6" fill="#8060B0" fillOpacity="0.65" />
          <circle cx="24" cy="24" r="2.5" fill="#C7A76A" />
        </svg>
        <svg
          width="76"
          height="76"
          viewBox="0 0 110 110"
          fill="none"
          className="md:hidden absolute bottom-0 right-0 scale-[-1] opacity-95"
        >
          <path d="M12 68C14 42 28 20 64 12" stroke="#91B69A" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="24" cy="24" r="9" fill="#C9B8E8" />
          <circle cx="16" cy="34" r="6" fill="#A9E3E9" />
          <circle cx="35" cy="17" r="6" fill="#8060B0" fillOpacity="0.65" />
          <circle cx="24" cy="24" r="2.5" fill="#C7A76A" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Hidden YouTube Background Music Player (Muted Pre-buffer for Instant Unmute on Click) */}
        <iframe
          ref={ytIframeRef}
          title="Background Celebration Music"
          src="https://www.youtube.com/embed/_GvVulJ_q8A?enablejsapi=1&autoplay=1&mute=1&loop=1&playlist=_GvVulJ_q8A&controls=0&playsinline=1"
          allow="autoplay; encrypted-media"
          className="pointer-events-none fixed h-0 w-0 opacity-0"
          aria-hidden="true"
          tabIndex={-1}
        />

        {/* Floating Gold-Bordered Music Toggle (No Navbar) */}
        <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={
              isMusicPlaying ? "Pause background music" : "Play background music"
            }
            title={isMusicPlaying ? "Music On (Click to Pause)" : "Play Music"}
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border-2 shadow-[0_8px_24px_rgba(73,48,95,0.18)] backdrop-blur-md transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8060B0] ${
              isMusicPlaying
                ? "border-[#C7A76A] bg-[#49305F] text-[#FFFDF8]"
                : "border-[#C7A76A] bg-[#FFFDF8]/95 text-[#49305F] hover:bg-[#C9B8E8]/35"
            }`}
          >
            {isMusicPlaying ? (
              <Music className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
            {isMusicPlaying && (
              <span className="absolute inset-0 rounded-full border border-[#C7A76A] animate-ping opacity-40" />
            )}
          </button>
        </div>

        <main className="w-full">
          {/* 1. Full-Screen Hero Banner with Girl Portrait & Ornate Title Cartouche */}
          <CinematicHero onEnter={handleEnterCelebration} />

          <div className="mx-auto w-full max-w-[1240px] space-y-6 sm:space-y-8 px-5 py-8 sm:px-12 lg:px-16">
            {/* 2. Side-by-Side: Grandmother's Invitation + Vandita Parallax Collage */}
            <div
              ref={invitationRef}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
            >
              <div className="lg:col-span-6">
                <GrandmotherInvitation />
              </div>
              <div className="lg:col-span-6">
                <VanditaShowcase />
              </div>
            </div>

            {/* 3. Full-Width Editorial Event Details */}
            <EventDetails />

            {/* 4. Countdown */}
            <CountdownTimer />

            {/* 5. Family */}
            <FamilySection />

            {/* 6. Where We Celebrate */}
            <VenueSection />
          </div>

          {/* 8. Full-Width Closing Blessing Banner */}
          <ClosingSection onBackToTop={handleBackToTop} />
        </main>
      </div>
    </div>
  );
}
