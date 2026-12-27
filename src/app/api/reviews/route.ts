import { NextResponse } from 'next/server';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export interface StoredReview {
  id: string;
  fullName: string;
  email: string;
  company?: string;
  projectName?: string;
  rating: number;
  message: string;
  photoUrl?: string;
  status: 'pending' | 'approved' | 'rejected';
  verified: boolean;
  createdAt: string;
}

export interface PublicReview {
  id: string;
  fullName: string;
  company?: string;
  projectName?: string;
  rating: number;
  message: string;
  photoUrl?: string;
  verified: boolean;
  createdAt: string;
}

interface CreateReviewPayload {
  fullName?: unknown;
  email?: unknown;
  company?: unknown;
  projectName?: unknown;
  rating?: unknown;
  message?: unknown;
  photoUrl?: unknown;
  website?: unknown; // Honeypot
  openedAt?: unknown;
}

interface ModerateReviewPayload {
  id?: unknown;
  status?: unknown;
  verified?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATA_DIR = path.join(process.cwd(), 'data');
const REVIEWS_FILE = path.join(DATA_DIR, 'reviews.json');
const MAX_REVIEW_PAYLOAD_BYTES = 600_000;
const SAFE_DATA_IMAGE_PREFIXES = [
  'data:image/png;base64,',
  'data:image/jpeg;base64,',
  'data:image/jpg;base64,',
  'data:image/webp;base64,',
  'data:image/gif;base64,',
];

function verifyAdminToken(authHeader: string | null, adminToken: string | undefined): boolean {
  if (!adminToken || !authHeader || !authHeader.startsWith('Bearer ')) {
    return false;
  }
  const provided = Buffer.from(authHeader.slice('Bearer '.length), 'utf8');
  const expected = Buffer.from(adminToken, 'utf8');
  if (provided.length !== expected.length) {
    return false;
  }
  return crypto.timingSafeEqual(provided, expected);
}

// In-memory rate limit map (IP -> timestamps)
const rateLimitMap = new Map<string, number[]>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 3;

async function readStoredReviews(): Promise<StoredReview[]> {
  try {
    const raw = await fs.readFile(REVIEWS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StoredReview[]) : [];
  } catch {
    return [];
  }
}

async function writeStoredReviews(reviews: StoredReview[]): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(REVIEWS_FILE, JSON.stringify(reviews, null, 2), 'utf-8');
}

function toPublicReview(review: StoredReview): PublicReview {
  return {
    id: review.id,
    fullName: review.fullName,
    company: review.company || undefined,
    projectName: review.projectName || undefined,
    rating: review.rating,
    message: review.message,
    photoUrl: review.photoUrl || undefined,
    verified: review.verified,
    createdAt: review.createdAt,
  };
}

function computeSummary(approved: PublicReview[]) {
  const totalApproved = approved.length;
  const distribution: Record<1 | 2 | 3 | 4 | 5, number> = {
    5: 0,
    4: 0,
    3: 0,
    2: 0,
    1: 0,
  };

  let sum = 0;
  for (const r of approved) {
    const star = Math.min(5, Math.max(1, Math.round(r.rating))) as 1 | 2 | 3 | 4 | 5;
    distribution[star] += 1;
    sum += r.rating;
  }

  const averageRating = totalApproved > 0 ? Number((sum / totalApproved).toFixed(1)) : 0;

  return {
    averageRating,
    totalApproved,
    distribution,
  };
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0]?.trim() || 'unknown';
  }
  return request.headers.get('x-real-ip') || 'local';
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateLimitMap.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

