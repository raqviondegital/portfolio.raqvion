import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import SiteNavbar from '@/components/SiteNavbar';
import SiteFooter from '@/components/SiteFooter';
import { stats } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'About | Raqvion Digital',
  description:
    'Learn about Raqvion Digital — combining full-stack web development, cinematic video editing, and strategic social media management under one roof.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About | Raqvion Digital',
    description:
      'Learn about Raqvion Digital — combining full-stack web development, cinematic video editing, and strategic social media management under one roof.',
    url: '/about',
    type: 'website',
    images: [{ url: '/hero.jpg', width: 1200, height: 800, alt: 'About Raqvion Digital' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About | Raqvion Digital',
    description:
      'Learn about Raqvion Digital — combining full-stack web development, cinematic video editing, and strategic social media management under one roof.',
    images: ['/hero.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F3] font-sans text-[#6F6A63]">
      <SiteNavbar />

      <main className="pt-28 lg:pt-32">
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-[#A98E73] transition-colors hover:text-[#4E463C]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>

            <div className="mt-6 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#A98E73]">
                  About Raqvion Digital
                </p>
                <h1 className="mt-3 font-serif text-4xl font-bold tracking-tight text-[#4E463C] sm:text-5xl">
                  Engineering, Visual Storytelling &amp; Growth Under One Roof
                </h1>
                <div className="mt-4 h-0.5 w-16 bg-[#A98E73]" />
                <p className="mt-6 font-sans text-base leading-relaxed text-[#6F6A63]">
                  Founded by Haseeb, Raqvion Digital is a focused studio
                  combining full-stack web development, cinematic video editing,
                  and strategic social media management—so your product, brand
                  story, and audience growth move in sync without agency bloat.
                </p>
                <p className="mt-5 border-l-2 border-[#A98E73] pl-4 font-sans text-xs leading-relaxed text-[#6F6A63]">
                  Rooted in structured remote instruction and online Quran
                  learning systems, we bring clarity, discipline, and dependable
                  delivery to every client engagement.
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 rounded-sm bg-[#4E463C] px-6 py-3 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#3A332B]"
                  >
                    Explore Projects
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-sm border border-[#A98E73] px-6 py-3 font-sans text-sm font-semibold text-[#4E463C] transition-colors hover:bg-[#A98E73] hover:text-white"
                  >
                    Start a Conversation
                  </Link>
                </div>
              </div>

              <div className="rounded-sm border border-[#E7E2DA] bg-white p-8 shadow-sm lg:col-span-5">
                <h2 className="font-serif text-xl font-bold text-[#3E362E]">
                  One Studio, Three Pillars
                </h2>
                <ul className="mt-6 space-y-5">
                  <li className="border-b border-[#E7E2DA] pb-4">
                    <p className="font-serif text-base font-bold text-[#5D544B]">
                      Full-Stack Development
                    </p>
                    <p className="mt-1 font-sans text-sm text-[#6F6A63]">
                      Fast, maintainable Next.js applications, POS tools, and
                      custom platforms built for real operations.
                    </p>
                  </li>
                  <li className="border-b border-[#E7E2DA] pb-4">
                    <p className="font-serif text-base font-bold text-[#5D544B]">
                      Cinematic Video Editing
                    </p>
                    <p className="mt-1 font-sans text-sm text-[#6F6A63]">
                      Retention-focused pacing, clean color grading, and crisp
                      sound design for YouTube and short-form reels.
                    </p>
                  </li>
                  <li>
                    <p className="font-serif text-base font-bold text-[#5D544B]">
                      Social Media Management
                    </p>
                    <p className="mt-1 font-sans text-sm text-[#6F6A63]">
                      Consistent publishing calendars, positioning, and audience
                      workflows that convert attention into pipeline.
                    </p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Band */}
        <section className="border-t border-[#E7E2DA] bg-white py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-y-4 text-center sm:gap-y-0 sm:divide-x sm:divide-[#E7E2DA] lg:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="px-4 py-6">
                  <p className="font-serif text-4xl font-bold tracking-tight text-[#5D544B] sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 font-sans text-xs font-medium uppercase tracking-widest text-[#6F6A63]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
