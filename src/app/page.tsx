import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import HomePageClient from '@/components/HomePageClient';

export const metadata: Metadata = {
  title:
    'Raqvion Digital | Full Stack Development, Video Editing & Social Media Management',
  description:
    'Raqvion Digital helps brands grow with custom web applications, cinematic video editing, and strategic social media management.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title:
      'Raqvion Digital | Full Stack Development, Video Editing & Social Media Management',
    description:
      'Raqvion Digital helps brands grow with custom web applications, cinematic video editing, and strategic social media management.',
    url: '/',
    type: 'website',
    images: [{ url: '/hero.jpg', width: 1200, height: 800, alt: 'Raqvion Digital' }],
  },
  twitter: {
    card: 'summary_large_image',
    title:
      'Raqvion Digital | Full Stack Development, Video Editing & Social Media Management',
    description:
      'Raqvion Digital helps brands grow with custom web applications, cinematic video editing, and strategic social media management.',
    images: ['/hero.jpg'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  const hasAlphaParrot = fs.existsSync(
    path.join(process.cwd(), 'public', 'animations', 'parrot-shoulder.webm')
  );

  return <HomePageClient hasAlphaParrot={hasAlphaParrot} />;
}
