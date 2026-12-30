import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Tax Policy Crossroads: What the 2024 Election and Expiring TCJA Provisions Could Mean for You | Motta Financial',
  description:
    'A breakdown of the most significant TCJA provisions set to expire in 2025 and how they could affect individuals and small businesses.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Tax Policy Crossroads: What the 2024 Election and Expiring TCJA Provisions Could Mean for You | Motta Financial',
    description:
      'A breakdown of the most significant TCJA provisions set to expire in 2025 and how they could affect individuals and small businesses.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
