import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Prețuri și costuri de transport',
  description: 'Află ce este gratuit pe Curierul Perfect și cum stabilești direct cu transportatorul costul serviciului.',
  alternates: {
    canonical: 'https://curierulperfect.com/preturi',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Prețuri transport | Curierul Perfect',
    description: 'Publicarea cererii este gratuită pentru clienți. Costul transportului se stabilește direct cu transportatorul.',
    url: 'https://curierulperfect.com/preturi',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    images: ['/opengraph-image'],
    card: 'summary_large_image',
    title: 'Costuri pentru transport | Curierul Perfect',
    description: 'Vezi cum funcționează cererile și discuțiile cu transportatorii, fără listă de tarife pe platformă.',
  },
};

export default function PreturiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
