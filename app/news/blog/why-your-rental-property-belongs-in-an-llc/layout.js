import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Why Your Rental Property Belongs in an LLC | Motta Financial',
  description:
    'Five compelling reasons why forming an LLC for your rental property could be a prudent decision.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Why Your Rental Property Belongs in an LLC | Motta Financial',
    description:
      'Five compelling reasons why forming an LLC for your rental property could be a prudent decision.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