function isValidPhotoUrl(value: string): boolean {
  if (!value) return true;
  const lower = value.toLowerCase();
  if (lower.startsWith('data:image/')) {
    // Allow only safe raster base64 image payloads (~350KB); block data:image/svg+xml
    return (
      SAFE_DATA_IMAGE_PREFIXES.some((prefix) => lower.startsWith(prefix)) &&
      value.length <= 480_000
    );
  }
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const scope = url.searchParams.get('scope');
  const allReviews = await readStoredReviews();

  if (scope === 'admin') {
    const adminToken = process.env.ADMIN_MODERATION_TOKEN;
    const authHeader = request.headers.get('authorization');
    if (!verifyAdminToken(authHeader, adminToken)) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }
    return NextResponse.json({
      reviews: allReviews.map((r) => ({
        ...toPublicReview(r),
        status: r.status,
      })),
    });
  }

  const allApproved = allReviews
    .filter((r) => r.status === 'approved')
    .map(toPublicReview);

  const summary = computeSummary(allApproved);

  const search = (url.searchParams.get('search') || '').trim().toLowerCase();
  const ratingParam = Number(url.searchParams.get('rating') || '0');
  const sort = url.searchParams.get('sort') || 'newest';
  const pageParam = Math.max(1, Number(url.searchParams.get('page') || '1') || 1);
  const limitParam = Math.min(50, Math.max(1, Number(url.searchParams.get('limit') || '6') || 6));

  let filtered = allApproved;

  if (search) {
    filtered = filtered.filter(
      (r) =>
        r.fullName.toLowerCase().includes(search) ||
        (r.company && r.company.toLowerCase().includes(search)) ||
        (r.projectName && r.projectName.toLowerCase().includes(search)) ||
        r.message.toLowerCase().includes(search)
    );
  }

  if (Number.isInteger(ratingParam) && ratingParam >= 1 && ratingParam <= 5) {
    filtered = filtered.filter((r) => Math.round(r.rating) === ratingParam);
  }

  filtered = [...filtered].sort((a, b) => {
    if (sort === 'oldest') {
      return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    }
    if (sort === 'highest') {
      if (b.rating !== a.rating) return b.rating - a.rating;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    // newest
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const totalFiltered = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalFiltered / limitParam));
  const safePage = Math.min(pageParam, totalPages);
  const start = (safePage - 1) * limitParam;
  const paginated = filtered.slice(start, start + limitParam);

  return NextResponse.json({
    reviews: paginated,
    summary,
    pagination: {
      page: safePage,
      limit: limitParam,
      totalFiltered,
      totalPages,
    },
  });
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_REVIEW_PAYLOAD_BYTES) {
    return NextResponse.json(
      { error: 'Request payload is too large.' },
      { status: 413 }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json({ error: 'Unable to read request body.' }, { status: 400 });
  }

  if (rawText.length > MAX_REVIEW_PAYLOAD_BYTES) {
    return NextResponse.json(
      { error: 'Request payload exceeds the maximum allowed size.' },
      { status: 413 }
    );
  }

  let body: CreateReviewPayload;
  try {
    body = JSON.parse(rawText) as CreateReviewPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  // Honeypot spam check
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ error: 'Spam check failed.' }, { status: 400 });
  }

  // Minimum time-to-submit check (2 seconds)
  if (typeof body.openedAt === 'number' && Date.now() - body.openedAt < 2000) {
    return NextResponse.json(
      { error: 'Please take a moment to complete your review before submitting.' },
      { status: 429 }
    );
  }

  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const company = typeof body.company === 'string' ? body.company.trim() : '';
  const projectName = typeof body.projectName === 'string' ? body.projectName.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';
  const photoUrl = typeof body.photoUrl === 'string' ? body.photoUrl.trim() : '';
  const rating = typeof body.rating === 'number' ? Math.round(body.rating) : NaN;

  if (fullName.length < 2 || fullName.length > 80) {
    return NextResponse.json(
      { error: 'Please enter your full name (2–80 characters).' },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 150) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  if (company.length > 100) {
    return NextResponse.json(
      { error: 'Company name must be 100 characters or fewer.' },
      { status: 400 }
    );
  }

  if (projectName.length > 120) {
    return NextResponse.json(
      { error: 'Project name must be 120 characters or fewer.' },
      { status: 400 }
    );
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json(
      { error: 'Please select a star rating between 1 and 5.' },
      { status: 400 }
    );
  }

  if (message.length < 15 || message.length > 1500) {
    return NextResponse.json(
      { error: 'Please enter a review message (15–1500 characters).' },
      { status: 400 }
    );
  }

  if (!isValidPhotoUrl(photoUrl)) {
    return NextResponse.json(
      { error: 'Profile photo must be a valid image URL or raster image (PNG, JPG, WebP, GIF) under 350 KB.' },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many review submissions. Please try again later.' },
      { status: 429 }
    );
  }

  const existing = await readStoredReviews();

  // Prevent duplicate submissions from the same email within 24 hours or identical message
  const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
  const normalizedMessage = message.toLowerCase();
  const isDuplicate = existing.some(
    (item) =>
      (item.email === email && new Date(item.createdAt).getTime() > oneDayAgo) ||
      item.message.trim().toLowerCase() === normalizedMessage
  );

  if (isDuplicate) {
    return NextResponse.json(
      { error: 'A review from this email or with identical text was already submitted recently.' },
      { status: 409 }
    );
  }

  const newReview: StoredReview = {
    id: crypto.randomUUID(),
    fullName,
    email,
    company: company || undefined,
    projectName: projectName || undefined,
    rating,
    message,
    photoUrl: photoUrl || undefined,
    status: 'pending',
    verified: false,
    createdAt: new Date().toISOString(),
  };

  try {
    await writeStoredReviews([newReview, ...existing]);
  } catch {
    return NextResponse.json(
      {
        error:
          'Persistent storage is unavailable in this hosting environment. Please configure a database to save reviews.',
      },
      { status: 500 }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      status: 'pending',
      message:
        'Thank you! Your review has been submitted and is currently pending moderation before publishing.',
    },
    { status: 201 }
  );
}

export async function PATCH(request: Request) {
  const adminToken = process.env.ADMIN_MODERATION_TOKEN;
  const authHeader = request.headers.get('authorization');

  if (!verifyAdminToken(authHeader, adminToken)) {
    return NextResponse.json({ error: 'Unauthorized moderation request.' }, { status: 401 });
  }

  let body: ModerateReviewPayload;
  try {
    body = (await request.json()) as ModerateReviewPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const id = typeof body.id === 'string' ? body.id.trim() : '';
  const status = body.status;

  if (!id || (status !== 'approved' && status !== 'rejected' && status !== 'pending')) {
    return NextResponse.json({ error: 'Invalid review ID or moderation status.' }, { status: 400 });
  }

  const reviews = await readStoredReviews();
  const idx = reviews.findIndex((r) => r.id === id);

  if (idx === -1) {
    return NextResponse.json({ error: 'Review not found.' }, { status: 404 });
  }

  reviews[idx] = {
    ...reviews[idx],
    status,
    verified: typeof body.verified === 'boolean' ? body.verified : reviews[idx].verified,
  };

  await writeStoredReviews(reviews);

  return NextResponse.json({
    ok: true,
    review: {
      ...toPublicReview(reviews[idx]),
      status: reviews[idx].status,
    },
  });
}
