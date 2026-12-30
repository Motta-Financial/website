import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Why We Showed Up at the JA Youth Summit | Motta Financial',
  description:
    'Notes from a day spent with the people who will run everything in ten years.',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Why We Showed Up at the JA Youth Summit | Motta Financial',
    description:
      'Notes from a day spent with the people who will run everything in ten years.',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
