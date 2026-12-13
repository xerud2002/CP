import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cum Funcționează',
  description: 'Vezi cum funcționează Curierul Perfect: publici gratuit o cerere de transport, discuți în chat cu cei interesați și alegi cu cine colaborezi.',
  openGraph: {
    title: 'Cum Funcționează Curierul Perfect',
    description: 'Transport România-Europa în 5 pași simpli. Publici gratuit, discuți în chat, alegi transportatorul. Platforma nu percepe comision.',
    type: 'website',
    locale: 'ro_RO',
    url: 'https://curierulperfect.com/cum-functioneaza',
    siteName: 'Curierul Perfect',
    images: [
      {
        url: '/og/cum-functioneaza.png',
        width: 1200,
        height: 630,
        alt: 'Curierul Perfect - Cum Funcționează',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cum Funcționează Curierul Perfect',
    description: 'Transport România-Europa în 5 pași simpli. Publici gratuit, discuți în chat, alegi transportatorul.',
    images: ['/og/cum-functioneaza.png'],
  },
  alternates: {
    canonical: 'https://curierulperfect.com/cum-functioneaza',
  },
};

export default function CumFunctioneazaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
