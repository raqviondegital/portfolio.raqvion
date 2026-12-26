export type SocialPlatform =
  | 'linkedin'
  | 'instagram'
  | 'facebook'
  | 'github'
  | 'tiktok'
  | 'whatsapp'
  | 'gmail';

export interface SocialLinkItem {
  platform: SocialPlatform;
  label: string;
  url: string;
}

/**
 * Static, deterministic social media configuration.
 * Identical on both server and client renders to guarantee zero hydration mismatch.
 * Accounts without a URL route to /contact until configured.
 */
export const socialLinksConfig: SocialLinkItem[] = [
  {
    platform: 'linkedin',
    label: 'LinkedIn',
    url: '',
  },
  {
    platform: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/raqvion.degital/',
  },
  {
    platform: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/share/1CqYJ9Jmjo/',
  },
  {
    platform: 'github',
    label: 'GitHub',
    url: 'https://github.com/raqviondegital',
  },
  {
    platform: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@raqviondegital',
  },
  {
    platform: 'whatsapp',
    label: 'WhatsApp',
    url: 'https://wa.me/923039821533',
  },
  {
    platform: 'gmail',
    label: 'Gmail',
    url: 'https://mail.google.com/mail/?view=cm&fs=1&to=raqviondegital@gmail.com',
  },
];
