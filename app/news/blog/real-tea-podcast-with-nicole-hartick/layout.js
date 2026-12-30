import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Dat Le on the Real Tea Podcast: A Two-Part Conversation on Real Estate Taxes | Motta Financial',
  description:
    'Founder Dat Le joined Nicole Hartick of Gibson Sotheby’s International Realty for a two-part deep dive on what realtors, entrepreneurs, investors, and…',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Dat Le on the Real Tea Podcast: A Two-Part Conversation on Real Estate Taxes | Motta Financial',
    description:
      'Founder Dat Le joined Nicole Hartick of Gibson Sotheby’s International Realty for a two-part deep dive on what realtors, entrepreneurs, investors, and…',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
