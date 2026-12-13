import Link from 'next/link';
import { serviceTypes } from '@/lib/constants';
import { ServiceIcon } from '@/components/icons/ServiceIcons';
import type { Metadata } from 'next';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';

const serviceGuidance: Record<string, { examples: string; requestTip: string }> = {
  colete: {
    examples: 'Pentru cutii cu haine, cărți, cadouri sau alte bunuri personale.',
    requestTip: 'Notează câte colete ai, ce conțin și ce dimensiuni și greutate au după ambalare.',
  },
  plicuri: {
    examples: 'Pentru acte, contracte și alte documente care încap într-un plic.',
    requestTip: 'Spune dacă sunt originale, când trebuie să ajungă și dacă vrei confirmare de predare.',
  },
  persoane: {
    examples: 'Pentru călătorii individuale sau în grup, cu bagaje ori opriri convenite din timp.',
    requestTip: 'Indică numărul de pasageri, data dorită, punctele de întâlnire și câte bagaje ai.',
  },
  electronice: {
    examples: 'Pentru televizoare, calculatoare, monitoare și electrocasnice care cer protecție la manipulare.',
    requestTip: 'Precizează cum sunt ambalate, dacă au baterii și dacă trebuie ținute într-o anumită poziție.',
  },
  animale: {
    examples: 'Pentru o călătorie cu un câine sau o pisică, cu tine sau fără însoțitor.',
    requestTip: 'Menționează talia, dacă animalul călătorește cu tine și dacă ai o cușcă de transport.',
  },
  platforma: {
    examples: 'Pentru mutarea planificată a unui vehicul, de exemplu o mașină cumpărată în altă țară.',
    requestTip: 'Indică marca și modelul, dacă pornește și dacă există spațiu pentru încărcare la ridicare.',
  },
  tractari: {
    examples: 'Pentru un vehicul rămas în pană sau avariat, care trebuie dus la un service ori într-un loc sigur.',
    requestTip: 'Comunică locul exact, dacă roțile se învârt și dacă vehiculul e într-o parcare cu acces limitat.',
  },
  mobila: {
    examples: 'Pentru una sau mai multe piese de mobilier ori pentru o mutare de locuință.',
    requestTip: 'Fă o listă cu piesele mari și notează etajul, accesul la lift și dacă ai nevoie de ajutor la încărcare.',
  },
  paleti: {
    examples: 'Pentru marfă pregătită pe paleți, inclusiv loturi care nu ocupă un camion întreg.',
    requestTip: 'Indică numărul de paleți, greutatea și înălțimea fiecăruia și dacă ai stivuitor la ambele adrese.',
  },
};

const serviciiFaq = [
  { q: 'Ce categorie aleg dacă trimit mobilă și cutii în aceeași cursă?', a: 'Dacă organizezi o mutare, alege „Mobilă & Mutări” și trece și cutiile în lista de obiecte. Dacă ai doar cutii, fără mobilier sau alte obiecte voluminoase, alege „Colete & Pachete”.' },
  { q: 'Pot trimite obiecte fragile sau valoroase?', a: 'Depinde de ce acceptă transportatorul. Spune ce obiecte ai, cum sunt ambalate și întreabă cum vor fi fixate în vehicul. Pentru bunuri de valoare, cere în scris detalii despre acoperire și excluderi înainte de predare.' },
  { q: 'Ce verific înainte de transportul unui animal de companie?', a: 'Verifică cerințele oficiale pentru ruta și situația ta, inclusiv dacă animalul călătorește neînsoțit. În chat, confirmă că transportatorul acceptă animalul și discută despre cușcă, apă și pauze.' },
  { q: 'Există o categorie pentru transport frigorific?', a: 'Nu. Dacă ai nevoie de temperatură controlată, scrie în cerere intervalul necesar și confirmă în chat că transportatorul are vehiculul potrivit și acceptă produsul.' },
  { q: 'Pot folosi platforma dacă am rămas în pană?', a: 'Poți publica o cerere pentru tractare, dar platforma nu este un serviciu de intervenție și nu garantează un răspuns imediat. Dacă ai nevoie de ajutor pe loc, apelează direct un serviciu de asistență rutieră.' },
];

const description = `Compară cele ${serviceTypes.length} categorii de transport, de la colete și mutări la transport auto. Vezi ce să pregătești înainte de a publica gratuit o cerere.`;

export const metadata: Metadata = {
  title: 'Servicii de transport: ce poți solicita',
  description,
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Servicii de transport | Curierul Perfect',
    description,
    url: 'https://curierulperfect.com/servicii',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
};

