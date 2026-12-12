import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Devino Curier Partener',
  description: 'Alătură-te platformei de transport național și european. Zero comisioane, comenzi nelimitate, acces instant. Înregistrare gratuită!',
  alternates: {
    canonical: 'https://curierulperfect.com/devino-partener',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Devino Curier Partener | Curierul Perfect',
    description: '100% GRATUIT pentru curieri. Zero comisioane, comenzi nelimitate, contact direct cu clienții.',
    url: 'https://curierulperfect.com/devino-partener',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    images: ['/opengraph-image'],
    card: 'summary_large_image',
    title: 'Devino Curier Partener - Curierul Perfect',
    description: '100% GRATUIT. Zero comisioane, comenzi nelimitate.',
  },
};

export default function DevinoPartenerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
