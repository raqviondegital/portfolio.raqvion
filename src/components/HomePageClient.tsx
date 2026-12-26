'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Play, Quote } from 'lucide-react';
import SiteNavbar from '@/components/SiteNavbar';
import SiteFooter from '@/components/SiteFooter';
import ReviewsSection from '@/components/ReviewsSection';
import { projects, quickActions, stats, testimonials } from '@/data/siteData';

const fadeUpVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export default function HomePageClient() {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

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

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F3] font-sans text-[#6F6A63]">
      <SiteNavbar transparentOverHero />

      <main>
        {/* 1. Hero Section */}
        <section
          id="home"
          className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#6E675E] pt-28 pb-16 text-white sm:pt-32 lg:pt-36"
        >
          <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[55%]">
            <Image
              src="/hero.jpg"
              alt="Raqvion Digital founder portrait"
              fill
              priority
              quality={85}
              sizes="(max-width: 768px) 100vw, 55vw"
              className="object-cover object-[center_20%] grayscale contrast-110 brightness-105 md:object-[center_28%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#6E675E] opacity-90 mix-blend-color"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#6E675E]/90 via-[#6E675E]/72 to-[#6E675E]/55 md:from-[#6E675E] md:via-[#6E675E]/85 md:to-[#6E675E]/30"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#6E675E]/60 to-transparent"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(43,37,31,0.45)_100%)]"
          />

          <div className="relative z-30 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div>
              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="max-w-3xl font-serif text-4xl font-bold leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl md:text-7xl lg:text-8xl"
              >
                Raqvion Digital
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.16,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4 max-w-xl font-sans text-base leading-relaxed text-white/90 sm:text-lg md:text-2xl"
              >
                Code, motion, and social systems that scale.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.55,
                  delay: 0.26,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <span className="robotic-cta-shell robotic-cta-shell--gold">
                  <Link
                    href="/contact"
                    onPointerMove={handleLiquidMetalMove}
                    onPointerLeave={handleLiquidMetalLeave}
                    onPointerCancel={handleLiquidMetalLeave}
                    className="robotic-metal-btn group font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white sm:text-sm"
                  >
                    <span aria-hidden="true" className="robotic-energy-ring robotic-energy-ring--gold" />
                    <span className="robotic-metal-face robotic-gold-face">
                      <span className="relative z-10">Free Consultation</span>
                      <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
                    </span>
                  </Link>
                </span>

                <span className="robotic-cta-shell robotic-cta-shell--chrome">
                  <Link
                    href="/projects"
                    onPointerMove={handleLiquidMetalMove}
                    onPointerLeave={handleLiquidMetalLeave}
                    onPointerCancel={handleLiquidMetalLeave}
                    className="robotic-metal-btn group font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white sm:text-sm"
                  >
                    <span aria-hidden="true" className="robotic-energy-ring robotic-energy-ring--chrome" />
                    <span className="robotic-metal-face robotic-chrome-face">
                      <Play className="relative z-10 h-3.5 w-3.5 text-[#67E8F9] transition-transform duration-300 ease-out group-hover:scale-110" />
                      <span className="relative z-10">View My Work</span>
                    </span>
                  </Link>
                </span>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 2. Quick Actions */}
        <section className="border-b border-[#E7E2DA] bg-[#F7F6F3] py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={fadeUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 'some' }}
              className="grid grid-cols-1 divide-y divide-[#E7E2DA] md:grid-cols-3 md:divide-x md:divide-y-0"
            >
              {quickActions.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex items-start gap-4 py-6 transition-colors md:px-8 md:py-0 first:md:pl-0 last:md:pr-0"
                  >
                    <Icon className="mt-1 h-7 w-7 shrink-0 text-[#A98E73]" />
                    <div>
                      <h2 className="font-serif text-xl font-bold text-[#4E463C] transition-colors group-hover:text-[#A98E73]">
                        {item.title}
                      </h2>
                      <p className="mt-2 font-sans text-sm leading-relaxed text-[#6F6A63]">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* 3. Stats Counter */}
        <section className="bg-[#F7F6F3] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-y-4 text-center sm:gap-y-0 sm:divide-x sm:divide-[#E7E2DA] lg:grid-cols-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  variants={fadeUpVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 'some' }}
                  custom={index * 0.1}
                  className="px-4 py-6"
                >
                  <p className="font-serif text-4xl font-bold tracking-tight text-[#5D544B] sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 font-sans text-xs font-medium uppercase tracking-widest text-[#6F6A63]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Featured Projects Preview */}
        <section className="border-t border-[#E7E2DA] bg-white py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-[#4E463C] sm:text-4xl">
                  Our Recent Digital Masterpieces
                </h2>
                <div className="mx-auto mt-4 h-0.5 w-16 bg-[#A98E73] md:mx-0" />
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-[#A98E73] transition-colors hover:text-[#4E463C]"
              >
                View All Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {projects.slice(0, 3).map((project) => {
                const PreviewIcon = project.icon;
                const showImage = Boolean(project.image) && !failedImages[project.slug];
                return (
                  <article
                    key={project.slug}
                    className="group flex flex-col overflow-hidden rounded-sm border border-[#E7E2DA] bg-[#F7F6F3] transition duration-300 hover:shadow-md"
                  >
                    <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-[#EDEAE4] text-[#A98E73]">
                      {showImage && project.image ? (
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [project.slug]: true,
                            }))
                          }
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <PreviewIcon className="h-12 w-12 transition-transform duration-300 group-hover:scale-110" />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap gap-3">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="font-sans text-[11px] font-semibold uppercase tracking-wider text-[#6F6A63]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <h3 className="mt-3 font-serif text-xl font-bold text-[#4E463C]">
                          {project.title}
                        </h3>
                        <p className="mt-2.5 font-sans text-sm leading-relaxed text-[#6F6A63]">
                          {project.description}
                        </p>
                      </div>

                      <div className="mt-6 border-t border-[#E7E2DA] pt-4">
                        <Link
                          href="/projects"
                          className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#A98E73] transition-colors hover:text-[#937A62]"
                        >
                          <span>Explore Project</span>
                          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. Testimonials Preview */}
        <section className="border-t border-[#E7E2DA] bg-white py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="font-serif text-3xl font-bold tracking-tight text-[#4E463C] sm:text-4xl">
                What Our Clients Say
              </h2>
              <div className="mx-auto mt-4 h-0.5 w-16 bg-[#A98E73]" />
            </div>

            <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
              {testimonials.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between rounded-sm border border-[#E7E2DA] bg-white p-8 transition duration-300 hover:shadow-md"
                >
                  <div>
                    <Quote className="mb-5 h-7 w-7 text-[#A98E73]" />
                    <p className="font-sans text-sm italic leading-relaxed text-[#6F6A63]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#E7E2DA] pt-5">
                    <p className="font-serif text-base font-bold text-[#4E463C]">{item.name}</p>
                    <p className="mt-1 font-sans text-xs uppercase tracking-widest text-[#6F6A63]">
                      {item.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Reviews Preview (3 Featured + View All Reviews -> /reviews) */}
        <ReviewsSection />

        {/* 7. CTA Band */}
        <section className="bg-[#5D544B] py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-white">Let us help you!</h2>
              <p className="mt-2 font-sans text-sm text-[#D8D2CA] sm:text-base">
                Custom web applications, cinematic video edits, and strategic social growth — your
                next digital win starts here.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-[#A98E73] px-7 py-3.5 font-sans text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#937A62]"
            >
              CONTACT US
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
