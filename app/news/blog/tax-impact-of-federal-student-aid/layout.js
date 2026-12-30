import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Understanding the Tax Impact of Federal Student Aid | Motta Financial',
  description:
    'What students, parents, and grandparents should know to maximize tax benefits when paying for college.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Understanding the Tax Impact of Federal Student Aid | Motta Financial',
    description:
      'What students, parents, and grandparents should know to maximize tax benefits when paying for college.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
