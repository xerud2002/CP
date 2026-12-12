import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termeni și Condiții',
  description: 'Termenii și condițiile de utilizare a platformei Curierul Perfect pentru transport România-Europa.',
  alternates: {
    canonical: 'https://curierulperfect.com/termeni',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Termeni și Condiții | Curierul Perfect',
    description: 'Citește termenii și condițiile platformei Curierul Perfect.',
    url: 'https://curierulperfect.com/termeni',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
};

export default function TermeniLayout({ children }: { children: React.ReactNode }) {
  return children;
}
