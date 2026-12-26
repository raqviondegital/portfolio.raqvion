'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Parrot shoulder-landing animation overlay for the Hero section.
 * Asset path:
 * - Primary (optional transparent alpha): /public/animations/parrot-shoulder.webm
 * - Fallback (currently active): /public/animations/parrot-shoulder.mp4
 */
export default function HeroParrotAnimation() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Ignore autoplay restriction errors cleanly
      });
    }
  }, [prefersReducedMotion]);

  if (hasError) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-full items-center justify-end overflow-visible md:w-[58%]"
    >
      <div className="relative mr-0 mt-10 flex w-[185px] justify-end overflow-visible opacity-45 sm:mr-4 sm:w-[240px] sm:opacity-60 md:mt-0 md:mr-6 md:w-[340px] md:opacity-90 lg:mr-10 lg:w-[430px] xl:w-[490px]">
        {/* Subtle warm golden glow matching the #3d3830 / #6E675E Hero palette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_55%_45%,rgba(169,142,115,0.28)_0%,rgba(61,56,48,0.12)_48%,transparent_72%)] blur-2xl"
        />

        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
          className="relative z-10 h-auto w-full object-contain mix-blend-screen [filter:drop-shadow(0_0_22px_rgba(169,142,115,0.34))]"
        >
          <source src="/animations/parrot-shoulder.webm" type="video/webm" />
          <source src="/animations/parrot-shoulder.mp4" type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
