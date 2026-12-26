export interface DemoReviewItem {
  id: string;
  fullName: string;
  serviceCategory:
    | 'Website Development'
    | 'UI/UX Design'
    | 'Frontend Development'
    | 'Business Website'
    | 'Responsive Design';
  rating: 4 | 5;
  message: string;
  createdAt: string;
  isDemo: true;
}

/**
 * Temporary sample/demo testimonials for portfolio presentation.
 * Kept strictly separate from /api/reviews and never stored in data/reviews.json.
 * Automatically hidden once genuine approved client reviews are published.
 */
export const demoReviews: DemoReviewItem[] = [
  {
    id: 'demo-website-development',
    fullName: 'Nadia Farooq',
    serviceCategory: 'Website Development',
    rating: 5,
    message:
      'Clean Next.js architecture, fast page loads, and thoughtful attention to detail from kickoff to launch. Everything was structured clearly and easy to maintain.',
    createdAt: '2026-11-18T10:00:00Z',
    isDemo: true,
  },
  {
    id: 'demo-ui-ux-design',
    fullName: 'Tariq Mahmood',
    serviceCategory: 'UI/UX Design',
    rating: 5,
    message:
      'The interface hierarchy and visual polish made our core workflows feel effortless. Navigation is intuitive and every interactive state feels deliberate.',
    createdAt: '2026-11-06T10:00:00Z',
    isDemo: true,
  },
  {
    id: 'demo-frontend-development',
    fullName: 'Zainab Siddiqui',
    serviceCategory: 'Frontend Development',
    rating: 5,
    message:
      'Smooth transitions, accessible keyboard controls, and zero layout jitter across browsers. Complex UI components were delivered cleanly on schedule.',
    createdAt: '2026-10-24T10:00:00Z',
    isDemo: true,
  },
  {
    id: 'demo-business-website',
    fullName: 'Kamran Qureshi',
    serviceCategory: 'Business Website',
    rating: 4,
    message:
      'A credible, conversion-focused business website that clearly communicates our services and makes it simple for prospects to reach out.',
    createdAt: '2026-10-12T10:00:00Z',
    isDemo: true,
  },
  {
    id: 'demo-responsive-design',
    fullName: 'Ayesha Nawaz',
    serviceCategory: 'Responsive Design',
    rating: 5,
    message:
      'Tested across mobile, tablet, and widescreen monitors—spacing, typography, and touch interactions adapt seamlessly at every breakpoint.',
    createdAt: '2026-09-29T10:00:00Z',
    isDemo: true,
  },
];
