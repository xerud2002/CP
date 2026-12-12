import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'GDPR',
  description: 'Informații GDPR și drepturile tale privind protecția datelor personale pe platforma Curierul Perfect.',
  alternates: {
    canonical: 'https://curierulperfect.com/gdpr',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'GDPR | Curierul Perfect',
    description: 'Drepturile tale GDPR pe platforma Curierul Perfect.',
    url: 'https://curierulperfect.com/gdpr',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
};

export default function GDPRLayout({ children }: { children: React.ReactNode }) {
  return children;
}
