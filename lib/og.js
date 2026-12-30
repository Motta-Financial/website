// Next.js replaces a parent's whole `openGraph` object when a child route sets
// its own, so routes with custom Open Graph metadata must list the image again.
// The URL is served by `app/opengraph-image.js` (logo card).
export const DEFAULT_OG_IMAGES = [
  {
    url: '/opengraph-image',
    width: 1200,
    height: 630,
    alt: 'Motta Financial — Tax | Accounting | Advisory',
  },
];
