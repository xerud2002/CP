import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Transport România - Europa',
  description: 'Rute de transport între România și Europa: colete, persoane, mobilă. Publică gratuit cererea și discută în chat cu transportatorii.',
  alternates: {
    canonical: 'https://curierulperfect.com/transport',
  },
  openGraph: {
    title: 'Transport România - Europa',
    description: 'Rute de transport între România și Europa, cu sfaturi pentru fiecare țară.',
    url: 'https://curierulperfect.com/transport',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Transport România - Europa',
    description: 'Rute de transport între România și Europa, cu sfaturi pentru fiecare țară.',
  },
};

export default function TransportLayout({ children }: { children: React.ReactNode }) {
  return children;
}
