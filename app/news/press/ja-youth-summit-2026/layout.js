import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Motta Financial Sponsors Inaugural JA Southern Massachusetts Youth Summit, Investing in the Next Generation of AI-Era Leaders | Motta Financial',
  description:
    'Local CPA and advisory firm joins Milestone Mortgage Solutions, UMass Dartmouth, and dozens of community partners in supporting Junior Achievement’s first…',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Motta Financial Sponsors Inaugural JA Southern Massachusetts Youth Summit, Investing in the Next Generation of AI-Era Leaders | Motta Financial',
    description:
      'Local CPA and advisory firm joins Milestone Mortgage Solutions, UMass Dartmouth, and dozens of community partners in supporting Junior Achievement’s first…',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
