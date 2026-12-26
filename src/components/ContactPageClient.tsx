'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import SiteNavbar from '@/components/SiteNavbar';
import SiteFooter from '@/components/SiteFooter';
import SocialLinks from '@/components/SocialLinks';
import { contactDetails } from '@/data/siteData';

export default function ContactPageClient() {
  const searchParams = useSearchParams();
  const projectParam = searchParams.get('project');

  const openedAtRef = useRef<number>(0);

  useEffect(() => {
    openedAtRef.current = Date.now();
  }, []);

  const [honeypot, setHoneypot] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: projectParam ? `Project Inquiry: ${projectParam}` : '',
    message: '',
  });

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitStatus === 'submitting') return;
    setSubmitStatus('submitting');
    setSubmitMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          website: honeypot,
          openedAt: openedAtRef.current,
        }),
      });
      const data = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        if (response.status >= 500) {
          const mailSubject = encodeURIComponent(
            formData.subject.trim() || `New Inquiry from ${formData.name || 'Website Visitor'}`
          );
          const mailBody = encodeURIComponent(
            `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
          );
          window.location.href = `mailto:raqviondegital@gmail.com?subject=${mailSubject}&body=${mailBody}`;
        }
        setSubmitStatus('error');
        setSubmitMessage(data.error || 'Could not send message. Please try again.');
        return;
      }

      setSubmitStatus('success');
      setSubmitMessage(data.message || 'Thank you! Your message has been sent.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      const mailSubject = encodeURIComponent(
        formData.subject.trim() || `New Inquiry from ${formData.name || 'Website Visitor'}`
      );
      const mailBody = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      );
      window.location.href = `mailto:raqviondegital@gmail.com?subject=${mailSubject}&body=${mailBody}`;
      setSubmitStatus('error');
      setSubmitMessage('Network error — opening your default email client as fallback.');
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F7F6F3] font-sans text-[#6F6A63]">
      <SiteNavbar />

      <main className="pt-20 lg:pt-24">
        <div className="bg-gradient-to-br from-[#2B251F] via-[#3E362E] to-[#5D544B] py-24 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-widest text-[#D8C0A5] transition-colors hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Home
            </Link>

            <div className="mx-auto mt-6 max-w-2xl text-center">
              <h1 className="font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Contact Us
              </h1>
              <p className="mt-3 font-sans text-sm text-[#D8D2CA] sm:text-base">
                Keep in touch with us — tell us about your project, timeline, and goals.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {contactDetails.map((detail) => {
                const Icon = detail.icon;
                return (
                  <div key={detail.title} className="flex flex-col items-center text-center">
                    <Icon className="mb-4 h-7 w-7 text-[#A98E73]" />
                    <h2 className="font-serif text-lg font-bold text-white">{detail.title}</h2>
                    <p className="mt-2 font-sans text-sm text-[#D8D2CA]">{detail.line1}</p>
                    <p className="mt-1 font-sans text-sm text-[#D8D2CA]">{detail.line2}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="bg-[#F7F6F3] py-20 md:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
            <div className="lg:col-span-2">
              <h2 className="font-serif text-2xl font-bold text-[#4E463C] sm:text-3xl">
                Send Us a Message
              </h2>
              <p className="mt-2 font-sans text-sm text-[#6F6A63]">
                Have a project in mind? Fill out the form below and we will get back to you
                shortly.
              </p>

              <form onSubmit={handleContactSubmit} className="mt-8 space-y-5">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-page-name"
                      className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-page-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                      className="w-full rounded-sm border border-[#E7E2DA] bg-white px-4 py-3 font-sans text-sm text-[#4E463C] placeholder:text-[#6F6A63]/60 focus:border-[#A98E73] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-page-email"
                      className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-page-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                      className="w-full rounded-sm border border-[#E7E2DA] bg-white px-4 py-3 font-sans text-sm text-[#4E463C] placeholder:text-[#6F6A63]/60 focus:border-[#A98E73] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-page-subject"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-page-subject"
                    type="text"
                    required
                    placeholder="How can we help?"
                    value={formData.subject}
                    onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                    className="w-full rounded-sm border border-[#E7E2DA] bg-white px-4 py-3 font-sans text-sm text-[#4E463C] placeholder:text-[#6F6A63]/60 focus:border-[#A98E73] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-page-message"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-wider text-[#4E463C]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-page-message"
                    rows={5}
                    required
                    placeholder="Tell us about your project, timeline, and goals..."
                    value={formData.message}
                    onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                    className="w-full rounded-sm border border-[#E7E2DA] bg-white px-4 py-3 font-sans text-sm text-[#4E463C] placeholder:text-[#6F6A63]/60 focus:border-[#A98E73] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  className="inline-flex items-center justify-center rounded-sm bg-[#A98E73] px-7 py-3.5 font-sans text-sm font-semibold text-white transition-colors hover:bg-[#937A62] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>

                {submitMessage && (
                  <p
                    role="status"
                    className={`font-sans text-sm ${
                      submitStatus === 'success' ? 'text-[#4E463C]' : 'text-red-700'
                    }`}
                  >
                    {submitMessage}
                  </p>
                )}
              </form>
            </div>

            <aside className="rounded-sm border border-[#E7E2DA] bg-white p-8">
              <h3 className="font-serif text-xl font-bold text-[#4E463C]">
                Direct Consultation
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-[#6F6A63]">
                Prefer a quick discovery call? Send your project details and we will reply with
                available slots within 24 hours.
              </p>
              <SocialLinks variant="contact" className="mt-5" />
              <p className="mt-6 border-t border-[#E7E2DA] pt-5 font-sans text-sm text-[#6F6A63]">
                Average response time: under 24 hours.
              </p>
            </aside>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
