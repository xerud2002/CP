import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { serviceTypes } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Cum funcționează platforma',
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
            Prețuri și costuri de transport
          </h1>
          <p className="mt-4 max-w-3xl text-gray-300">
            Publicarea cererii este gratuită pentru clienți, iar Curierul Perfect nu percepe comision
            din transport. Costul, plata și celelalte condiții se stabilesc direct între client și
            transportator.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                title: 'Publici gratuit o cerere',
                description: 'Alegi serviciul și ruta, apoi descrii ce ai nevoie în formular.',
              },
              {
                title: 'Primești răspunsuri în chat',
                description: 'Transportatorii interesați pot să-ți scrie pentru a clarifica cerințele.',
              },
              {
                title: 'Stabiliți costul direct',
                description: 'Verifică profilul și discută cu transportatorul despre preț, plată și condițiile serviciului.',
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
            <h2 className="text-xl font-bold text-white">Ce include platforma și cum se stabilește costul</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-300">
              <li>Nu există o listă de tarife pentru transport pe site; fiecare transportator își comunică direct condițiile.</li>
              <li>Curierul Perfect nu procesează plățile pentru servicii de transport.</li>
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
