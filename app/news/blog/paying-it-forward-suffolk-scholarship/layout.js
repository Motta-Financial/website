import { DEFAULT_OG_IMAGES } from '@/lib/og';

export const metadata = {
  title: 'Paying It Forward: A Scholarship in Honor of the Professors Who Started It All | Motta Financial',
  description:
    'How a surprise night at Suffolk University turned into a $225,000 gift, and why Dat Le will tell anyone who asks that he owes 100% of his career to the…',
  openGraph: {
    images: DEFAULT_OG_IMAGES,
    title: 'Paying It Forward: A Scholarship in Honor of the Professors Who Started It All | Motta Financial',
    description:
      'How a surprise night at Suffolk University turned into a $225,000 gift, and why Dat Le will tell anyone who asks that he owes 100% of his career to the…',
    type: 'article',
    siteName: 'Motta Financial',
  },
};

// This route's page is a client component, so its metadata lives in this layout.
export default function Layout({ children }) {
  return children;
}
