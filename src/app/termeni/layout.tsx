import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Termeni și Condiții',
  description: 'Citește termenii Curierul Perfect: cum folosești contul, ce reguli se aplică cererilor și ce responsabilități au clienții și transportatorii.',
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
