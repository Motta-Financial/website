import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Suffolk SEED Partnership | Motta Financial',
  description:
    'Motta is a founding sponsor of the Suffolk Entrepreneurship and Educational Development Collaborative, and our founder teaches in it.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Suffolk SEED Partnership | Motta Financial',
    description:
      'Motta is a founding sponsor of the Suffolk Entrepreneurship and Educational Development Collaborative, and our founder teaches in it.',
    type: 'website',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
