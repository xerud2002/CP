import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ServiceIcon } from '@/components/icons/ServiceIcons';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';
import { routesData, transportRouteSlugs, popularRouteSlugs } from '@/data/transportRoutes';

const transportFaq = [
  { q: 'Spre ce țări pot publica o cerere de transport?', a: 'Poți publica cereri pentru rute între România și țările europene, inclusiv Germania, Italia, Spania, Franța, Regatul Unit, Austria, Belgia, Olanda, Irlanda, Republica Moldova, țările nordice, Grecia și Portugalia. Răspunsurile depind de transportatorii activi pe fiecare rută.' },
  { q: 'Cât durează un transport între România și Europa?', a: 'Platforma nu stabilește termene de livrare. Durata depinde de distanță, de traseul transportatorului și de alte opriri, așa că o stabilești direct cu transportatorul ales.' },
  { q: 'Ce se schimbă pentru Regatul Unit după Brexit?', a: 'Regatul Unit nu mai este în UE, așa că bunurile trec prin formalități vamale și pot apărea TVA sau taxe vamale. Există și restricții pentru unele alimente, alcool și tutun. Verifică regulile actuale pe site-urile oficiale și discută-le cu transportatorul.' },
  { q: 'Care sunt rutele cu cele mai multe cereri?', a: 'Printre rutele căutate des se numără România - Germania, Italia, Spania și Regatul Unit, unde trăiesc comunități mari de români. Fiecare pagină de rută are sfaturi specifice țării.' },
  { q: 'Cum sunt verificați transportatorii?', a: 'Transportatorii încarcă documente precum actul de identitate, asigurarea RCA și certificatul de înmatriculare, iar un administrator le verifică. Insigna „Verificat” arată că documentele au fost aprobate.' },
];

export const metadata: Metadata = {
  title: 'Transport România - Europa: rute',
  description: 'Rute de transport între România și Europa: Germania, Italia, Spania, UK, Franța și altele. Publică gratuit cererea; platforma nu percepe comision.',
  openGraph: {
    title: 'Transport România - Europa: rute',
    description: 'Rute de transport între România și Europa, cu sfaturi pentru fiecare țară. Cerere gratuită pentru clienți.',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
    url: 'https://curierulperfect.com/transport',
  },
  alternates: {
    canonical: 'https://curierulperfect.com/transport',
  },
};

const routes = transportRouteSlugs.map((slug) => {
  const route = routesData[slug];
  return {
    slug,
    country: route.country,
    flag: route.flag,
    description: route.diasporaCities
      .slice(0, 3)
      .map((city) => city.split(' (')[0])
      .join(', '),
    popular: popularRouteSlugs.includes(slug),
  };
});

