import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Preparing For Your CPA’s Retirement | Motta Financial',
  description:
    'Five essential steps to ensure a smooth transition when your trusted CPA decides it’s time to hang up the calculator.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Preparing For Your CPA’s Retirement | Motta Financial',
    description:
      'Five essential steps to ensure a smooth transition when your trusted CPA decides it’s time to hang up the calculator.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
