'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Star } from 'lucide-react';
import type { PublicReview } from '@/app/api/reviews/route';
import { demoReviews } from '@/data/demoReviews';

interface RatingSummary {
  averageRating: number;
  totalApproved: number;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

function formatReviewDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function ReviewsSection() {
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [summary, setSummary] = useState<RatingSummary>({
    averageRating: 0,
    totalApproved: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function loadPreview() {
      try {
        const res = await fetch('/api/reviews?limit=3&sort=highest', { cache: 'no-store' });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as {
          reviews?: PublicReview[];
          summary?: RatingSummary;
        };
        if (cancelled) return;
        setReviews(Array.isArray(data.reviews) ? data.reviews.slice(0, 3) : []);
        if (data.summary) setSummary(data.summary);
      } catch {
        // Keep graceful fallback
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void loadPreview();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleLiquidMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const py = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    el.style.setProperty('--mx', `${(px * 100).toFixed(2)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(2)}%`);
    el.style.setProperty('--tilt-x', `${((0.5 - py) * 5).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${((px - 0.5) * 6).toFixed(2)}deg`);
    el.style.setProperty('--mag-x', `${((px - 0.5) * 5).toFixed(2)}px`);
    el.style.setProperty('--mag-y', `${((py - 0.5) * 3).toFixed(2)}px`);
  };

  const handleLiquidLeave = (e: React.PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    el.style.setProperty('--mx', '50%');
    el.style.setProperty('--my', '50%');
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--mag-x', '0px');
    el.style.setProperty('--mag-y', '0px');
  };

  const showingDemo = !loading && reviews.length === 0;
  const previewDemoItems = demoReviews.slice(0, 3);

  return (
    <section
      id="reviews"
      className="border-t border-[#E7E2DA] bg-[#F7F6F3] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Header + Rating Badge + View All Reviews Button */}
        <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#0891B2]">
              {showingDemo ? 'Sample Testimonial Preview' : 'Verified Client Feedback'}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#4E463C] sm:text-4xl">
              Client Reviews
            </h2>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#A98E73]/30 bg-white/80 px-3 py-1">
                <Star className="h-4 w-4 fill-[#A98E73] text-[#A98E73]" />
                <span className="font-sans text-xs font-bold text-[#4E463C]">
                  {summary.totalApproved > 0 ? summary.averageRating.toFixed(1) : '0.0'}
                </span>
                <span className="font-sans text-xs text-[#6F6A63]">
                  ({summary.totalApproved} approved{' '}
                  {summary.totalApproved === 1 ? 'review' : 'reviews'})
                </span>
              </div>
              {showingDemo && (
                <span className="font-sans text-xs text-[#6F6A63]">
                  Showing labeled demo reviews until client reviews are approved
                </span>
              )}
            </div>
          </div>

          <span className="robotic-cta-shell robotic-cta-shell--gold">
            <Link
              href="/reviews"
              onPointerMove={handleLiquidMove}
              onPointerLeave={handleLiquidLeave}
              className="robotic-metal-btn group font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white sm:text-sm"
            >
              <span aria-hidden="true" className="robotic-energy-ring robotic-energy-ring--gold" />
              <span className="robotic-metal-face robotic-gold-face">
                <span className="relative z-10">View All Reviews</span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1" />
              </span>
            </Link>
          </span>
        </div>

        {/* 3 Featured Reviews Preview (Real Approved Reviews, or Labeled Demo Reviews when 0 approved) */}
        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[0, 1, 2].map((skeleton) => (
                <div key={skeleton} className="robotic-review-card h-56 animate-pulse p-7" />
              ))}
            </div>
          ) : showingDemo ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {previewDemoItems.map((demo) => (
                <article
                  key={demo.id}
                  className="robotic-review-card flex h-full flex-col justify-between p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= demo.rating
                                ? 'fill-[#A98E73] text-[#A98E73]'
                                : 'text-[#C8C1B7]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center rounded-full border border-[#A98E73]/40 bg-[#A98E73]/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#4E463C]">
                        Demo Review
                      </span>
                    </div>

                    <p className="mt-3 font-sans text-[11px] font-semibold uppercase tracking-widest text-[#0891B2]">
                      {demo.serviceCategory}
                    </p>

                    <p className="mt-3 line-clamp-4 font-sans text-sm leading-relaxed text-[#4E463C]">
                      &ldquo;{demo.message}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#E7E2DA]/80 pt-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#A98E73]/40 bg-[#4E463C] font-sans text-xs font-bold text-white">
                      {getInitials(demo.fullName)}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-base font-bold text-[#4E463C]">
                        {demo.fullName}
                      </p>
                      <p className="truncate font-sans text-xs text-[#6F6A63]">
                        Sample Testimonial • {formatReviewDate(demo.createdAt)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="robotic-review-card flex h-full flex-col justify-between p-7"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            className={`h-4 w-4 ${
                              star <= review.rating
                                ? 'fill-[#A98E73] text-[#A98E73]'
                                : 'text-[#C8C1B7]'
                            }`}
                          />
                        ))}
                      </div>
                      {review.verified && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#0891B2]/30 bg-[#0891B2]/10 px-2.5 py-0.5 font-sans text-[11px] font-semibold text-[#0891B2]">
                          <ShieldCheck className="h-3.5 w-3.5" />
                          Verified
                        </span>
                      )}
                    </div>

                    {review.projectName && (
                      <p className="mt-3 font-sans text-[11px] font-semibold uppercase tracking-widest text-[#0891B2]">
                        {review.projectName}
                      </p>
                    )}

                    <p className="mt-3 line-clamp-4 font-sans text-sm leading-relaxed text-[#4E463C]">
                      &ldquo;{review.message}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#E7E2DA]/80 pt-5">
                    {review.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={review.photoUrl}
                        alt={review.fullName}
                        className="h-10 w-10 rounded-full border border-[#A98E73]/40 object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#A98E73]/40 bg-[#4E463C] font-sans text-xs font-bold text-white">
                        {getInitials(review.fullName)}
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-base font-bold text-[#4E463C]">
                        {review.fullName}
                      </p>
                      <p className="truncate font-sans text-xs text-[#6F6A63]">
                        {review.company ? `${review.company} • ` : ''}
                        {formatReviewDate(review.createdAt)}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