export default function TransportPage() {
  const popularRoutes = routes.filter(r => r.popular);
  const otherRoutes = routes.filter(r => !r.popular);

  return (
    <main className="min-h-screen bg-slate-950">
      <Breadcrumbs items={[{ name: 'Transport Europa' }]} />
      {/* Hero */}
      <section className="relative bg-linear-to-b from-slate-900 to-slate-950 py-16 sm:py-24">
        <div className="absolute inset-0 bg-[url('/img/grid.svg')] opacity-5" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Transport România - Europa
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Publici gratuit cererea, transportatorii interesați îți scriu în chat, iar tu alegi cu cine colaborezi.
          </p>
          <Link
            href="/comanda"
            className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-orange-500/25"
          >
            Publică o cerere gratuită
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Rute populare
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularRoutes.map((route) => (
              <RouteCard key={route.slug} route={route} />
            ))}
          </div>
        </div>
      </section>

      {/* Other Routes */}
      <section className="py-12 sm:py-16 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Alte destinații
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {otherRoutes.map((route) => (
              <RouteCard key={route.slug} route={route} />
            ))}
          </div>
          <p className="mt-10 text-center text-gray-400">
            Vrei să afli mai multe despre ambalare, vamă sau acte? Citește{' '}
            <Link href="/ghid" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
              Ghiduri de transport
            </Link>
            .
          </p>
        </div>
      </section>
      {/* Services Overview */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Ce poți transporta?
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: 'Colete & Pachete', icon: 'colete', desc: 'Mici sau voluminoase', color: 'text-blue-400', bg: 'bg-blue-500/20' },
              { name: 'Mobilă & Mutări', icon: 'mobila', desc: 'Complete sau parțiale', color: 'text-amber-400', bg: 'bg-amber-500/20' },
              { name: 'Persoane', icon: 'persoane', desc: 'Microbuze și autoturisme', color: 'text-emerald-400', bg: 'bg-emerald-500/20' },
              { name: 'Mașini', icon: 'platforma', desc: 'Pe platformă', color: 'text-purple-400', bg: 'bg-purple-500/20' },
              { name: 'Animale', icon: 'animale', desc: 'Cu acte în regulă', color: 'text-rose-400', bg: 'bg-rose-500/20' },
              { name: 'Documente', icon: 'plicuri', desc: 'Plicuri și acte', color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
              { name: 'Electronice', icon: 'electronice', desc: 'Ambalare atentă', color: 'text-indigo-400', bg: 'bg-indigo-500/20' },
              { name: 'Paleți', icon: 'paleti', desc: 'Marfă comercială', color: 'text-orange-400', bg: 'bg-orange-500/20' },
            ].map((service, idx) => (
              <div key={idx} className="bg-slate-800/50 rounded-xl p-5 text-center border border-white/5 hover:border-white/10 transition-all">
                <div className={`w-12 h-12 ${service.bg} rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <ServiceIcon service={service.icon} className={`w-6 h-6 ${service.color}`} />
                </div>
                <h3 className="text-white font-medium text-sm">{service.name}</h3>
                <p className="text-xs text-gray-500">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-16 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Cum funcționează?
          </h2>
          <div className="space-y-6">
            {[
              { 
                step: '1', 
                title: 'Publică cererea', 
                desc: 'Descrie ce vrei să trimiți, de unde și unde',
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                )
              },
              { 
                step: '2', 
                title: 'Primești mesaje', 
                desc: 'Transportatorii interesați de ruta ta îți scriu în chat',
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                )
              },
              { 
                step: '3', 
                title: 'Alegi și contactezi', 
                desc: 'Tu decizi cu cine colaborezi și stabilești detaliile direct cu transportatorul',
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )
              },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 bg-slate-800/30 rounded-xl p-5 border border-white/5">
                <div className="w-12 h-12 bg-linear-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-500/20">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded">PASUL {item.step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Pregătit să găsești transportatori?
          </h2>
          <p className="text-gray-400 mb-8">
            Creează o cerere gratuită și discută în chat cu transportatorii interesați.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/comanda"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all"
            >
              Publică o cerere gratuită
            </Link>
            <Link
              href="/cum-functioneaza"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl transition-all border border-white/10"
            >
              Află mai multe
            </Link>
          </div>
        </div>
      </section>

      <FAQSection title="Întrebări despre transport România-Europa" items={transportFaq} />
    </main>
  );
}

type RouteCardData = { slug: string; country: string; flag: string; description: string };

function RouteCard({ route }: { route: RouteCardData }) {
  return (
    <Link
      href={`/transport/${route.slug}`}
      className="group bg-slate-800/50 rounded-2xl p-6 border border-white/10 hover:border-orange-500/30 transition-all"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="relative">
          <Image src="/img/flag/ro.svg" alt="România" width={32} height={24} className="rounded shadow" />
          <div className="absolute -right-2 -bottom-2">
            <Image src={`/img/flag/${route.flag}.svg`} alt={route.country} width={32} height={24} className="rounded shadow" />
          </div>
        </div>
        <h3 className="text-lg font-semibold text-white group-hover:text-orange-400 transition-colors">
          România - {route.country}
        </h3>
      </div>
      <p className="text-sm text-gray-400">{route.description}</p>
      <div className="mt-4 flex items-center gap-2 text-orange-400 text-sm font-medium">
        Vezi detalii
        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}