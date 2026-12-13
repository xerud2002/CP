import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ServiceIcon } from '@/components/icons/ServiceIcons';
import { routesData, transportRouteSlugs, serviceLinkLabels } from '@/data/transportRoutes';

const SITE_URL = 'https://curierulperfect.com';

// Export for reuse in sitemap
export const transportRoutes = transportRouteSlugs;

export function generateStaticParams() {
  return transportRoutes.map((ruta) => ({ ruta }));
}

export async function generateMetadata({ params }: { params: Promise<{ ruta: string }> }): Promise<Metadata> {
  const { ruta } = await params;
  const data = routesData[ruta];

  if (!data) {
    return {
      title: 'Transport România - Europa',
      description: 'Platformă gratuită care conectează clienții cu transportatori pe rute între România și Europa.',
    };
  }

  const url = `${SITE_URL}/transport/${ruta}`;
  const keywords = [
    `transport România ${data.country}`,
    `curier România ${data.country}`,
    `colete România ${data.country}`,
    `mutare România ${data.country}`,
    ...data.diasporaCities.slice(0, 3).map((city) => `transport ${city.split(' (')[0]}`),
  ];

  return {
    title: data.title,
    description: data.metaDescription,
    keywords,
    openGraph: {
      title: data.title,
      description: data.metaDescription,
      type: 'website',
      locale: 'ro_RO',
      url,
      siteName: 'Curierul Perfect',
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.metaDescription,
    },
    alternates: {
      canonical: url,
    },
  };
}

function renderWithOutboundLink(text: string, link?: { anchor: string; href: string }) {
  if (!link || !text.includes(link.anchor)) return text;
  const [before, after] = text.split(link.anchor);
  return (
    <>
      {before}
      <a
        href={link.href}
        target="_blank"
        rel="noopener"
        className="text-orange-400 hover:text-orange-300 underline underline-offset-2"
      >
        {link.anchor}
      </a>
      {after}
    </>
  );
}

