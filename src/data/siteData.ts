import type React from 'react';
import {
  Briefcase,
  Calendar,
  Clock,
  Code,
  Film,
  FolderKanban,
  Home as HomeIcon,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Play,
  Share2,
  ShieldCheck,
  Star,
  User,
  Video,
} from 'lucide-react';

export const navLinks = [
  { label: 'Home', href: '/', icon: HomeIcon },
  { label: 'About', href: '/about', icon: User },
  { label: 'Services', href: '/services', icon: Briefcase },
  { label: 'Projects', href: '/projects', icon: FolderKanban },
  { label: 'Reviews', href: '/reviews', icon: Star },
  { label: 'Contact', href: '/contact', icon: Mail },
];

export const quickActions = [
  {
    title: 'Book a Discovery Call',
    description:
      'Schedule a 1-on-1 strategy session to align on your website, video, or social growth goals.',
    icon: Calendar,
    href: '/contact',
  },
  {
    title: 'Free Project Evaluation',
    description:
      'Get a transparent technical, creative, and ROI assessment of your current digital footprint.',
    icon: ShieldCheck,
    href: '/services',
  },
  {
    title: 'Watch Showreel',
    description:
      'Explore high-converting web builds, cinematic edits, and viral social campaigns in action.',
    icon: Video,
    href: '/projects',
  },
];

export const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '500+', label: 'Videos Edited' },
  { value: '3+', label: 'Years of Experience' },
];

export const services = [
  {
    title: 'Full Stack Development',
    description:
      'Custom websites, scalable web apps, and robust backend solutions.',
    icon: Code,
    deliverables: [
      'Next.js & TypeScript web applications',
      'POS, inventory, and internal operations dashboards',
      'REST/GraphQL APIs, auth, and database architecture',
    ],
  },
  {
    title: 'Professional Video Editing',
    description:
      'Cinematic cuts, color grading, and engaging reels/YouTube content.',
    icon: Film,
    deliverables: [
      'Long-form YouTube storytelling & retention pacing',
      'High-converting short-form Reels, Shorts & TikToks',
      'Color grading, motion graphics & crisp sound design',
    ],
  },
  {
    title: 'Social Media Management',
    description:
      'Growth strategies, content calendars, and community engagement.',
    icon: Share2,
    deliverables: [
      'Monthly content strategy & publishing calendars',
      'Audience growth, positioning & hook optimization',
      'Analytics reporting & conversion-focused workflows',
    ],
  },
];

export type ProjectItem = {
  slug: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
};

export const projects: ProjectItem[] = [
  {
    slug: 'computer-shop-software',
    category: 'Full Stack Web Application',
    title: 'Computer Shop Software',
    description:
      'A comprehensive POS and inventory management system for retail computer shops.',
    tags: ['Next.js', 'TypeScript', 'Tailwind'],
    highlights: [
      'Real-time stock tracking, barcode/SKU lookup, and automated low-stock alerts',
      'Fast POS invoicing with GST/discount calculation and customer ledger history',
      'Role-based staff access and daily/monthly profit analytics dashboard',
    ],
    icon: Monitor,
  },
  {
    slug: 'quran-learning-platform',
    category: 'EdTech Platform',
    title: 'Online Quran Learning Platform',
    description:
      'An interactive EdTech website connecting students with certified Quran tutors globally.',
    tags: ['Next.js', 'Tailwind', 'WebRTC'],
    highlights: [
      'Multi-timezone class scheduling with automated student & tutor reminders',
      'Integrated 1-on-1 live audio/video classroom and progress tracking',
      'Parent portal for attendance logs, Tajweed milestones, and fee management',
    ],
    icon: Play,
  },
  {
    slug: 'custom-ecommerce-platform',
    category: 'E-Commerce Architecture',
    title: 'Custom E-Commerce Platform',
    description:
      'A scalable, high-performance web application tailored for modern digital businesses.',
    tags: ['Next.js', 'Stripe', 'Tailwind'],
    highlights: [
      'High-speed storefront with server-rendered product pages and instant filtering',
      'Secure Stripe checkout, order tracking, and automated email receipts',
      'Admin CMS for inventory, promo codes, and conversion analytics',
    ],
    icon: Monitor,
  },
];

export const testimonials = [
  {
    quote:
      "Haseeb transformed our shop's entire operations with his custom software. Sales tracking is now effortless.",
    name: 'Bilal Ahmed',
    role: 'Owner, TechZone Computers',
  },
  {
    quote:
      'The Quran learning platform he built connects our tutors and students seamlessly. Beautiful and fast.',
    name: 'Mufti Abdullah',
    role: 'Director, Noor Academy',
  },
  {
    quote:
      'Our social media engagement tripled in 3 months. His video edits are pure cinema.',
    name: 'Sarah Khan',
    role: 'CEO, Bloom Boutique',
  },
];

export const contactDetails = [
  {
    title: 'Our Office',
    line1: 'Remote • Worldwide Clients',
    line2: 'Head Office: Pakistan',
    icon: MapPin,
  },
  {
    title: 'Email address',
    line1: 'raqviondegital@gmail.com',
    line2: 'Direct Inquiries & Support',
    icon: Mail,
  },
  {
    title: 'Open Hours',
    line1: 'Monday–Saturday 9am–6pm',
    line2: 'Sunday: Closed',
    icon: Clock,
  },
  {
    title: 'Phone Number',
    line1: '+92 303 982 1533',
    line2: 'Mon–Sat • Direct & WhatsApp',
    icon: Phone,
  },
];
