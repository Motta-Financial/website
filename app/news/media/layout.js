import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Motta in the Media | Motta Financial',
  description:
    'Podcast guest spots, founder features, and press mentions. Hear the Motta Financial team on tax strategy, building a modern CPA firm, and the technology behind…',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Motta in the Media | Motta Financial',
    description:
      'Podcast guest spots, founder features, and press mentions. Hear the Motta Financial team on tax strategy, building a modern CPA firm, and the technology behind…',
    type: 'website',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
