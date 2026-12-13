import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Servicii Transport',
  description: 'Explorează serviciile disponibile pe Curierul Perfect: colete, documente, persoane, mobilă, electronice, animale, auto și paleți.',
  alternates: {
    canonical: 'https://curierulperfect.com/servicii',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Servicii Transport | Curierul Perfect',
    description: 'Alege un serviciu, completează ruta și discută prin chat cu transportatorii interesați.',
    url: 'https://curierulperfect.com/servicii',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    images: ['/opengraph-image'],
    card: 'summary_large_image',
    title: 'Servicii Transport - Curierul Perfect',
    description: 'Servicii de transport între România și Europa, cu disponibilitate în funcție de rută și transportator.',
  },
};

export default function ServiciiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
