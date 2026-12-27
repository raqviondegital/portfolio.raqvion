'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  MessageSquarePlus,
  Search,
  ShieldCheck,
  Star,
  Upload,
  X,
} from 'lucide-react';
import SiteNavbar from '@/components/SiteNavbar';
import SiteFooter from '@/components/SiteFooter';
import PaginationControls from '@/components/PaginationControls';
import type { PublicReview } from '@/app/api/reviews/route';
import { demoReviews } from '@/data/demoReviews';

interface RatingSummary {
  averageRating: number;
  totalApproved: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}

interface PaginationMeta {
  page: number;
  limit: number;
  totalFiltered: number;
  totalPages: number;
}

const EMPTY_SUMMARY: RatingSummary = {
  averageRating: 0,
  totalApproved: 0,
  distribution: { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 },
};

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

export default function ReviewsPageClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlPage = Math.max(1, Number(searchParams.get('page') || '1') || 1);

  const [reviews, setReviews] = useState<PublicReview[]>([]);
  const [summary, setSummary] = useState<RatingSummary>(EMPTY_SUMMARY);
  const [pagination, setPagination] = useState<PaginationMeta>({
    page: 1,
    limit: 6,
    totalFiltered: 0,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [ratingFilter, setRatingFilter] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'highest'>('newest');
  const [perPage, setPerPage] = useState<number>(6);

  const [modalOpen, setModalOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(0);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectName, setProjectName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [message, setMessage] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitState, setSubmitState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const updateUrlPage = (nextPage: number, shouldScroll = true) => {
    const params = new URLSearchParams(searchParams.toString());
    if (nextPage <= 1) {
      params.delete('page');
    } else {
      params.set('page', String(nextPage));
    }
    const qs = params.toString();
    router.push(qs ? `/reviews?${qs}` : '/reviews', { scroll: shouldScroll });
  };

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(searchQuery.trim());
    }, 250);
    return () => window.clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          page: String(urlPage),
          limit: String(perPage),
          sort: sortBy,
        });
        if (debouncedSearch) params.set('search', debouncedSearch);
        if (ratingFilter > 0) params.set('rating', String(ratingFilter));

        const res = await fetch(`/api/reviews?${params.toString()}`, { cache: 'no-store' });
        if (!res.ok || cancelled) return;
        const data = (await res.json()) as {
          reviews?: PublicReview[];
          summary?: RatingSummary;
          pagination?: PaginationMeta;
        };
        if (cancelled) return;
        setReviews(Array.isArray(data.reviews) ? data.reviews : []);
        setSummary(data.summary ?? EMPTY_SUMMARY);
        if (data.pagination) setPagination(data.pagination);
      } catch {
        // Keep graceful fallback
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, [urlPage, perPage, debouncedSearch, ratingFilter, sortBy]);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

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

  const openModal = () => {
    setOpenedAt(Date.now());
    setSubmitState('idle');
    setFeedback('');
    setModalOpen(true);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const allowedTypes = new Set([
      'image/png',
      'image/jpeg',
      'image/jpg',
      'image/webp',
      'image/gif',
    ]);
    if (!allowedTypes.has(file.type.toLowerCase())) {
      setSubmitState('error');
      setFeedback('Please choose a valid raster image file (PNG, JPG, WebP, or GIF).');
      return;
    }
    if (file.size > 350 * 1024) {
      setSubmitState('error');
      setFeedback('Profile photo must be under 350 KB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoUrl(reader.result);
        if (submitState === 'error') {
          setSubmitState('idle');
          setFeedback('');
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmitReview = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitState('submitting');
    setFeedback('');

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          company,
          projectName,
          rating,
          message,
          photoUrl,
          website: honeypot,
          openedAt,
        }),
      });

      const data = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        setSubmitState('error');
        setFeedback(data.error || 'Could not submit your review. Please check your details.');
        return;
      }

      setSubmitState('success');
      setFeedback(
        data.message ||
          'Thank you! Your review has been submitted and is pending moderation.'
      );
      setFullName('');
      setEmail('');
      setCompany('');
      setProjectName('');
      setRating(5);
      setMessage('');
      setPhotoUrl('');
    } catch {
      setSubmitState('error');
      setFeedback('Network error while submitting your review. Please try again.');
    }
  };

  const starRows = useMemo(() => [5, 4, 3, 2, 1] as const, []);

  const showingDemo = !loading && summary.totalApproved === 0;

  const filteredDemo = useMemo(() => {
    if (!showingDemo) return [];
    const q = debouncedSearch.toLowerCase();
    return demoReviews
      .filter((d) => {
        if (ratingFilter > 0 && d.rating !== ratingFilter) return false;
        if (!q) return true;
        return (
          d.fullName.toLowerCase().includes(q) ||
          d.serviceCategory.toLowerCase().includes(q) ||
          d.message.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'oldest') {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        }
        if (sortBy === 'highest') {
          if (b.rating !== a.rating) return b.rating - a.rating;
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      });
  }, [showingDemo, debouncedSearch, ratingFilter, sortBy]);

  const demoTotalPages = Math.max(1, Math.ceil(filteredDemo.length / perPage));
  const demoSafePage = Math.min(urlPage, demoTotalPages);
  const paginatedDemo = filteredDemo.slice(
    (demoSafePage - 1) * perPage,
    demoSafePage * perPage
  );

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F3] font-sans text-[#6F6A63]">
      <SiteNavbar />

      <main className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 lg:px-8 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-[#A98E73] transition-colors hover:text-[#4E463C]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <div className="mt-4 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#0891B2]">
                Verified Client Testimonials
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#4E463C] sm:text-5xl">
                Client Reviews &amp; Ratings
              </h1>
              <p className="mt-3 max-w-2xl font-sans text-base leading-relaxed text-[#6F6A63]">
                Explore authentic feedback from founders, teams, and creators who partnered with
                Raqvion Digital across full-stack engineering, video editing, and growth systems.
              </p>
            </div>

            <span className="robotic-cta-shell robotic-cta-shell--gold">
              <button
                type="button"
                onClick={openModal}
                onPointerMove={handleLiquidMove}
                onPointerLeave={handleLiquidLeave}
                className="robotic-metal-btn group cursor-pointer font-sans text-xs font-semibold uppercase tracking-[0.14em] text-white sm:text-sm"
              >
                <span aria-hidden="true" className="robotic-energy-ring robotic-energy-ring--gold" />
                <span className="robotic-metal-face robotic-gold-face">
                  <MessageSquarePlus className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:scale-110" />
                  <span className="relative z-10">Write a Review</span>
                </span>
              </button>
            </span>
          </div>
        </motion.div>

        {/* Rating Summary */}
        <div className="robotic-review-panel mt-10 p-6 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="flex flex-col items-center justify-center border-b border-[#E7E2DA]/80 pb-6 text-center md:col-span-4 md:border-b-0 md:border-r md:pb-0 md:pr-8">
              <span className="font-serif text-5xl font-bold tracking-tight text-[#4E463C]">
                {summary.totalApproved > 0 ? summary.averageRating.toFixed(1) : '0.0'}
              </span>
              <div className="mt-3 flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`h-5 w-5 ${
                      summary.totalApproved > 0 && star <= Math.round(summary.averageRating)
                        ? 'fill-[#A98E73] text-[#A98E73]'
                        : 'text-[#C8C1B7]'
                    }`}
                  />
                ))}
              </div>
              <p className="mt-2 font-sans text-xs font-medium uppercase tracking-widest text-[#6F6A63]">
                {summary.totalApproved} Approved {summary.totalApproved === 1 ? 'Review' : 'Reviews'}
              </p>
            </div>

            <div className="space-y-2.5 md:col-span-8">
              {starRows.map((star) => {
                const count = summary.distribution[star];
                const pct =
                  summary.totalApproved > 0
                    ? Math.round((count / summary.totalApproved) * 100)
                    : 0;
                return (
                  <div key={star} className="flex items-center gap-3">
                    <span className="flex w-12 items-center gap-1 font-sans text-xs font-semibold text-[#4E463C]">
                      {star}
                      <Star className="h-3.5 w-3.5 fill-[#A98E73] text-[#A98E73]" />
                    </span>
                    <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-[#E7E2DA]">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#0891B2] via-[#14B8A6] to-[#A98E73]"
                      />
                    </div>
                    <span className="w-10 text-right font-sans text-xs text-[#6F6A63]">
                      {count}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Search, Filter & Sort Controls */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6F6A63]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (urlPage !== 1) updateUrlPage(1, false);
              }}
              placeholder="Search by client, project, or keyword..."
              className="w-full rounded-md border border-[#E7E2DA] bg-white py-2.5 pl-10 pr-4 font-sans text-sm text-[#4E463C] outline-none transition-colors focus:border-[#0891B2]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setRatingFilter(0);
                updateUrlPage(1, false);
              }}
              className={`rounded-full border px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors ${
                ratingFilter === 0
                  ? 'border-[#0891B2] bg-[#0891B2]/10 text-[#0891B2]'
                  : 'border-[#E7E2DA] bg-white text-[#6F6A63] hover:border-[#A98E73]'
              }`}
            >
              All Ratings
            </button>
            {starRows.map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => {
                  setRatingFilter(star);
                  updateUrlPage(1, false);
                }}
                className={`inline-flex items-center gap-1 rounded-full border px-3 py-1.5 font-sans text-xs font-semibold transition-colors ${
                  ratingFilter === star
                    ? 'border-[#A98E73] bg-[#A98E73]/15 text-[#4E463C]'
                    : 'border-[#E7E2DA] bg-white text-[#6F6A63] hover:border-[#A98E73]'
                }`}
              >
                {star}
                <Star className="h-3 w-3 fill-[#A98E73] text-[#A98E73]" />
              </button>
            ))}

            <select
              value={sortBy}
              onChange={(e) => {
                setSortBy(e.target.value as 'newest' | 'oldest' | 'highest');
                updateUrlPage(1, false);
              }}
              aria-label="Sort reviews"
              className="ml-auto rounded-md border border-[#E7E2DA] bg-white px-3 py-1.5 font-sans text-xs font-semibold text-[#4E463C] outline-none focus:border-[#0891B2]"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="highest">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="mt-8">
          {showingDemo && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 rounded-md border border-[#A98E73]/35 bg-white/80 px-4 py-3 font-sans text-xs text-[#4E463C]">
              <span>
                <strong>Sample Testimonials:</strong> Displaying clearly labeled demo reviews for
                presentation. No genuine client reviews have been approved yet.
              </span>
              <span className="rounded-full border border-[#A98E73]/40 bg-[#A98E73]/10 px-2.5 py-0.5 font-semibold text-[#4E463C]">
                Demo Mode
              </span>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2, 3, 4, 5].map((n) => (
                <div key={n} className="robotic-review-card h-60 animate-pulse p-7" />
              ))}
            </div>
          ) : showingDemo ? (
            filteredDemo.length === 0 ? (
              <div className="robotic-review-panel flex flex-col items-center justify-center px-6 py-16 text-center">
                <ShieldCheck className="h-10 w-10 text-[#0891B2]" />
                <h2 className="mt-4 font-serif text-xl font-bold text-[#4E463C]">
                  No Demo Reviews Match Your Filter
                </h2>
                <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-[#6F6A63]">
                  Try clearing your search query or selecting a different star rating filter.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {paginatedDemo.map((demo) => (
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

                      <p className="mt-3 font-sans text-sm leading-relaxed text-[#4E463C]">
                        &ldquo;{demo.message}&rdquo;
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-3 border-t border-[#E7E2DA]/80 pt-5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#A98E73]/40 bg-[#4E463C] font-sans text-xs font-bold text-white">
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
            )
          ) : reviews.length === 0 ? (
            <div className="robotic-review-panel flex flex-col items-center justify-center px-6 py-16 text-center">
              <ShieldCheck className="h-10 w-10 text-[#0891B2]" />
              <h2 className="mt-4 font-serif text-xl font-bold text-[#4E463C]">
                {summary.totalApproved === 0
                  ? 'No Published Reviews Yet'
                  : 'No Reviews Match Your Filter'}
              </h2>
              <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-[#6F6A63]">
                {summary.totalApproved === 0
                  ? 'Only moderated and approved client reviews are published here. Be the first to share your experience!'
                  : 'Try clearing your search query or selecting a different star rating filter.'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

                    <p className="mt-3 font-sans text-sm leading-relaxed text-[#4E463C]">
                      &ldquo;{review.message}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-3 border-t border-[#E7E2DA]/80 pt-5">
                    {review.photoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={review.photoUrl}
                        alt={review.fullName}
                        className="h-11 w-11 rounded-full border border-[#A98E73]/40 object-cover"
                      />
                    ) : (
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#A98E73]/40 bg-[#4E463C] font-sans text-xs font-bold text-white">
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

        {/* Upgraded Pagination */}
        <PaginationControls
          currentPage={showingDemo ? demoSafePage : pagination.page}
          totalPages={showingDemo ? demoTotalPages : pagination.totalPages}
          totalItems={showingDemo ? filteredDemo.length : pagination.totalFiltered}
          itemsPerPage={perPage}
          itemLabel={showingDemo ? 'demo reviews' : 'reviews'}
          onPageChange={(nextPage) => updateUrlPage(nextPage, true)}
          onItemsPerPageChange={(nextLimit) => {
            setPerPage(nextLimit);
            updateUrlPage(1, false);
          }}
          perPageOptions={[6, 9]}
        />
      </main>

      <SiteFooter />

      {/* Write a Review Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="write-review-modal-title"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="robotic-review-modal relative max-h-[92vh] w-full max-w-xl overflow-y-auto p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E7E2DA] pb-4">
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#0891B2]">
                  Submit Feedback
                </p>
                <h2
                  id="write-review-modal-title"
                  className="mt-1 font-serif text-2xl font-bold text-[#4E463C]"
                >
                  Write a Review
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close review modal"
                className="rounded-md p-1.5 text-[#6F6A63] transition-colors hover:bg-[#E7E2DA]/60 hover:text-[#4E463C]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="mt-6 space-y-4">
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="rev-name" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]">
                    Full Name *
                  </label>
                  <input
                    id="rev-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Alex Morgan"
                    className="w-full rounded-sm border border-[#E7E2DA] bg-white px-3.5 py-2.5 font-sans text-sm text-[#4E463C] outline-none focus:border-[#0891B2]"
                  />
                </div>

                <div>
                  <label htmlFor="rev-email" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]">
                    Email Address *
                  </label>
                  <input
                    id="rev-email"
                    type="email"
                    required
                    maxLength={150}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-sm border border-[#E7E2DA] bg-white px-3.5 py-2.5 font-sans text-sm text-[#4E463C] outline-none focus:border-[#0891B2]"
                  />
                  <p className="mt-1 font-sans text-[11px] text-[#6F6A63]">
                    Private — never displayed publicly.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="rev-company" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]">
                    Company Name (Optional)
                  </label>
                  <input
                    id="rev-company"
                    type="text"
                    maxLength={100}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full rounded-sm border border-[#E7E2DA] bg-white px-3.5 py-2.5 font-sans text-sm text-[#4E463C] outline-none focus:border-[#0891B2]"
                  />
                </div>

                <div>
                  <label htmlFor="rev-project" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]">
                    Project Name (Optional)
                  </label>
                  <input
                    id="rev-project"
                    type="text"
                    maxLength={120}
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="SaaS Web Platform"
                    className="w-full rounded-sm border border-[#E7E2DA] bg-white px-3.5 py-2.5 font-sans text-sm text-[#4E463C] outline-none focus:border-[#0891B2]"
                  />
                </div>
              </div>

              <div>
                <span className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]">
                  Star Rating *
                </span>
                <div className="flex h-[42px] items-center gap-1.5 rounded-sm border border-[#E7E2DA] bg-white px-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      className="p-0.5 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`h-5 w-5 ${
                          star <= (hoverRating || rating)
                            ? 'fill-[#A98E73] text-[#A98E73]'
                            : 'text-[#C8C1B7]'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="ml-auto font-sans text-xs font-semibold text-[#6F6A63]">
                    {rating}/5
                  </span>
                </div>
              </div>

              <div>
                <label htmlFor="rev-message" className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]">
                  Review Message *
                </label>
                <textarea
                  id="rev-message"
                  required
                  minLength={15}
                  maxLength={1500}
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your experience working with Raqvion Digital..."
                  className="w-full rounded-sm border border-[#E7E2DA] bg-white px-3.5 py-2.5 font-sans text-sm text-[#4E463C] outline-none focus:border-[#0891B2]"
                />
                <p className="mt-1 text-right font-sans text-[11px] text-[#6F6A63]">
                  {message.length}/1500
                </p>
              </div>

              <div>
                <label className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]">
                  Profile Image (Optional)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-[#E7E2DA] bg-white px-3.5 py-2 font-sans text-xs font-semibold text-[#4E463C] transition-colors hover:border-[#0891B2]">
                    <Upload className="h-4 w-4 text-[#0891B2]" />
                    Upload Photo
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                  {photoUrl && (
                    <div className="flex items-center gap-2">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={photoUrl} alt="Preview" className="h-9 w-9 rounded-full border border-[#A98E73] object-cover" />
                      <button type="button" onClick={() => setPhotoUrl('')} className="font-sans text-xs text-[#6F6A63] underline">
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {feedback && (
                <div
                  className={`flex items-start gap-2 rounded-sm border px-3.5 py-2.5 font-sans text-xs ${
                    submitState === 'success'
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                      : 'border-red-300 bg-red-50 text-red-800'
                  }`}
                >
                  {submitState === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />}
                  <span>{feedback}</span>
                </div>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-sm border border-[#E7E2DA] px-4 py-2.5 font-sans text-xs font-semibold uppercase tracking-wider text-[#6F6A63] hover:bg-[#E7E2DA]/50"
                >
                  Cancel
                </button>
                <span className="robotic-cta-shell robotic-cta-shell--gold">
                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="robotic-metal-btn robotic-metal-btn--nav cursor-pointer font-sans text-xs font-semibold uppercase tracking-[0.12em] text-white disabled:opacity-60"
                  >
                    <span aria-hidden="true" className="robotic-energy-ring robotic-energy-ring--gold" />
                    <span className="robotic-metal-face robotic-gold-face">
                      <span className="relative z-10">
                        {submitState === 'submitting' ? 'Submitting...' : 'Submit Review'}
                      </span>
                    </span>
                  </button>
                </span>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
