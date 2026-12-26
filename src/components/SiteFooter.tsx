import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import BrandLogo from '@/components/BrandLogo';
import SocialLinks from '@/components/SocialLinks';
import { navLinks } from '@/data/siteData';

export default function SiteFooter() {
  return (
    <footer className="bg-[#3E362E] text-[#BDB4A9]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <Link href="/" aria-label="Raqvion Digital Home" className="inline-flex items-center">
            <BrandLogo variant="footer" />
          </Link>
          <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-[#BDB4A9]">
            Full Stack Development, Cinematic Video Editing, and Strategic
            Social Media Management crafted for ambitious brands.
          </p>
          <div className="mt-6">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-[#A98E73] px-5 py-2.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#937A62]"
            >
              Book a Discovery Call
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <SocialLinks variant="footer" className="mt-5" />
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold text-[#F7F6F3]">Practice Areas</h4>
          <ul className="mt-4 space-y-2.5 font-sans text-sm">
            <li>
              <Link href="/services" className="transition-colors hover:text-white">
                Full Stack Development
              </Link>
            </li>
            <li>
              <Link href="/services" className="transition-colors hover:text-white">
                Professional Video Editing
              </Link>
            </li>
            <li>
              <Link href="/services" className="transition-colors hover:text-white">
                Social Media Management
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold text-[#F7F6F3]">Quick Links</h4>
          <ul className="mt-4 space-y-2.5 font-sans text-sm">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-[#332C25] py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 font-sans text-xs text-[#BDB4A9] sm:flex-row sm:px-6 lg:px-8">
          <p>© 2026 Raqvion Digital. All rights reserved.</p>
          <p>Full Stack Development • Video Editing • Social Media</p>
        </div>
      </div>
    </footer>
  );
}
