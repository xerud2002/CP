import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contactează echipa Curierul Perfect pentru întrebări despre cont, cereri de transport sau folosirea platformei.',
  alternates: {
    canonical: 'https://curierulperfect.com/contact',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Contactează-ne | Curierul Perfect',
    description: 'Scrie-ne prin formular sau WhatsApp dacă ai întrebări despre platforma Curierul Perfect.',
    url: 'https://curierulperfect.com/contact',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
  twitter: {
    images: ['/opengraph-image'],
    card: 'summary_large_image',
    title: 'Contact - Curierul Perfect',
    description: 'Formular de contact și canale de suport pentru utilizatorii Curierul Perfect.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
