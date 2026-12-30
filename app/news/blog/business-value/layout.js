import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Business Owners: There’s No Better Time Than Now | Motta Financial',
  description:
    'Why understanding the value of your business is one of the most important moves you can make as an owner.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Business Owners: There’s No Better Time Than Now | Motta Financial',
    description:
      'Why understanding the value of your business is one of the most important moves you can make as an owner.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
