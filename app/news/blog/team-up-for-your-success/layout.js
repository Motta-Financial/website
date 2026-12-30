import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Are Your Accountant, Attorney, and Financial Advisor Teaming Up for Your Success? | Motta Financial',
  description:
    'How the trifecta of professionals (accountants, attorneys, and financial advisors) can deliver holistic advice and protection.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Are Your Accountant, Attorney, and Financial Advisor Teaming Up for Your Success? | Motta Financial',
    description:
      'How the trifecta of professionals (accountants, attorneys, and financial advisors) can deliver holistic advice and protection.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
