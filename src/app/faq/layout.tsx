import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Întrebări Frecvente (FAQ)',
  description: 'Răspunsuri la cele mai frecvente întrebări despre transportul coletelor, persoanelor și mobilei între România și Europa pe platforma Curierul Perfect.',
  alternates: {
    canonical: 'https://curierulperfect.com/faq',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Întrebări Frecvente (FAQ) | Curierul Perfect',
    description: 'Răspunsuri la cele mai frecvente întrebări despre serviciile de transport.',
    url: 'https://curierulperfect.com/faq',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    images: ['/opengraph-image'],
    card: 'summary_large_image',
    title: 'FAQ - Curierul Perfect',
    description: 'Răspunsuri la întrebările frecvente despre transport România-Europa.',
  },
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return children;
}
