import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reclamații',
  description: 'Află cum poți semnala o problemă legată de cont sau de folosirea platformei Curierul Perfect.',
  alternates: {
    canonical: 'https://curierulperfect.com/reclamatii',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Reclamații | Curierul Perfect',
    description: 'Informații despre contactarea echipei Curierul Perfect pentru o problemă.',
    url: 'https://curierulperfect.com/reclamatii',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
};

export default function ReclamatiiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
