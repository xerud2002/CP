import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';
import { routesData, transportRouteSlugs, popularRouteSlugs } from '@/data/transportRoutes';

const transportFaq = [
  { q: 'Pot publica și o cerere din străinătate către România?', a: 'Da. În formular, treci localitatea din străinătate la ridicare și localitatea din România la destinație. Dacă ai nevoie și de cursa în sens invers, descrie separat traseul și perioada pentru acea cursă.' },
  { q: 'Pot solicita ridicarea dintr-o localitate care nu apare în ghid?', a: 'Da. Orașele din ghid sunt exemple, nu o listă de opriri. În formular poți introduce localitatea, iar în chat poți confirma dacă transportatorul ajunge acolo sau propune un punct de întâlnire.' },
  { q: 'Cum aflu în cât timp ajunge transportul?', a: 'Cere o estimare pentru ruta și perioada ta. Întreabă dacă vehiculul merge direct sau are alte opriri, ce interval estimează pentru predare și cum vei fi anunțat dacă programul se schimbă.' },
  { q: 'Pot cere predare direct la adresă?', a: 'Da, dacă transportatorul poate ajunge la adresă. Pentru o stradă îngustă, o zonă cu acces restricționat sau o localitate izolată, confirmă din timp ce vehicul vine și unde poate opri.' },
  { q: 'Ce se întâmplă dacă nu îmi răspunde niciun transportator?', a: 'O cerere nu rezervă o cursă și nu garantează un răspuns. Dacă ai flexibilitate, menționează un interval de ridicare mai larg sau un punct alternativ de întâlnire.' },
];

const description = 'Explorează rutele de transport dintre România și Europa. Află cum să pregătești traseul, ce documente să verifici și cum să publici gratuit o cerere.';

