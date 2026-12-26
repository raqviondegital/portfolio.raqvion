import React from 'react';
import Link from 'next/link';
import { socialLinksConfig, type SocialPlatform } from '@/data/socialLinks';

function SocialIcon({ platform, className }: { platform: SocialPlatform; className?: string }) {
  switch (platform) {
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      );
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      );
    case 'gmail':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
  }
}

interface SocialLinksProps {
  variant: 'hero' | 'footer' | 'contact' | 'page';
  className?: string;
}

export default function SocialLinks({ variant, className = '' }: SocialLinksProps) {
  const baseButtonClasses =
    variant === 'hero'
      ? 'robotic-mobile-toggle robotic-mobile-toggle--dark inline-flex h-10 w-10 items-center justify-center text-white/85 transition-all duration-300 hover:-translate-y-0.5 hover:text-[#67E8F9] focus-visible:outline-2 focus-visible:outline-[#67E8F9]'
      : variant === 'footer'
        ? 'inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#5D544B] bg-[#332C25]/70 text-[#BDB4A9] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A98E73] hover:text-white focus-visible:outline-2 focus-visible:outline-[#A98E73]'
        : variant === 'page'
          ? 'robotic-mobile-toggle robotic-mobile-toggle--light inline-flex h-9 w-9 items-center justify-center text-[#4E463C] transition-all duration-300 hover:-translate-y-0.5 hover:text-[#0891B2] focus-visible:outline-2 focus-visible:outline-[#0891B2]'
          : 'inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#E7E2DA] bg-[#F7F6F3] text-[#4E463C] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0891B2] hover:text-[#0891B2] focus-visible:outline-2 focus-visible:outline-[#0891B2]';

  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 ${className}`.trim()}
      aria-label="Social media profiles"
    >
      {socialLinksConfig.map((item) => {
        if (!item.url) {
          return (
            <Link
              key={item.platform}
              href="/contact"
              aria-label={`${item.label} — connect via Contact page`}
              title={`${item.label} (configure URL in src/data/socialLinks.ts)`}
              className={baseButtonClasses}
            >
              <SocialIcon platform={item.platform} className="h-[18px] w-[18px]" />
            </Link>
          );
        }

        const isMailto = item.url.startsWith('mailto:');
        return (
          <a
            key={item.platform}
            href={item.url}
            target={isMailto ? undefined : '_blank'}
            rel={isMailto ? undefined : 'noopener noreferrer'}
            aria-label={
              isMailto
                ? `Email Raqvion Digital at ${item.url.replace('mailto:', '')}`
                : `Raqvion Digital on ${item.label} (opens in new tab)`
            }
            title={isMailto ? item.url.replace('mailto:', '') : item.label}
            className={baseButtonClasses}
          >
            <SocialIcon platform={item.platform} className="h-[18px] w-[18px]" />
          </a>
        );
      })}
    </div>
  );
}
