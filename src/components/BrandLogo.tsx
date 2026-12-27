'use client';

import { motion } from 'framer-motion';

export interface BrandLogoProps {
  variant?: 'navbar' | 'footer' | 'badge';
  scrolled?: boolean;
  className?: string;
  introGlow?: boolean;
}

const variantSizes = {
  navbar: 'h-10 w-auto sm:h-11 lg:h-10 xl:h-[46px]',
  footer: 'h-10 w-auto',
  badge: 'h-8 w-auto',
} as const;

export default function BrandLogo({
  variant = 'navbar',
  scrolled = false,
  className = '',
  introGlow = false,
}: BrandLogoProps) {
  const isDarkSurface =
    variant === 'footer' || (variant === 'navbar' && !scrolled);

  const primaryColor = isDarkSurface ? '#F7F6F3' : '#0D243E';
  const accentColor = isDarkSurface ? '#4FD1C5' : '#009999';

  return (
    <span className={`relative inline-flex items-center ${className}`.trim()}>
      {/* Subtle brand-intro aura behind monogram when parrot emerges */}
      {introGlow && variant === 'navbar' && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: [0, 0.85, 0.45, 0], scale: [0.7, 1.35, 1.15, 1] }}
          transition={{ duration: 1.5, times: [0, 0.25, 0.65, 1], ease: 'easeOut' }}
          className="pointer-events-none absolute -left-2 -top-1 h-12 w-12 rounded-full bg-[radial-gradient(circle,rgba(79,209,197,0.55)_0%,rgba(169,142,115,0.35)_50%,transparent_75%)] blur-md"
        />
      )}

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 240 52"
        width={192}
        height={42}
        role="img"
        aria-label="Raqvion Digital"
        className={`relative z-10 ${variantSizes[variant]} transition-colors duration-300`}
      >
        {/* Geometric R Monogram */}
        <path
          d="M8 8h20c9.5 0 15.5 5.4 15.5 13.5 0 6.5-3.9 11.2-10.5 12.8L21.5 23.5h6.3c4 0 6.4-1.9 6.4-5 0-3.2-2.4-4.9-6.4-4.9H8V8z"
          fill={primaryColor}
          className="transition-colors duration-300"
        />
        <circle
          cx="25.5"
          cy="19"
          r="3.8"
          fill={accentColor}
          className="transition-colors duration-300"
        />
        <path
          d="M8 25h11.8v19H8V25z"
          fill={primaryColor}
          className="transition-colors duration-300"
        />
        <path
          d="M19.2 28.5L39.5 44h-9.4L16.8 33.4l2.4-4.9z"
          fill={accentColor}
          className="transition-colors duration-300"
        />

        {/* Raqvion Wordmark */}
        <text
          x="54"
          y="29"
          fontFamily="var(--font-geist-sans), system-ui, -apple-system, sans-serif"
          fontSize="26"
          fontWeight="800"
          letterSpacing="-0.02em"
          fill={primaryColor}
          className="transition-colors duration-300"
        >
          Raqvion
        </text>

        {/* DIGITAL Subtitle */}
        <text
          x="56"
          y="44"
          fontFamily="var(--font-geist-sans), system-ui, -apple-system, sans-serif"
          fontSize="11"
          fontWeight="700"
          letterSpacing="0.42em"
          fill={accentColor}
          className="transition-colors duration-300"
        >
          DIGITAL
        </text>
      </svg>
    </span>
  );
}
