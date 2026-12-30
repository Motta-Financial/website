import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Exploring Different Types of Rental Properties: Long-Term, Short-Term, and Vacation Rentals | Motta Financial',
  description:
    'Benefits, challenges, tax implications, and ideal situations for each rental type.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Exploring Different Types of Rental Properties: Long-Term, Short-Term, and Vacation Rentals | Motta Financial',
    description:
      'Benefits, challenges, tax implications, and ideal situations for each rental type.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
