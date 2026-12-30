import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Suffolk University SEED Program: Founding Sponsor | Motta Financial',
  description:
    'Motta Financial is a proud sponsor of Suffolk University’s SEED program, the Suffolk Entrepreneurship and Educational Development Collaborative, a…',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Suffolk University SEED Program: Founding Sponsor | Motta Financial',
    description:
      'Motta Financial is a proud sponsor of Suffolk University’s SEED program, the Suffolk Entrepreneurship and Educational Development Collaborative, a…',
    type: 'website',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
