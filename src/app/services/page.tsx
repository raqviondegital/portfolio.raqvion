import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import SiteNavbar from '@/components/SiteNavbar';
import SiteFooter from '@/components/SiteFooter';
import { services } from '@/data/siteData';

export const metadata: Metadata = {
  title: 'Services | Raqvion Digital',
  description:
    'Explore Raqvion Digital practice areas: Full Stack Development, Professional Video Editing, and Social Media Management.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Services | Raqvion Digital',
    description:
      'Explore Raqvion Digital practice areas: Full Stack Development, Professional Video Editing, and Social Media Management.',
    url: '/services',
    type: 'website',
    images: [{ url: '/hero.jpg', width: 1200, height: 800, alt: 'Raqvion Digital Services' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services | Raqvion Digital',
    description:
      'Explore Raqvion Digital practice areas: Full Stack Development, Professional Video Editing, and Social Media Management.',
    images: ['/hero.jpg'],
  },
  robots: { index: true, follow: true },
};

export default function ServicesPage() {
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

            <div className="mt-6 max-w-2xl">
              <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-[#0891B2]">
                Digital Practice Areas
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight text-[#4E463C] sm:text-5xl">
                Our Digital Practice Areas
              </h1>
              <div className="mt-4 h-0.5 w-16 bg-[#A98E73]" />
              <p className="mt-5 font-sans text-base leading-relaxed text-[#6F6A63]">
                Integrated technical engineering and creative execution designed to launch faster,
                retain attention, and compound brand growth.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article
                    key={service.title}
                    className="robotic-review-card flex flex-col justify-between p-8"
                  >
                    <div>
                      <Icon className="mb-6 h-8 w-8 text-[#A98E73]" />
                      <h2 className="font-serif text-xl font-bold text-[#4E463C]">
                        {service.title}
                      </h2>
                      <p className="mt-3 font-sans text-sm leading-relaxed text-[#6F6A63]">
                        {service.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-[#E7E2DA] pt-5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 font-sans text-xs leading-relaxed text-[#4E463C]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0891B2]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 border-t border-[#E7E2DA] pt-5">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-[#A98E73] transition-colors hover:text-[#4E463C]"
                      >
                        Request Consultation
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-[#5D544B] py-16">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
            <div>
              <h2 className="font-serif text-3xl font-bold text-white">
                Ready to Build or Scale?
              </h2>
              <p className="mt-2 font-sans text-sm text-[#D8D2CA] sm:text-base">
                Book a free discovery call to map out your website, video, or social roadmap.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-sm bg-[#A98E73] px-7 py-3.5 font-sans text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#937A62]"
            >
              Free Consultation
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
