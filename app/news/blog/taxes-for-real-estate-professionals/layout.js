import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Taxes For Real Estate Professionals | Motta Financial',
  description:
    'Smart tax strategies to save money, grow your assets, and protect them from unnecessary losses.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Taxes For Real Estate Professionals | Motta Financial',
    description:
      'Smart tax strategies to save money, grow your assets, and protect them from unnecessary losses.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
