import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Despre Noi',
  description: 'Află povestea Curierul Perfect - platforma care conectează clienții cu transportatori verificați pentru servicii de transport național și european.',
  alternates: {
    canonical: 'https://curierulperfect.com/despre',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Despre Curierul Perfect',
    description: 'Platformă de transport național și european cu transportatori verificați.',
    url: 'https://curierulperfect.com/despre',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    images: ['/opengraph-image'],
    card: 'summary_large_image',
    title: 'Despre Noi - Curierul Perfect',
    description: 'Platformă de transport național și european cu transportatori verificați.',
  },
};

export default function DespreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
