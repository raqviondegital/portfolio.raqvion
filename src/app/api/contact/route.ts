import { NextResponse } from 'next/server';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field
  openedAt?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_PAYLOAD_BYTES = 16_000;

/**
 * In-memory rate limiting & duplicate tracking.
 * Note: Suitable for a single persistent Node.js server instance.
 * Across multi-instance serverless deployments (e.g., Vercel), state is per-isolate
 * and should be backed by Redis/Upstash if strict global limits are required.
 */
const rateLimitMap = new Map<string, number[]>();
const recentSubmissionsMap = new Map<string, number>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 4;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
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

function isDuplicateSubmission(signature: string): boolean {
  const now = Date.now();
  for (const [key, ts] of recentSubmissionsMap.entries()) {
    if (now - ts >= DUPLICATE_WINDOW_MS) {
      recentSubmissionsMap.delete(key);
    }
  }
  const prev = recentSubmissionsMap.get(signature);
  return Boolean(prev && now - prev < DUPLICATE_WINDOW_MS);
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_PAYLOAD_BYTES) {
    return NextResponse.json(
      { error: 'Request payload is too large.' },
      { status: 413 }
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { error: 'Unable to read request body.' },
      { status: 400 }
    );
  }

  if (rawText.length > MAX_PAYLOAD_BYTES) {
    return NextResponse.json(
      { error: 'Request payload exceeds the maximum allowed size.' },
      { status: 413 }
    );
  }

  let body: ContactPayload;
  try {
    body = JSON.parse(rawText) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  // Honeypot spam check
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json(
      { error: 'Spam verification failed.' },
      { status: 400 }
    );
  }

  // Minimum form completion time check (2 seconds)
  if (typeof body.openedAt === 'number' && Date.now() - body.openedAt < 2000) {
    return NextResponse.json(
      { error: 'Please take a moment to complete the form before submitting.' },
      { status: 429 }
    );
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json(
      { error: 'Please enter your name (2–100 characters).' },
      { status: 400 }
    );
  }

  if (!EMAIL_REGEX.test(email) || email.length > 150) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  if (subject.length < 2 || subject.length > 150) {
    return NextResponse.json(
      { error: 'Please enter a subject (2–150 characters).' },
      { status: 400 }
    );
  }

  if (message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { error: 'Please enter a message (10–3000 characters).' },
      { status: 400 }
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a few minutes before trying again.' },
      { status: 429 }
    );
  }

  const signature = `${email}::${subject.toLowerCase()}::${message.toLowerCase()}`;
  if (isDuplicateSubmission(signature)) {
    return NextResponse.json(
      { error: 'This message was already sent recently. Please wait before resending.' },
      { status: 409 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || 'raqviondegital@gmail.com';
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() || 'Raqvion Digital <onboarding@resend.dev>';

  if (!resendApiKey) {
    return NextResponse.json(
      {
        error:
          'Email delivery is not configured on the server yet. Opening your email client or please contact raqviondegital@gmail.com directly.',
      },
      { status: 503 }
    );
  }

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replaceAll('\n', '<br />');
  const submittedAt = new Date().toUTCString();

  try {
    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject: `[Raqvion Digital] ${subject}`,
        html: `
          <h2>New Contact Inquiry</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <p><strong>Submitted:</strong> ${escapeHtml(submittedAt)}</p>
          <hr />
          <p>${safeMessage}</p>
        `,
      }),
    });

    if (!resendResponse.ok) {
      return NextResponse.json(
        { error: 'Email service failed to deliver your message. Please try again.' },
        { status: 502 }
      );
    }

    recentSubmissionsMap.set(signature, Date.now());

    return NextResponse.json({
      ok: true,
      message: 'Thank you! Your message has been sent.',
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to reach email service. Please try again.' },
      { status: 502 }
    );
  }
}