export const metadata: Metadata = {
  title: 'Transport România - Europa: rute',
  description,
  openGraph: {
    title: 'Transport România - Europa: rute',
    description,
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
    country: slug === 'romania-uk' ? 'Regatul Unit' : route.country,
    flag: route.flag,
    cities: route.diasporaCities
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
      <section className="relative bg-linear-to-b from-slate-900 to-slate-950 py-12 sm:py-20">
        <div aria-hidden="true" className="absolute inset-0 bg-[url('/img/grid.svg')] opacity-5" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
            Transport România - Europa
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Cauți transport din România spre Germania, Italia, Regatul Unit sau altă destinație? Poți publica
            o cerere și în sens invers. Consultă ghidul destinației pentru informații despre localități, acte și
            particularitățile traseului.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="#rute-transport" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-700 px-5 py-2.5 font-semibold text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400">
              Vezi rutele de transport
            </Link>
            <Link href="/comanda" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-600 px-5 py-2.5 font-semibold text-slate-200 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400">
              Publică o cerere gratuită
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section id="rute-transport" aria-labelledby="rute-principale" className="scroll-mt-20 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 id="rute-principale" className="text-2xl font-bold text-white sm:text-3xl">
            Rute principale
          </h2>
          <p className="mb-6 mt-2 max-w-2xl text-slate-300">
            Alege o destinație pentru a vedea ce să verifici înainte de plecare. Orașele de mai jos sunt exemple,
            nu opriri programate. Ridicarea și predarea se stabilesc direct cu transportatorul.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {popularRoutes.map((route) => (
              <li key={route.slug}><RouteCard route={route} /></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Other Routes */}
      <section aria-labelledby="alte-destinatii" className="bg-slate-900/50 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 id="alte-destinatii" className="text-2xl font-bold text-white sm:text-3xl">
            Alte destinații
          </h2>
          <p className="mb-6 mt-2 max-w-2xl text-slate-300">
            Pentru Regatul Unit, consultă și ghidurile separate pentru Anglia, Scoția, Țara Galilor și Irlanda de Nord.
            Dacă destinația e o localitate mică, trece numele exact în cerere și menționează orașul mare cel mai apropiat.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherRoutes.map((route) => (
              <li key={route.slug}><RouteCard route={route} /></li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="pregatire-ruta" className="px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 id="pregatire-ruta" className="text-2xl font-bold text-white sm:text-3xl">
            Cum descrii ruta în cererea de transport
          </h2>
          <div className="mt-5 grid items-start gap-6 lg:grid-cols-2 lg:gap-12">
            <ol className="list-decimal space-y-3 pl-5 leading-relaxed text-slate-300 marker:font-semibold marker:text-orange-300">
              <li><strong className="text-white">Scrie localitățile în ordinea corectă.</strong> Începe cu locul de ridicare. Pentru localități cu același nume, adaugă județul, regiunea sau codul poștal.</li>
              <li><strong className="text-white">Precizează intervalul.</strong> Spune când e disponibilă ridicarea și dacă ai o dată limită pentru predare sau sosire.</li>
              <li><strong className="text-white">Menționează restricțiile de acces.</strong> Dacă e vorba de o insulă, o zonă pietonală sau o parcare subterană, întreabă dacă se poate ajunge la adresă ori e nevoie de un punct de întâlnire.</li>
            </ol>
            <div className="rounded-2xl border border-orange-400/20 bg-orange-500/5 p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-white">Exemplu: colete din Iași la Torino</h3>
              <p className="mt-2 leading-relaxed text-slate-200">
                „Două cutii cu haine, câte 10 kg fiecare. Ridicare din Iași vineri sau sâmbătă, după ora 17:00.
                Destinatarul poate primi cutiile în Torino doar după ora 18:00.”
              </p>
              <p className="mt-3 text-sm text-slate-300">
                Pentru o mutare, o călătorie sau un vehicul, vezi{' '}
                <Link href="/servicii" className="font-semibold text-orange-300 underline underline-offset-4 hover:text-orange-200">
                  ce detalii să incluzi pentru fiecare tip de transport
                </Link>.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="documente-ruta" className="border-y border-slate-800 bg-slate-900/50 px-4 py-10 sm:px-6 sm:py-14">
        <div className="mx-auto max-w-6xl">
          <h2 id="documente-ruta" className="text-2xl font-bold text-white sm:text-3xl">
            Ce documente și reguli să verifici înainte de plecare
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-white">Între țări din Uniunea Europeană</h3>
              <p className="mt-2 leading-relaxed text-slate-300">
                Pe rute precum România – Germania sau România – Italia, întreabă ce documente însoțesc bunurile
                și ce produse acceptă transportatorul. Dacă traseul trece printr-o țară din afara UE, verifică din timp
                dacă tranzitul schimbă documentele necesare.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-800/60 p-5 sm:p-6">
              <h3 className="text-lg font-semibold text-white">Spre sau dinspre destinații din afara UE</h3>
              <p className="mt-2 leading-relaxed text-slate-300">
                Pentru destinații precum Regatul Unit, Norvegia sau Republica Moldova, pregătește o descriere a bunurilor
                și întreabă ce acte doveditoare sunt necesare și cine se ocupă de formalitățile vamale, dacă se aplică.
                Verifică regulile pentru sensul cursei și pentru tipul bunurilor la autoritatea competentă.
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-slate-300">
            Pentru pasageri și animale de companie, verifică separat condițiile oficiale de intrare și tranzit.
            Găsești și sfaturi despre ambalare și documente în{' '}
            <Link href="/ghid" className="font-semibold text-orange-300 underline underline-offset-4 hover:text-orange-200">
              ghidurile de transport
            </Link>.
          </p>
        </div>
      </section>

      <FAQSection title="Întrebări despre rutele de transport" items={transportFaq} />

      {/* CTA */}
      <section aria-labelledby="cerere-ruta" className="px-4 pb-12 sm:pb-16">
        <div className="mx-auto max-w-6xl rounded-2xl border border-orange-400/20 bg-orange-500/5 p-6 text-center sm:p-8">
          <h2 id="cerere-ruta" className="text-2xl font-bold text-white">Știi deja de unde pleci și unde vrei să ajungi?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Publică gratuit cererea. Dacă un transportator îți scrie în chat, confirmă cu el traseul,
            opririle și condițiile. Curierul Perfect nu operează curse și nu face rezervări.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/comanda"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-700 px-5 py-2.5 font-semibold text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
            >
              Publică o cerere gratuită
            </Link>
            <Link
              href="/cum-functioneaza"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-600 px-5 py-2.5 font-semibold text-slate-200 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
            >
              Vezi cum funcționează platforma
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function RouteCard({ route }: { route: (typeof routes)[number] }) {
  return (
    <Link
      href={`/transport/${route.slug}`}
      aria-labelledby={`ruta-${route.slug}`}
      className="group block h-full rounded-2xl border border-slate-700 bg-slate-800/60 p-5 transition-colors hover:border-orange-500/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
    >
      <div className="flex items-center gap-4 mb-4">
        <div className="relative shrink-0">
          <Image src="/img/flag/ro.svg" alt="" width={32} height={24} className="rounded shadow" />
          <div className="absolute -right-2 -bottom-2">
            <Image src={`/img/flag/${route.flag}.svg`} alt="" width={32} height={24} className="rounded shadow" />
          </div>
        </div>
        <h3 id={`ruta-${route.slug}`} className="text-base font-semibold text-white transition-colors group-hover:text-orange-300">
          România – {route.country}
        </h3>
      </div>
      <p className="text-sm text-slate-300">Exemple: {route.cities}</p>
      <div className="mt-4 flex items-center gap-2 text-orange-400 text-sm font-medium">
        Ghidul rutei
        <svg aria-hidden="true" className="w-4 h-4 transition-transform motion-safe:group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  );
}