'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { stats } from '@/data/siteData';

function parseStatValue(value: string): { target: number; suffix: string } {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { target: 0, suffix: value };
  return {
    target: Number(match[1]),
    suffix: match[2] || '',
  };
}

function AnimatedStatCard({
  value,
  label,
  index,
}: {
  value: string;
  label: string;
  index: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const { target, suffix } = parseStatValue(value);
  const [count, setCount] = useState<number>(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, target, {
      duration: prefersReducedMotion ? 0 : 1.35,
      delay: prefersReducedMotion ? 0 : 0.25 + index * 0.08,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setCount(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, prefersReducedMotion, target, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.55,
        delay: prefersReducedMotion ? 0 : 0.22 + index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="py-3 pr-3 text-left odd:pl-0 even:pl-3 sm:px-6 sm:py-2 md:odd:pl-6 md:first:pl-0 md:text-center"
    >
      <p className="whitespace-nowrap font-serif text-3xl font-bold tracking-tight text-white tabular-nums sm:text-4xl lg:text-5xl">
        {count}
        {suffix}
      </p>
      <p className="mt-1.5 font-sans text-[11px] font-medium uppercase tracking-widest text-white/75 sm:text-xs">
        {label}
      </p>
    </motion.div>
  );
}

export default function StatsSection() {
  return (
    <div
      aria-label="Key Statistics"
      className="mt-10 border-t border-white/15 pt-8 sm:mt-12 sm:pt-9"
    >
      <div className="grid max-w-4xl grid-cols-2 gap-y-4 md:grid-cols-4 md:gap-y-0 md:divide-x md:divide-white/20">
        {stats.map((stat, index) => (
          <AnimatedStatCard
            key={stat.label}
            value={stat.value}
            label={stat.label}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}
