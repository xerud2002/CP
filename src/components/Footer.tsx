'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const footerSections = [
  {
    title: 'Companie',
    links: [
      { label: 'Despre noi', href: '/despre' },
      { label: 'Cum funcționează', href: '/cum-functioneaza' },
      { label: 'Devino partener', href: '/devino-partener' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Servicii',
    links: [
      { label: 'Transport colete', href: '/servicii/colete' },
      { label: 'Transport persoane', href: '/servicii/persoane' },
      { label: 'Mobilă și mutări', href: '/servicii/mobila' },
      { label: 'Transport animale', href: '/servicii/animale' },
      { label: 'Transport auto', href: '/servicii/platforma' },
      { label: 'Toate serviciile', href: '/servicii' },
    ],
  },
  {
    title: 'Ghid și suport',
    links: [
      { label: 'Ghiduri de transport', href: '/ghid' },
      { label: 'Rute de transport', href: '/transport' },
      { label: 'Întrebări frecvente', href: '/faq' },
      { label: 'Reclamații', href: '/reclamatii' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Termeni și condiții', href: '/termeni' },
      { label: 'Confidențialitate', href: '/confidentialitate' },
      { label: 'Politica cookies', href: '/cookies' },
      { label: 'GDPR', href: '/gdpr' },
    ],
  },
];

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="border-t border-slate-700 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_repeat(4,minmax(0,1fr))] lg:gap-8">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/img/logo2.png"
                alt="Curierul Perfect"
                width={44}
                height={44}
                className="size-11 object-contain"
              />
              <span className="text-lg font-bold tracking-tight text-white">Curierul Perfect</span>
            </Link>
            <p className="mt-5 text-sm leading-6 text-slate-300">
              Conectăm clienții cu transportatori pentru servicii naționale și europene. Discuțiile și condițiile de
              transport se stabilesc direct între client și transportator.
            </p>
            <a
              href="https://wa.me/447880312621"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 hover:text-orange-200"
            >
              <svg className="size-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.87 9.87 0 0012.04 2zm5.8 14.06c-.24.68-1.42 1.31-1.96 1.39-.5.07-1.14.1-1.84-.12-.42-.13-.97-.31-1.66-.61-2.92-1.26-4.83-4.2-4.97-4.4-.15-.19-1.19-1.58-1.19-3.01 0-1.43.75-2.14 1.02-2.43.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.65.5.24.58.82 2 .89 2.15.07.15.12.32.02.51-.1.19-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.3-.13.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.69.8 1.98.94.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
              </svg>
              Scrie-ne pe WhatsApp
            </a>
          </div>

          {footerSections.map((section) => (
            <nav key={section.title} aria-label={section.title}>
              <h2 className="text-sm font-semibold text-white">{section.title}</h2>
              <ul className="mt-5 space-y-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm leading-6 text-slate-300 hover:text-orange-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-slate-700 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">© {currentYear ?? ''} Curierul Perfect. Toate drepturile rezervate.</p>
          <p className="text-sm text-slate-400">Conexiune securizată HTTPS</p>
        </div>
      </div>
    </footer>
  );
}
