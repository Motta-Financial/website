import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Junior Achievement of Southern Massachusetts | Motta Financial',
  description:
    'Motta Financial is a Connection Sponsor of JA Southern Massachusetts, supporting the inaugural 2026 Youth Summit and JA’s year-round programs in financial…',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Junior Achievement of Southern Massachusetts | Motta Financial',
    description:
      'Motta Financial is a Connection Sponsor of JA Southern Massachusetts, supporting the inaugural 2026 Youth Summit and JA’s year-round programs in financial…',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
