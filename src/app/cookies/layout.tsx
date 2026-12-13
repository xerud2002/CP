import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Politica Cookies',
  description: 'Află ce tipuri de cookie-uri folosește Curierul Perfect, de ce sunt necesare unele dintre ele și cum îți poți schimba preferințele.',
  alternates: {
    canonical: 'https://curierulperfect.com/cookies',
  },
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Politica Cookies | Curierul Perfect',
    description: 'Cum folosim cookie-urile pe site-ul Curierul Perfect.',
    url: 'https://curierulperfect.com/cookies',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
};

export default function CookiesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
