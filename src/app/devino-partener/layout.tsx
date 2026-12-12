import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Devino Curier Partener',
  description: 'Înregistrează-te ca transportator pe Curierul Perfect: vezi cereri de transport din România și Europa și discută direct cu clienții. Fără comision din transport.',
  alternates: {
    canonical: 'https://curierulperfect.com/devino-partener',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Devino Curier Partener | Curierul Perfect',
    description: 'Vezi cereri de transport și discută direct cu clienții. Platforma nu percepe comision din transport.',
    url: 'https://curierulperfect.com/devino-partener',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    images: ['/opengraph-image'],
    card: 'summary_large_image',
    title: 'Devino Curier Partener - Curierul Perfect',
    description: 'Cereri de transport și contact direct cu clienții. Fără comision din transport.',
  },
};

export default function DevinoPartenerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