export default async function TransportRoutePage({ params }: { params: Promise<{ ruta: string }> }) {
  const { ruta } = await params;
  const data = routesData[ruta];

  if (!data) {
    notFound();
  }

  const heroTitle = `Transport România - ${data.country}`;
  const isEu = data.regime === 'ue';

  const routeSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: heroTitle,
    description: data.metaDescription,
    url: `${SITE_URL}/transport/${ruta}`,
    provider: {
      '@type': 'Organization',
      name: 'Curierul Perfect',
      url: SITE_URL,
    },
    areaServed: [
      { '@type': 'Country', name: 'România' },
      { '@type': 'Place', name: data.country },
    ],
  };

  // Built from the same items rendered in the visible FAQ section
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const relatedRoutes = data.related.filter((slug) => routesData[slug]);

  return (
    <main className="min-h-screen bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(routeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="relative bg-linear-to-b from-slate-900 to-slate-950 py-16 sm:py-24">
        <div className="absolute inset-0 bg-[url('/img/grid.svg')] opacity-5" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Image src="/img/flag/ro.svg" alt="România" width={48} height={36} className="rounded shadow-lg" />
              <svg className="w-6 h-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <Image src={`/img/flag/${data.flag}.svg`} alt={data.country} width={48} height={36} className="rounded shadow-lg" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">{heroTitle}</h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">{data.heroSubtitle}</p>
            <Link
              href="/comanda"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-orange-500/25"
            >
              Publică o cerere gratuită
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-5 text-lg text-gray-300 leading-relaxed">
          {data.intro.map((para, idx) => (
            <p key={idx}>{renderWithOutboundLink(para, data.outboundLink)}</p>
          ))}
        </div>
      </section>

      {/* Customs & documents */}
      <section className="py-12 sm:py-16 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <span
            className={`inline-block mb-4 px-3 py-1 rounded-full text-xs font-semibold ${
              isEu ? 'bg-emerald-500/15 text-emerald-400' : 'bg-amber-500/15 text-amber-400'
            }`}
          >
            {isEu ? 'Stat membru UE' : 'În afara Uniunii Europene / regim vamal special'}
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            Documente și reguli vamale: {data.customsTitle}
          </h2>
          <div className="space-y-4 text-gray-300 leading-relaxed">
            {data.customs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
          {['romania-anglia', 'romania-scotia', 'romania-tara-galilor', 'romania-irlanda-de-nord'].includes(ruta) && (
            <p className="mt-4 text-gray-400">
              Detalii generale despre vamă după Brexit găsești pe pagina{' '}
              <Link href="/transport/romania-uk" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
                Transport România - UK
              </Link>
              .
            </p>
          )}
        </div>
      </section>

      {/* Diaspora cities */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
            Unde livrează transportatorii {data.countryIn}
          </h2>
          <p className="text-gray-300 leading-relaxed mb-6">{data.diasporaText}</p>
          <ul className="flex flex-wrap gap-2">
            {data.diasporaCities.map((city) => (
              <li
                key={city}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800/60 rounded-lg border border-white/10 text-sm text-gray-200"
              >
                <Image src={`/img/flag/${data.flag}.svg`} alt="" width={16} height={12} className="rounded-sm" />
                {city}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Typical items & tips */}
      <section className="py-12 sm:py-16 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-slate-800/40 rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">Ce se trimite des pe această rută</h2>
            <ul className="space-y-3">
              {data.typicalItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-300">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-800/40 rounded-2xl p-6 border border-white/10">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">Sfaturi practice pentru {data.country}</h2>
            <ul className="space-y-3">
              {data.tips.map((tip) => (
                <li key={tip} className="flex items-start gap-3 text-gray-300">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-3">
            Tipuri de transport pe ruta România - {data.country}
          </h2>
          <p className="text-gray-400 text-center mb-10 max-w-2xl mx-auto">
            Detalii generale despre fiecare tip de transport găsești pe paginile de servicii.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {data.services.map((slug) => (
              <Link
                key={slug}
                href={`/servicii/${slug}`}
                className="flex flex-col items-center text-center gap-3 p-5 bg-slate-800/50 rounded-2xl border border-white/10 hover:border-orange-500/40 transition-all"
              >
                <ServiceIcon service={slug} className="w-7 h-7 text-orange-400" />
                <span className="text-sm font-medium text-white">{serviceLinkLabels[slug]}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How the platform works */}
      <section className="py-12 sm:py-16 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Cum folosești Curierul Perfect</h2>
          <ol className="space-y-4 text-gray-300 leading-relaxed list-decimal list-inside">
            <li>Publici gratuit cererea: ce transporți, de unde, unde și când.</li>
            <li>Transportatorii interesați de ruta spre {data.country} îți scriu în chatul platformei.</li>
            <li>Alegi singur cu cine discuți și stabilești direct cu transportatorul condițiile, documentele și programul.</li>
          </ol>
          <p className="mt-6 text-gray-400 text-sm leading-relaxed">
            Curierul Perfect nu percepe comision și nu este parte în contractul de transport. Insigna „Verificat” arată că
            documentele încărcate de transportator au fost verificate de un administrator.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Întrebări frecvente: transport {data.countryIn}
          </h2>
          <div className="space-y-4">
            {data.faq.map((item) => (
              <details key={item.q} className="group bg-slate-800/50 rounded-xl border border-white/10 overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                  <h3 className="text-white font-medium pr-4">{item.q}</h3>
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-gray-400">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center text-gray-400 text-sm">
            {ruta === 'romania-italia' && (
              <>
                Trimiți un pachet? Vezi{' '}
                <Link href="/ghid/cum-trimit-un-colet-in-italia" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
                  cum pregătești un colet pentru Italia
                </Link>
                .{' '}
              </>
            )}
            Mai multe sfaturi găsești în{' '}
            <Link href="/ghid" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
              Ghiduri de transport
            </Link>{' '}
            și în pagina de{' '}
            <Link href="/faq" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
              întrebări frecvente
            </Link>
            .
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-slate-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Ai ceva de transportat {data.countryIn}?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Publică cererea gratuit și discută în chat cu transportatorii interesați de ruta ta.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/comanda"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold rounded-xl transition-all"
            >
              Publică o cerere gratuită
            </Link>
            <Link
              href="/cum-functioneaza"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl transition-all border border-white/10"
            >
              Cum funcționează?
            </Link>
          </div>
        </div>
      </section>

      {/* Related routes */}
      <section className="py-12 sm:py-16 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white text-center mb-8">Rute similare</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {relatedRoutes.map((slug) => {
              const route = routesData[slug];
              return (
                <Link
                  key={slug}
                  href={`/transport/${slug}`}
                  className="flex items-center gap-3 p-4 bg-slate-800/50 hover:bg-slate-800 rounded-xl border border-white/10 hover:border-orange-500/40 transition-all"
                >
                  <Image src={`/img/flag/${route.flag}.svg`} alt="" width={28} height={21} className="rounded" />
                  <span className="text-sm font-medium text-white">Transport România - {route.country}</span>
                </Link>
              );
            })}
          </div>
          <p className="mt-8 text-center">
            <Link href="/transport" className="text-orange-400 hover:text-orange-300 font-medium underline underline-offset-2">
              Vezi toate rutele de transport
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
