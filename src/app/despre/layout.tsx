import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Despre Curierul Perfect',
  description: 'Află cum funcționează Curierul Perfect, platforma unde clienții publică cereri de transport și discută direct cu transportatorii.',
  alternates: {
    canonical: 'https://curierulperfect.com/despre',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Despre Curierul Perfect',
    description: 'Cum conectăm cererile de transport cu transportatorii interesați, în România și Europa.',
    url: 'https://curierulperfect.com/despre',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    images: ['/opengraph-image'],
    card: 'summary_large_image',
    title: 'Despre noi | Curierul Perfect',
    description: 'Află ce face platforma și cum poți publica o cerere de transport.',
  },
};

export default function DespreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
