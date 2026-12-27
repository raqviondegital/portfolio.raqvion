'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import { navLinks } from '@/data/siteData';

interface SiteNavbarProps {
  transparentOverHero?: boolean;
}

export default function SiteNavbar({ transparentOverHero = false }: SiteNavbarProps) {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(!transparentOverHero);

  useEffect(() => {
    if (!transparentOverHero) return;
    const handleScroll = () => {
      const currentY = window.scrollY || document.documentElement.scrollTop || 0;
      setScrolled(currentY >= 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [transparentOverHero]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLiquidMetalMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    el.style.setProperty('--mx', `${(px * 100).toFixed(2)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(2)}%`);
    el.style.setProperty('--tilt-x', `${((0.5 - py) * 6).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${((px - 0.5) * 8).toFixed(2)}deg`);
    el.style.setProperty('--mag-x', `${((px - 0.5) * 6).toFixed(2)}px`);
    el.style.setProperty('--mag-y', `${((py - 0.5) * 4).toFixed(2)}px`);
  };

  const handleLiquidMetalLeave = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = e.currentTarget;
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
  };

  const isLightSurface = scrolled || !transparentOverHero;

  return (
    <>
      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <header
        className={`fixed top-0 left-0 right-0 z-50 w-full overflow-x-clip transition-colors duration-300 ${
          isLightSurface
            ? 'border-b border-[#E7E2DA] bg-[#F7F6F3]/95 shadow-sm backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-4 py-4 sm:px-6 lg:px-6 lg:py-5 xl:gap-4 xl:px-8">
        <Link href="/" aria-label="Raqvion Digital Home" className="inline-flex shrink-0 items-center">
          <BrandLogo variant="navbar" scrolled={isLightSurface} />
        </Link>

        {/* Desktop Navigation — Futuristic Robotic Liquid-Metal Dock */}
        <span className="robotic-nav-shell hidden shrink-0 lg:inline-flex">
          <nav
            aria-label="Primary navigation"
            className={`robotic-nav-dock gap-0.5 xl:gap-1.5 ${
              isLightSurface ? 'robotic-nav-dock--light' : 'robotic-nav-dock--dark'
            }`}
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              const Icon = link.icon;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`robotic-nav-item inline-flex items-center gap-1 px-2 py-2 font-sans text-[13px] font-medium xl:gap-2 xl:px-4 xl:py-2 xl:text-[16px] ${
                    isLightSurface
                      ? `robotic-nav-item--light ${
                          isActive ? 'text-[#2D2720]' : 'text-[#4E463C]/85 hover:text-[#2D2720]'
                        }`
                      : `robotic-nav-item--dark ${
                          isActive ? 'text-white' : 'text-white/85 hover:text-white'
                        }`
                  }`}
                >
                  <Icon
                    className={`relative z-10 h-4 w-4 shrink-0 transition-colors duration-300 xl:h-[18px] xl:w-[18px] ${
                      isActive
                        ? isLightSurface
                          ? 'text-[#0891B2]'
                          : 'text-[#67E8F9]'
                        : ''
                    }`}
                  />
                  <span className="relative z-10">{link.label}</span>
                  {!isActive && <span aria-hidden="true" className="robotic-nav-hover-line" />}
                  {isActive && (
                    <motion.span
                      layoutId="robotic-nav-active-line"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className={`robotic-nav-active-line ${
                        isLightSurface
                          ? 'robotic-nav-active-line--light'
                          : 'robotic-nav-active-line--dark'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </span>

        {/* Desktop CTA — Matching Robotic Liquid-Gold */}
        <div className="hidden shrink-0 lg:block">
          <span className="robotic-cta-shell robotic-cta-shell--gold">
            <Link
              href="/contact"
              onPointerMove={handleLiquidMetalMove}
              onPointerLeave={handleLiquidMetalLeave}
              onPointerCancel={handleLiquidMetalLeave}
              className="robotic-metal-btn robotic-metal-btn--nav group font-sans text-[12px] font-semibold uppercase tracking-[0.1em] text-white xl:text-[13.5px] xl:tracking-[0.12em]"
            >
              <span aria-hidden="true" className="robotic-energy-ring robotic-energy-ring--gold" />
              <span className="robotic-metal-face robotic-gold-face">
                <span className="relative z-10">Free Consultation</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
              </span>
            </Link>
          </span>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className={`robotic-mobile-toggle inline-flex items-center justify-center p-2 lg:hidden ${
            isLightSurface
              ? 'robotic-mobile-toggle--light text-[#4E463C]'
              : 'robotic-mobile-toggle--dark text-white'
          }`}
        >
          <span className="relative z-10">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </span>
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className={`robotic-mobile-drawer px-4 pb-5 pt-3 lg:hidden ${
            isLightSurface ? 'robotic-mobile-drawer--light' : 'robotic-mobile-drawer--dark'
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              const isActive =
                link.href === '/'
                  ? pathname === '/'
                  : pathname === link.href || pathname.startsWith(`${link.href}/`);
              const Icon = link.icon;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`robotic-nav-item inline-flex items-center gap-2.5 px-3.5 py-2.5 font-sans text-sm font-medium ${
                    isLightSurface
                      ? `robotic-nav-item--light ${
                          isActive
                            ? 'bg-white/65 text-[#2D2720]'
                            : 'text-[#4E463C] hover:text-[#2D2720]'
                        }`
                      : `robotic-nav-item--dark ${
                          isActive
                            ? 'bg-white/15 text-white'
                            : 'text-white/85 hover:text-white'
                        }`
                  }`}
                >
                  <Icon
                    className={`relative z-10 h-4 w-4 shrink-0 ${
                      isActive ? (isLightSurface ? 'text-[#0891B2]' : 'text-[#67E8F9]') : ''
                    }`}
                  />
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className={`robotic-nav-active-line ${
                        isLightSurface
                          ? 'robotic-nav-active-line--light'
                          : 'robotic-nav-active-line--dark'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
            <div className="pt-2">
              <span className="robotic-cta-shell robotic-cta-shell--gold w-full">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="robotic-metal-btn robotic-metal-btn--nav group !w-full font-sans text-sm font-semibold uppercase tracking-[0.12em] text-white"
                >
                  <span aria-hidden="true" className="robotic-energy-ring robotic-energy-ring--gold" />
                  <span className="robotic-metal-face robotic-gold-face !w-full">
                    <span className="relative z-10">Free Consultation</span>
                    <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </span>
            </div>
          </nav>
        </div>
      )}
    </header>
    </>
  );
}
