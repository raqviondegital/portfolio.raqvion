# Raqvion Digital — Complete Website Audit, Bug Fixes & Quality Assurance Report

**Audit Date:** December 27, 2026  
**Workspace:** `d:\new portfolio\raqvion-portfolio`  
**Framework:** Next.js `16.5.3` (App Router + Turbopack)  
**Scope:** End-to-end codebase inspection, bug/security/UX fixing, automated verification, and cross-viewport live browser QA (`320px`–`1920px`) without altering visual design or transmitting live emails/reviews.

---

## 1. Project Overview

### Tech Stack & Core Dependencies (`package.json`)
- **Framework:** `next` `16.5.3` (`cacheComponents: true`, `partialPrefetching: true` in `next.config.ts`)
- **UI Runtime:** `react` `19.3.1`, `react-dom` `19.3.1`
- **Styling:** `tailwindcss` `4.3.3`
- **Motion & Icons:** `framer-motion` `^15.0.3`, `lucide-react` `^1.96.0` (unused `gsap` dependency already absent)
- **Language & Tooling:** `typescript` `^5`, `eslint` `^10`

### Routes & Architecture
- **Public Pages (6):** `/`, `/about`, `/services`, `/projects`, `/reviews`, `/contact`
- **Metadata & Asset Routes:** `/icon.svg`, `/robots.txt` (`src/app/robots.ts`), `/sitemap.xml` (`src/app/sitemap.ts`), `/_not-found`
- **Dynamic API Route Handlers (2):**
  - `POST /api/contact` (`src/app/api/contact/route.ts`) — validated, rate-limited email delivery via Resend REST API
  - `GET`, `POST`, `PATCH /api/reviews` (`src/app/api/reviews/route.ts`) — file-backed JSON review store (`data/reviews.json`) with token-protected moderation

---

## 2. Issues Found

1. **Header Clipping on Tablet (`768px`) and Small Desktop (`1024px`) Viewports** *(Fixed)*
   - Observed in live browser QA (`198463f2-9fb3-435e-a26f-f9012d1429b9`) prior to the navbar fix: at `768×1024` (`md`), rendering the 6-link desktop dock alongside `BrandLogo` and the `Free Consultation` CTA pushed `<nav>` (`x=225.14..759.05`) past the `752.80px` content edge and pushed the CTA off-screen (`x=759.05..939.80`). At `1024×768`, the CTA (`x=919.53..1113.66` vs `1008.80px`) was visibly clipped on the right (`"FREE CONSUL"`).
2. **Next.js 16 Image Quality Runtime Warning** *(Fixed)*
   - `HomePageClient.tsx` used `<Image src="/hero.jpg" quality={85} />` without `images.qualities` configured in `next.config.ts`, triggering a runtime Next.js 16 dev warning.
3. **Next.js 16 Smooth-Scroll Transition Warning** *(Fixed)*
   - `globals.css` sets `html { scroll-behavior: smooth; }`, triggering a Next.js 16 route-transition warning without `data-scroll-behavior="smooth"` on `<html>` in `src/app/layout.tsx`.
4. **Projects Detail Modal Missing `Escape` Key Close & Unconditional Page Reset** *(Fixed)*
   - `ProjectsPageClient.tsx` did not bind `Escape` to close the project detail modal (`selectedProject`), and search/category handlers could call `handlePageChange(1)` even when already on page 1.
5. **Reviews Photo Data URI & Token Comparison Hardening Gaps** *(Fixed)*
   - `src/app/api/reviews/route.ts` needed constant-time admin token verification (`crypto.timingSafeEqual`), an explicit request payload size limit, rejection of `data:image/svg+xml` uploads (XSS vector if rendered as SVG), and rate limiting after field validation rather than before. `src/components/ReviewsPageClient.tsx` needed matching raster-only MIME filtering on the client upload input.
