import { Suspense } from 'react';
import type { Metadata } from 'next';
import ReviewsPageClient from '@/components/ReviewsPageClient';

export const metadata: Metadata = {
  title: 'Client Reviews & Ratings | Raqvion Digital',
  description:
    'Read verified client reviews, project ratings, and testimonials for Raqvion Digital across full-stack development, video editing, and social media management.',
  alternates: { canonical: '/reviews' },
  openGraph: {
    title: 'Client Reviews & Ratings | Raqvion Digital',
    description:
      'Read verified client reviews, project ratings, and testimonials for Raqvion Digital across full-stack development, video editing, and social media management.',
    url: '/reviews',
    type: 'website',
    images: [{ url: '/hero.jpg', width: 1200, height: 800, alt: 'Raqvion Digital Reviews' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Client Reviews & Ratings | Raqvion Digital',
    description:
      'Read verified client reviews, project ratings, and testimonials for Raqvion Digital across full-stack development, video editing, and social media management.',
    images: ['/hero.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function ReviewsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F6F3]" />}>
      <ReviewsPageClient />
    </Suspense>
  );
}
