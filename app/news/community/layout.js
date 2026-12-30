import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'In the Community | Motta Financial',
  description:
    'Motta Financial sponsors programs, volunteers its time, and lends its expertise to the Boston-area schools, nonprofits, and businesses that make this region…',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'In the Community | Motta Financial',
    description:
      'Motta Financial sponsors programs, volunteers its time, and lends its expertise to the Boston-area schools, nonprofits, and businesses that make this region…',
    type: 'website',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
