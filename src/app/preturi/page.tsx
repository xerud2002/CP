import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { serviceTypes } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Cum funcționează platforma | Curierul Perfect',
  description: 'Află cum publici o cerere, comunici cu transportatorii și verifici informațiile disponibile în profilurile lor.',
  alternates: {
    canonical: 'https://curierulperfect.com/preturi',
  },
};

export default function PlatformDetailsPage() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Breadcrumbs items={[{ name: 'Cum funcționează platforma' }]} />
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Cum funcționează platforma
          </h1>
          <p className="mt-4 max-w-3xl text-gray-300">
            Curierul Perfect ajută clienții să publice cereri de transport și să comunice cu
            transportatorii interesați. Completează formularul și autentifică-te pentru a trimite
            cererea.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Descrie cererea',
                description: 'Alege serviciul și completează ruta și detaliile solicitate în formular.',
              },
              {
                title: 'Discută prin chat',
                description: 'Transportatorii eligibili pot contacta clientul pentru a clarifica cerințele.',
              },
              {
                title: 'Verifică informațiile',
                description: 'Consultă profilul disponibil și confirmă direct condițiile înainte de a lua o decizie.',
              },
            ].map((step, index) => (
              <article key={step.title} className="card p-6">
                <p className="text-sm font-semibold text-orange-400">PASUL {index + 1}</p>
                <h2 className="mt-2 text-xl font-bold text-white">{step.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{step.description}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-white/10 bg-slate-800/60 p-6">
            <h2 className="text-xl font-bold text-white">De reținut</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-300">
              <li>Plata și condițiile serviciului se stabilesc direct între client și transportator.</li>
              <li>Platforma nu procesează plăți și nu oferă în prezent recenzii sau rating public.</li>
              <li>Marcajul de verificare indică aprobarea documentelor contului, nu garantează un anumit serviciu.</li>
              <li>Disponibilitatea depinde de transportatorii activi pentru ruta și serviciul ales.</li>
            </ul>
          </div>

          <h2 className="mt-12 text-2xl font-bold text-white">Servicii disponibile în formular</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {serviceTypes.map((service) => (
              <Link
                key={service.id}
                href={`/servicii/${service.id}`}
                className="card p-4 text-white transition-colors hover:border-orange-500/40"
              >
                <span className="font-semibold">{service.label}</span>
                <p className="mt-1 text-sm text-gray-400">{service.description}</p>
              </Link>
            ))}
          </div>

          <Link href="/comanda" className="btn-primary mt-10 inline-flex px-6 py-3 font-semibold">
            Deschide formularul de comandă
          </Link>
        </div>
      </section>
    </main>
  );
}