export default function ServiciiPage() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Breadcrumbs items={[{ name: 'Servicii' }]} />
      {/* Hero Section */}
      <section className="py-8 sm:py-12 lg:py-16 xl:py-20 px-4 bg-linear-to-b from-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-orange-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-48 sm:w-72 h-48 sm:h-72 bg-emerald-500/5 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs sm:text-sm font-medium mb-4 sm:mb-6">
            <svg aria-hidden="true" className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
            </svg>
            {serviceTypes.length} categorii de transport
          </div>
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3 sm:mb-4 px-2">
            Servicii de <span className="text-gradient">transport</span>
          </h1>
          <p className="mx-auto max-w-2xl px-2 text-base leading-relaxed text-slate-300 lg:text-lg">
            Vrei să trimiți un colet, să organizezi o mutare sau să găsești o cursă pentru pasageri?
            Alege categoria după ce ai de transportat. Poți publica gratuit o cerere pentru o rută în România
            sau între România și alte țări europene.
          </p>
          <Link href="/comanda" className="mt-6 inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400">
            Publică o cerere gratuită
          </Link>
        </div>
      </section>

      <section aria-labelledby="categorii-transport" className="px-4 py-8 sm:py-12 lg:py-16">
        <div className="max-w-6xl mx-auto">
          <h2 id="categorii-transport" className="text-2xl font-bold text-white sm:text-3xl">
            Ce vrei să transporți?
          </h2>
          <p className="mb-6 mt-2 max-w-2xl text-slate-300">
            Mai jos găsești exemple pentru fiecare categorie și detalii care îi ajută pe transportatori
            să îți spună dacă pot prelua cererea.
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {serviceTypes.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/servicii/${service.id}`}
                  aria-labelledby={`serviciu-${service.id}`}
                  className={`group block h-full rounded-2xl border border-slate-700 bg-slate-800/70 p-5 shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 sm:p-6 ${service.hoverBorder}`}
                >
                  <div className="flex items-center gap-4">
                    <span aria-hidden="true" className={`flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-lg ring-1 ring-white/25 ring-inset ${service.iconGradient} ${service.iconGlow}`}>
                      <ServiceIcon service={service.id} className="size-6 drop-shadow-sm" />
                    </span>
                    <h3 id={`serviciu-${service.id}`} className="text-lg font-semibold leading-snug text-white group-hover:underline group-hover:underline-offset-4">
                      {service.label}
                      <ArrowRightIcon aria-hidden="true" width={16} height={16} className={`ml-2 inline-block ${service.color}`} />
                    </h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-200">{serviceGuidance[service.id].examples}</p>
                  <p className="mt-3 border-t border-slate-700 pt-3 text-sm leading-relaxed text-slate-300">
                    <strong className="font-semibold text-white">În cerere:</strong>{' '}
                    {serviceGuidance[service.id].requestTip}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="confirmare-transport" className="border-y border-slate-800 bg-slate-950/50 px-4 py-10 sm:py-14">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 id="confirmare-transport" className="text-2xl font-bold text-white sm:text-3xl">
              Ce stabilești cu transportatorul înainte să accepți
            </h2>
            <p className="mt-3 leading-relaxed text-slate-300">
              Curierul Perfect te pune în legătură cu transportatori, dar nu efectuează transportul.
              Insigna „Verificat” arată că un administrator a aprobat documentele solicitate pentru cont,
              nu că platforma garantează cursa sau asigură bunurile.
            </p>
          </div>
          <div>
            <ul className="list-disc space-y-3 pl-5 text-slate-300 marker:text-orange-400">
              <li><strong className="text-white">Serviciile incluse:</strong> cine ambalează, demontează, încarcă și descarcă, după caz.</li>
              <li><strong className="text-white">Predarea:</strong> la adresă sau la un punct de întâlnire, cine preia bunurile și cum confirmă primirea.</li>
              <li><strong className="text-white">Dacă se schimbă ceva:</strong> cum ești anunțat și ce ați convenit pentru întârzieri, anulări sau deteriorări.</li>
            </ul>
            <p className="mt-4 text-sm text-slate-300">Păstrează în chat un rezumat al celor convenite, ca să îl poți consulta ulterior.</p>
          </div>
        </div>
      </section>

      <FAQSection title="Întrebări despre categoriile de transport" items={serviciiFaq} />

      <section aria-labelledby="cerere-transport" className="px-4 pb-12 sm:pb-16">
        <div className="mx-auto max-w-6xl rounded-2xl border border-orange-400/20 bg-orange-500/5 p-6 text-center sm:p-8">
          <h2 id="cerere-transport" className="text-2xl font-bold text-white">Ai ales categoria?</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-300">
            Completează cererea cu localitățile și perioada dorită. Publicarea este gratuită pentru clienți,
            iar transportatorii interesați îți pot scrie în chat.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/comanda" className="inline-flex min-h-11 items-center justify-center rounded-lg bg-orange-700 px-5 py-2.5 font-semibold text-white hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400">Publică o cerere gratuită</Link>
            <Link href="/transport" className="inline-flex min-h-11 items-center justify-center rounded-lg border border-slate-600 px-5 py-2.5 font-semibold text-slate-200 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400">Explorează rutele de transport</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
