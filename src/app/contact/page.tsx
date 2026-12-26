import { Suspense } from 'react';
import type { Metadata } from 'next';
import ContactPageClient from '@/components/ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact | Raqvion Digital',
  description:
    'Get in touch with Raqvion Digital for full-stack web development, video editing, and social media management.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact | Raqvion Digital',
    description:
      'Get in touch with Raqvion Digital for full-stack web development, video editing, and social media management.',
    url: '/contact',
    type: 'website',
    images: [{ url: '/hero.jpg', width: 1200, height: 800, alt: 'Contact Raqvion Digital' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Raqvion Digital',
    description:
      'Get in touch with Raqvion Digital for full-stack web development, video editing, and social media management.',
    images: ['/hero.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F6F3]" />}>
      <ContactPageClient />
    </Suspense>
  );
}
