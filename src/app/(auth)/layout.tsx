import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Autentificare",
  description: "Autentifică-te sau creează un cont pentru a publica cereri de transport, discuta prin chat ori gestiona profilul de transportator.",
  keywords: [
    "autentificare curier",
    "login transport",
    "transport colete Europa",
    "transport persoane",
    "transport mobilă",
    "platformă auto",
    "tractări auto",
    "curier România Europa",
    "trimite colete Europa",
    "transport electronice",
    "transport animale",
  ],
  openGraph: {
    images: ['/opengraph-image'],
    title: "Autentificare - Curierul Perfect",
    description: "Intră în contul Curierul Perfect pentru a gestiona cereri, mesaje și profilul tău.",
    type: "website",
    locale: "ro_RO",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
