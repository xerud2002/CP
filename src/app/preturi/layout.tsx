import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cum Funcționează Prețurile',
  description: 'Află ce influențează prețul unui transport între România și Europa. Prețul se stabilește direct cu transportatorul; platforma nu percepe comision.',
  alternates: {
    canonical: 'https://curierulperfect.com/preturi',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Cum Funcționează Prețurile | Curierul Perfect',
    description: 'Gratuit pentru clienți. Prețul se stabilește direct cu transportatorul; platforma nu percepe comision.',
    url: 'https://curierulperfect.com/preturi',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    images: ['/opengraph-image'],
    card: 'summary_large_image',
    title: 'Prețuri Transport - Curierul Perfect',
    description: 'Gratuit pentru clienți. Prețul se stabilește direct cu transportatorul.',
  },
};

export default function PreturiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
