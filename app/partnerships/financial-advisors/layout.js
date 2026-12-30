import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Financial Advisor & CPA Partnerships | Motta Financial',
  description:
    'Tax planning and financial planning are the same conversation. We partner with financial advisors who share one goal: the best possible outcome for the client.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Financial Advisor & CPA Partnerships | Motta Financial',
    description:
      'Tax planning and financial planning are the same conversation. We partner with financial advisors who share one goal: the best possible outcome for the client.',
    type: 'website',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
