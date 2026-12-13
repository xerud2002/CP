import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Politica de Confidențialitate',
  description: 'Află ce date personale prelucrează Curierul Perfect când folosești platforma, în ce scop și cum îți poți exercita drepturile privind datele tale.',
  alternates: {
    canonical: 'https://curierulperfect.com/confidentialitate',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Politica de Confidențialitate | Curierul Perfect',
    description: 'Cum protejăm datele tale personale pe platforma Curierul Perfect.',
    url: 'https://curierulperfect.com/confidentialitate',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
};

export default function ConfidentialitateLayout({ children }: { children: React.ReactNode }) {
  return children;
}
