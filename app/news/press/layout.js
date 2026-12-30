import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Press Releases & Announcements | Motta Financial',
  description:
    'Official announcements from Motta Financial: sponsorships, partnerships, leadership news, and media releases.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Press Releases & Announcements | Motta Financial',
    description:
      'Official announcements from Motta Financial: sponsorships, partnerships, leadership news, and media releases.',
    type: 'website',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
