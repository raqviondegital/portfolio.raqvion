import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { socialLinksConfig } from '@/data/socialLinks';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://raqviondigital.com').replace(
  /\/+$/,
  ''
);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title:
    'Raqvion Digital | Full Stack Development, Video Editing & Social Media Management',
  description:
    'Raqvion Digital helps brands grow with custom web applications, cinematic video editing, and strategic social media management.',
  openGraph: {
    siteName: 'Raqvion Digital',
    title:
      'Raqvion Digital | Full Stack Development, Video Editing & Social Media Management',
    description:
      'Raqvion Digital helps brands grow with custom web applications, cinematic video editing, and strategic social media management.',
    type: 'website',
    images: [
      {
        url: '/hero.jpg',
        width: 1200,
        height: 800,
        alt: 'Raqvion Digital',
      },
    ],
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

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Raqvion Digital',
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  image: `${siteUrl}/hero.jpg`,
  email: 'raqviondegital@gmail.com',
  telephone: '+923039821533',
  description:
    'Full Stack Development, Cinematic Video Editing, and Strategic Social Media Management.',
  sameAs: socialLinksConfig
    .map((item) => item.url)
    .filter((url) => Boolean(url) && !url.startsWith('mailto:')),
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
