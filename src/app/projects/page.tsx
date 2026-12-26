import { Suspense } from 'react';
import type { Metadata } from 'next';
import ProjectsPageClient from '@/components/ProjectsPageClient';

export const metadata: Metadata = {
  title: 'Projects | Raqvion Digital',
  description:
    'Explore Raqvion Digital full-stack web applications, EdTech platforms, and e-commerce builds.',
  alternates: { canonical: '/projects' },
  openGraph: {
    title: 'Projects | Raqvion Digital',
    description:
      'Explore Raqvion Digital full-stack web applications, EdTech platforms, and e-commerce builds.',
    url: '/projects',
    type: 'website',
    images: [{ url: '/hero.jpg', width: 1200, height: 800, alt: 'Raqvion Digital Projects' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects | Raqvion Digital',
    description:
      'Explore Raqvion Digital full-stack web applications, EdTech platforms, and e-commerce builds.',
    images: ['/hero.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F7F6F3]" />}>
      <ProjectsPageClient />
    </Suspense>
  );
}
