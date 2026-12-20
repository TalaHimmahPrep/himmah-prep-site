// Shared Open Graph image for every page. Next.js replaces a parent segment's
// openGraph object when a page sets its own, so the root opengraph-image.tsx is
// not inherited; each page spreads this in explicitly.
export const OG_IMAGE = [
  {
    url: "https://www.himmahprep.com/opengraph-image",
    width: 1200,
    height: 630,
    alt: "Himmah Prep — College Admissions Consulting",
  },
];