6. **Project Thumbnails & Empty Real Review Store (Advisory)** *(Remaining / Non-Blocking)*
   - Projects currently render fallback icons instead of dedicated project screenshot images, and `/reviews` displays clearly labeled `Demo Review` cards (`0.0 · 0 Approved Reviews`) until verified client reviews are approved.

---

## 3. Bugs Fixed

| File Modified | Exact Fix Applied | Verification Status |
|---|---|---|
| `src/components/SiteNavbar.tsx` | Raised desktop navbar breakpoint from `md` (`768px`) to `lg` (`1024px`) across drawer backdrop, `<nav>` dock, desktop CTA, mobile toggle, and drawer; refined `lg`-tier spacing (`px-2 py-2 text-[13px] gap-1`) while keeping `xl:` (`1280px+`) unchanged; added fallback scroll check (`window.scrollY \|\| document.documentElement.scrollTop \|\| 0`). | Verified in build + live browser (`768px` drawer, `1024px` symmetric `24px` inset, `1280px+` intact) |
| `src/components/BrandLogo.tsx` | Adjusted responsive navbar logo height from `lg:h-[46px]` to `lg:h-10 xl:h-[46px]` so `1024px` keeps comfortable horizontal breathing room while `1280px+` stays unchanged. | Verified in build + live browser (`1024×768`) |
| `src/app/globals.css` | Set `.robotic-metal-btn--nav .robotic-metal-face` horizontal padding to `1rem` below `1280px` and restored `1.45rem` at `@media (min-width: 1280px)`. | Verified in build + live browser (`1024×768` & `1280×800`) |
| `next.config.ts` | Added `images: { qualities: [75, 85] }` to eliminate the Next.js 16 `quality={85}` warning on `/hero.jpg`. | Verified in build + Next dev logs (`0` warnings) |
| `src/app/layout.tsx` | Added `data-scroll-behavior="smooth"` on `<html>`. | Verified in build + Next dev logs (`0` warnings) |
| `src/components/ProjectsPageClient.tsx` | Added `Escape` keydown listener (with cleanup) to close `selectedProject` modal, and guarded `handlePageChange(1)` with `if (urlPage !== 1)`. | Verified via `tsc`, `lint`, `build`, and live browser modal + `Escape` test |
| `src/app/api/reviews/route.ts` | Added `verifyAdminToken` (`crypto.timingSafeEqual`), `SAFE_DATA_IMAGE_PREFIXES` (`png`, `jpeg`, `jpg`, `webp`, `gif` — blocking `svg+xml`), `MAX_REVIEW_PAYLOAD_BYTES = 600_000` (`413`), and moved `isRateLimited(ip)` after field validation. | Verified via live API tests (`400` on SVG data URI & invalid input, `401` on unauth admin `GET`/`PATCH`) |
| `src/components/ReviewsPageClient.tsx` | Restricted client-side profile photo MIME selection to raster formats (`image/png`, `image/jpeg`, `image/jpg`, `image/webp`, `image/gif`). | Verified via `tsc`, `lint`, `build`, and live `/reviews` modal test |

---

## 4. Security Findings

- **Dependency Vulnerabilities:** `npm audit --omit=dev --json` reported **`0` vulnerabilities** (`info: 0, low: 0, moderate: 0, high: 0, critical: 0, total: 0`).
- **Secret Isolation:** `.env.local` is matched by `git check-ignore .env.local`, `git ls-files .env.local` returned `0` tracked entries, and scanning `.next/static` confirmed **`0` occurrences** of `RESEND_API_KEY` or `ADMIN_MODERATION_TOKEN`.
- **Contact & Reviews API Protection (`src/app/api/contact/route.ts`, `src/app/api/reviews/route.ts`):**
  - Payload size limits (`16,000` bytes on `/api/contact`; `600,000` bytes on `/api/reviews`).
  - Honeypot field checks + minimum `2000ms` submission timing guard + duplicate submission protection + per-IP rate limiting.
  - Constant-time admin bearer verification (`crypto.timingSafeEqual`) guarding `GET /api/reviews?scope=admin` and `PATCH /api/reviews` (`401` without valid token).
  - Raster-only upload restriction prevents SVG data URI script/HTML payloads in reviews; Resend contact emails escape HTML-sensitive user input.
