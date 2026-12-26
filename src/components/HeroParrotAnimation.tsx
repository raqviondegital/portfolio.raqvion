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
      className="pointer-events-none absolute inset-y-0 right-0 z-20 flex w-full items-center justify-end overflow-visible md:w-[58%]"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onError={() => setHasError(true)}
        className="w-[185px] object-contain opacity-85 sm:w-[240px] md:mr-6 md:w-[340px] lg:mr-10 lg:w-[430px] xl:w-[490px]"
      >
        <source src="/animations/parrot-shoulder.webm" type="video/webm" />
      </video>
    </div>
  );
}
