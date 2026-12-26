'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Frameless, borderless parrot shoulder-landing overlay.
 * Only mounted when a true transparent/alpha WebM exists at:
 * /public/animations/parrot-shoulder.webm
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
      className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-full items-start justify-end overflow-visible pt-24 sm:pt-28 md:items-center md:pt-0 md:w-[62%]"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onError={() => setHasError(true)}
        className="w-[220px] object-contain opacity-85 sm:w-[290px] md:mr-2 md:-mt-8 md:w-[440px] md:opacity-95 lg:mr-6 lg:-mt-10 lg:w-[540px] xl:mr-12 xl:w-[620px]"
      >
        <source src="/animations/parrot-shoulder.webm" type="video/webm" />
      </video>
    </div>
  );
}
