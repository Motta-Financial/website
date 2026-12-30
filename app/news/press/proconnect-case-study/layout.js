import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Motta Financial Featured in Intuit’s ProConnect Tax Case Study | Motta Financial',
  description:
    'Intuit selected Motta Financial as a ProConnect Tax case study, spotlighting how the firm paired automation and ALFRED Ai to build a scalable, low-overhead…',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Motta Financial Featured in Intuit’s ProConnect Tax Case Study | Motta Financial',
    description:
      'Intuit selected Motta Financial as a ProConnect Tax case study, spotlighting how the firm paired automation and ALFRED Ai to build a scalable, low-overhead…',
    type: 'website',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