- **Static Pattern Check (`src/`):** `0` uses of `suppressHydrationWarning`, `0` JSX `typeof window` render branches, and the only `dangerouslySetInnerHTML` usage is the structured JSON-LD `<script type="application/ld+json">` tag in `src/app/layout.tsx`.
- **Serverless Caveat:** Current rate-limiting (`rateLimitMap` in memory) and file-backed review persistence (`data/reviews.json`) are suitable for local/single-instance Node runtimes; on stateless Vercel serverless functions, rate limits do not share across warm instances and local JSON writes are ephemeral unless backed by persistent storage later.

---

## 5. Performance Findings

- **Build Output:** Next.js `16.5.3` Turbopack compiled in `4.6s`, TypeScript finished in `5.8s`, and all `14/14` static pages generated cleanly (`○` static routes for `/`, `/about`, `/services`, `/projects`, `/reviews`, `/contact`, `/_not-found`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`; `ƒ` dynamic routes for `/api/contact` and `/api/reviews`).
- **Hero Media & Motion:** `/hero.jpg` is served via `next/image` WebP optimization (`q=85`) with configured quality `[75, 85]`, GPU-friendly Framer Motion transforms respect `prefers-reduced-motion`, and zero React hydration errors or Next.js image/scroll warnings occurred in server logs.
- **Bundle Cleanliness:** Unused `gsap` package is already absent, reducing client bundle overhead.

---

## 6. Responsive Testing (`320px`–`1920px`)

*Tested on running `http://localhost:3000` in headless browser QA; classic Windows scrollbar reduces content width by ~`15.2px` vs outer viewport width.*

| Viewport | Outer / Content Width | Horizontal Shift | Header / Layout Result | Notes |
|---|---|---|---|---|
| `320×700` | `304.8 px` | `0` | **PASS** | Single-column hero, stacked CTAs, 2×2 stats grid, hamburger menu |
| `375×812` | `360.0 px` | `0` | **PASS** | Clean mobile `/` + `/projects` + `/reviews`; drawer + `Escape` verified |
| `390×844` | `375.2 px` | `0` | **PASS** | Clean mobile spacing, zero clipping |
| `430×932` | `415.2 px` | `0` | **PASS** | Balanced mobile hero, stats, cards, and footer |
| `768×1024` | `752.8 px` | `0` | **PASS (after fix)** | Uses mobile hamburger (`Open menu` right edge `728.80px`) + drawer (`Escape` closes cleanly) |
| `1024×768` | `1008.8 px` | `0` | **PASS (after fix)** | Logo (`24..206.85`), 6-link nav (`240.43..748.96`), CTA (`782.53..984.80`, symmetric `24.00px` inset) |
| `1280×800` | `1264.8 px` | `0` | **PASS** | Full desktop spacing (`27.49px` right margin on CTA), 4-column stats row |
| `1440×900` | `1424.8 px` | `0` | **PASS** | `/hero.jpg` WebP (`854.88 × 900` px) + smooth scroll sticky navbar transition verified |
| `1920×1080` | `1904.8 px` | `0` | **PASS** | Clean widescreen centering, zero overflow |

---

## 7. SEO & Accessibility

- **SEO & Crawling:** `layout.tsx` configures `metadataBase`, Open Graph, Twitter cards, robots, and `ProfessionalService` JSON-LD using verified contact/social entries (`raqviondegital@gmail.com`, `+92 303 982 1533`). `/sitemap.xml` and `/robots.txt` return HTTP `200`, exposing the 6 public routes while disallowing `/api/` and `/admin/`.
- **Accessibility Verified in Live Browser:**
  - Single mobile drawer toggle with `aria-expanded` (`"false"` ↔ `"true"`), `aria-controls="mobile-nav-drawer"`, backdrop dismiss, and `Escape` close.
  - Project detail modal and Write-a-Review modal both close cleanly on `Escape`.
  - Footer external social links (Instagram, Facebook, GitHub, TikTok, WhatsApp, Gmail) include `target="_blank"` and `rel="noopener noreferrer"`.
  - StatsSection preserves identical SSR and initial client `className`s (`0` hydration mismatches) while respecting `prefers-reduced-motion`.
- **Accessibility Note:** Header navigation transitions from transparent/white text over the dark hero to a frosted light bar (`#F7F6F3/95` with dark text) once `scrollY >= 40`. Smooth-scroll CSS transitions (`duration-300`) need scroll to settle so the bar has time to transition when jumping abruptly.

---

## 8. Test Results

All TypeScript, ESLint, and production build checks ran **after the final code edit**:

| Check | Command / Scope | Outcome |
|---|---|---|
| TypeScript | `npx tsc --noEmit` | **PASS** (exit `0`) |
| ESLint | `npm run lint` | **PASS** (exit `0`) |
| Production Build | `npm run build` (`14/14` static pages + dynamic APIs) | **PASS** (exit `0`) |
| Dependency Audit | `npm audit --omit=dev --json` | **PASS** (`0` vulnerabilities) |
| Live Route HTTP Checks | `GET /`, `/about`, `/services`, `/projects`, `/reviews`, `/contact`, `/sitemap.xml`, `/robots.txt` | **PASS** (all HTTP `200`) |
| Safe API Validation Tests | `POST /api/contact` invalid (`400`) & honeypot (`400`); `GET /api/reviews` (`200`); `GET /api/reviews?scope=admin` (`401`); `PATCH /api/reviews` (`401`); `POST /api/reviews` invalid (`400`) & SVG URI (`400`) | **PASS** (expected rejection codes; **no** live email sent and **no** test review persisted) |
| Secret Bundle & Git Check | `.next/static` scan + `git check-ignore .env.local` + `git ls-files .env.local` | **PASS** (`0` secret leaks, `.env.local` ignored & untracked) |
| Browser Console & Hydration | Multi-route & responsive browser QA across `320px`–`1920px` (`/` + `/projects` + `/reviews` mobile + modals) | **PASS** (`0` console errors, `0` hydration errors, `0` broken images) |

---

## 9. Remaining Issues

1. **Vercel Deployment Storage & Rate-Limiting Limitation (Architectural):** `data/reviews.json` writes are ephemeral on serverless deployments, and in-memory `rateLimitMap` does not share limits across serverless instances. For persistent review moderation or cross-instance rate limiting in production, add a persistent store when ready.
2. **Production `NEXT_PUBLIC_SITE_URL` Environment Variable:** `.env.local` uses `http://localhost:3000` for local development; ensure production deployment environment variables set `NEXT_PUBLIC_SITE_URL` to the live canonical domain so `sitemap.xml`, `robots.txt`, and `metadataBase` canonical URLs match production.
3. **Optional Visual Content:** Projects currently display icon cards without project screenshots, and `/reviews` shows clearly labeled demo reviews until real client testimonials are submitted and approved.
4. **Unused `testimonials` Export (`src/data/siteData.ts`):** Present in data file as legacy non-rendered export after homepage deduplication; harmless, safe to clean up whenever convenient.

---

## 10. Final Project Status

- **Production Readiness:** **Ready for portfolio presentation and deployment** (after setting the production `NEXT_PUBLIC_SITE_URL` and Resend/moderation secrets in the hosting environment).
- **Summary:** Zero TypeScript errors, zero ESLint errors, passing Next.js `16.5.3` production build, zero React hydration mismatches across all viewports (`320px`–`1920px`), clean tablet (`768px`) and desktop (`1024px`–`1920px`) navbar fit, hardened reviews/contact API validation and admin token comparison, and preserved Raqvion Digital brand design.
