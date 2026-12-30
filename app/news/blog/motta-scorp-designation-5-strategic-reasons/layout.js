import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Why Should Your LLC Consider an S-Corp Designation? 5 Strategic Reasons | Motta Financial',
  description:
    'A concise look at why converting your LLC’s tax status to an S Corp could be a strategic move.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Why Should Your LLC Consider an S-Corp Designation? 5 Strategic Reasons | Motta Financial',
    description:
      'A concise look at why converting your LLC’s tax status to an S Corp could be a strategic move.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
