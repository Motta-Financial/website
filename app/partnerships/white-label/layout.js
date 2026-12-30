import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'White Label Tax & Accounting | Motta Financial',
  description:
    'Motta-level quality, delivered under your umbrella: white-label tax and accounting for professional service firms that want to offer more without growing…',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'White Label Tax & Accounting | Motta Financial',
    description:
      'Motta-level quality, delivered under your umbrella: white-label tax and accounting for professional service firms that want to offer more without growing…',
    type: 'website',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
