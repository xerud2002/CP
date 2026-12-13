import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Publică o cerere de transport',
  description: 'Completează o cerere pentru colete, plicuri, mobilă, transport persoane sau alt serviciu disponibil. Transportatorii interesați te pot contacta prin chat.',
  keywords: 'comandă transport, transport colete, transport plicuri, transport persoane, transport Europa, comandă curier',
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Publică o cerere de transport | Curierul Perfect',
    description: 'Descrie serviciul și ruta dorite; discută direct cu transportatorii care răspund.',
    type: 'website',
  },
  alternates: {
    canonical: 'https://curierulperfect.com/comanda',
  },
  robots: {
    index: false,
    follow: true,
  }
};

export default function ComandaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
