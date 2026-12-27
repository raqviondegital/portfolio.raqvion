'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Frameless, borderless parrot shoulder-landing overlay.
 * Aligned to the viewer's right shoulder of the founder portrait in hero.jpg.
 * Only mounted when /public/animations/parrot-shoulder.webm exists.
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
      className="pointer-events-none absolute inset-y-0 right-0 z-20 w-full overflow-visible md:w-[55%]"
    >
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        onError={() => setHasError(true)}
        className="absolute right-[2%] top-[21%] w-[210px] origin-center object-contain opacity-85 sm:right-[4%] sm:top-[20%] sm:w-[270px] md:right-[5%] md:top-[21%] md:w-[370px] md:opacity-95 lg:right-[7%] lg:top-[20%] lg:w-[460px] xl:right-[9%] xl:top-[19%] xl:w-[520px]"
      >
        <source src="/animations/parrot-shoulder.webm" type="video/webm" />
      </video>
    </div>
  );
}
