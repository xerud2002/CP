import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import HomeWhatsAppButton from '@/components/home/HomeWhatsAppButton';
import {
  HeroSection,
  HowItWorksSection,
  PlatformVsFacebook,
  ProcessTimeline,
} from '@/components/home';

export const metadata: Metadata = {
  alternates: {
    canonical: 'https://curierulperfect.com',
  },
};

const popularRoutes = [
  { slug: 'romania-germania', country: 'Germania', flag: 'de' },
  { slug: 'romania-italia', country: 'Italia', flag: 'it' },
  { slug: 'romania-spania', country: 'Spania', flag: 'es' },
  { slug: 'romania-uk', country: 'Regatul Unit', flag: 'gb' },
  { slug: 'romania-franta', country: 'Franța', flag: 'fr' },
  { slug: 'romania-austria', country: 'Austria', flag: 'at' },
  { slug: 'romania-belgia', country: 'Belgia', flag: 'be' },
  { slug: 'romania-olanda', country: 'Olanda', flag: 'nl' },
];

const trustPoints = [
  {
    title: 'Documente verificate de un administrator',
    text: 'Transportatorii încarcă actul de identitate, asigurarea RCA și certificatul de înmatriculare al vehiculului. Un administrator le verifică, iar insigna „Verificat” apare doar după aprobare.',
  },
  {
    title: 'Gratuit pentru clienți',
    text: 'Publicarea cererii și discuțiile cu transportatorii nu te costă nimic. Platforma nu percepe comision; condițiile transportului le stabilești direct cu transportatorul.',
  },
  {
    title: 'Tu alegi cu cine vorbești',
    text: 'Nu ești obligat să accepți nicio propunere. Citești mesajele, verifici profilul transportatorului și decizi singur cu cine continui.',
  },
  {
    title: 'Comunicarea rămâne în platformă',
    text: 'Fiecare discuție are loc în chatul legat de cererea ta, așa că păstrezi într-un singur loc tot ce ai stabilit cu fiecare transportator.',
  },
];

export default function Home() {
  return (
    <>
      <main className="relative min-h-screen bg-slate-900">
        <HeroSection />
        <HowItWorksSection />
        <PlatformVsFacebook />
        <ProcessTimeline />

        {/* Trust */}
        <section className="px-4 py-12 sm:py-16" aria-labelledby="trust-heading">
          <div className="max-w-6xl mx-auto">
            <h2 id="trust-heading" className="mb-3 text-center text-2xl font-semibold text-white sm:text-3xl">
              Cum funcționează încrederea pe Curierul Perfect
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-center text-slate-300">
              Ce face concret platforma și ce rămâne de stabilit direct între tine și transportator.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {trustPoints.map((point) => (
                <div key={point.title} className="rounded-2xl border border-slate-700 bg-slate-800 p-6 shadow-sm">
                  <h3 className="mb-2 text-lg font-semibold text-white">{point.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-300">{point.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-slate-200">
              Ai întrebări?{' '}
              <a
                href="https://wa.me/447880312621"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-200 underline underline-offset-2 hover:text-emerald-300"
              >
                Scrie-ne pe WhatsApp
              </a>
            </p>
          </div>
        </section>

        {/* Popular routes */}
        <section className="bg-slate-800/40 px-4 py-12 sm:py-16" aria-labelledby="routes-heading">
          <div className="max-w-6xl mx-auto">
            <h2 id="routes-heading" className="mb-10 text-center text-2xl font-semibold text-white sm:text-3xl">
              Rute populare
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {popularRoutes.map((route) => (
                <li key={route.slug}>
                  <Link
                    href={`/transport/${route.slug}`}
                    className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-800 p-4 text-sm text-slate-100 shadow-sm transition-colors hover:border-orange-400/60 hover:text-orange-200"
                  >
                    <Image src={`/img/flag/${route.flag}.svg`} alt="" width={28} height={20} className="rounded shadow shrink-0" />
                    <span>România - {route.country}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-slate-300">
              <Link href="/transport" className="text-orange-200 underline underline-offset-2 hover:text-orange-300">
                Vezi toate rutele de transport
              </Link>
              {' · '}
              <Link href="/ghid" className="text-orange-200 underline underline-offset-2 hover:text-orange-300">
                Ghiduri de transport
              </Link>
            </p>
          </div>
        </section>

        {/* SEO content */}
        <section className="px-4 py-12 sm:py-16">
          <div className="mx-auto max-w-4xl space-y-6 text-sm leading-relaxed text-slate-200 sm:text-base">
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">Curierul Perfect, platforma de transport pentru România și Europa</h2>
            <p>
              Curierul Perfect este o platformă de cereri de transport în România și între România și alte țări europene. Publici gratuit o cerere, iar transportatorii independenți interesați îți răspund în chat. Platforma nu efectuează transportul și nu procesează plăți: disponibilitatea, costul și condițiile se stabilesc direct cu transportatorul.
            </p>
            <p>
              Completează cererea cu serviciul și ruta dorite. Pentru a o trimite, autentifică-te sau creează un cont; transportatorii eligibili pot apoi contacta clientul prin mesageria platformei. Detaliile și condițiile transportului se stabilesc direct între client și transportator.
            </p>
            <h3 className="text-xl font-semibold text-white sm:text-2xl">Ce poți solicita</h3>
            <p>
              Poți solicita transport de colete, plicuri, mobilă, electronice, persoane, autoturisme, animale sau paleți, precum și tractări. Vezi <Link href="/servicii" className="text-orange-200 underline underline-offset-2 hover:text-orange-300">exemple pentru fiecare serviciu</Link> înainte de a completa cererea.
            </p>
            <p>
              Unele funcții sunt disponibile doar conturilor de transportator aprobate. Poți verifica starea de verificare afișată în profil și poți cere transportatorului detalii suplimentare înainte de a lua o decizie.
            </p>
            <h3 className="text-xl font-semibold text-white sm:text-2xl">Avantajele alegerii Curierul Perfect față de alternative</h3>
            <p>
              Platforma oferă un loc pentru publicarea cererilor și comunicarea cu transportatorii interesați. Citește profilul disponibil și clarifică în chat serviciile, condițiile și responsabilitățile înainte de a încheia o înțelegere.
            </p>
            <p>
              Ruta, serviciul și disponibilitatea se discută direct cu transportatorul. Curierul Perfect nu afișează prețuri sau recenzii ale transportatorilor în prezent. Pentru sfaturi despre ambalare, acte și vamă, citește <Link href="/ghid" className="text-orange-200 underline underline-offset-2 hover:text-orange-300">Ghiduri de transport</Link>.
            </p>
            <h3 className="text-xl font-semibold text-white sm:text-2xl">Cum începi</h3>
            <p>
              Deschide formularul de comandă, completează detaliile necesare și autentifică-te pentru a trimite cererea. După publicare, poți comunica cu transportatorii prin chat și stabili direct cu aceștia detaliile transportului.
            </p>
            <p>
              Transportatorii își pot crea un cont, completa profilul și trimite documentele solicitate pentru verificare. După aprobare, pot accesa cererile compatibile cu serviciile selectate.
            </p>
          </div>
        </section>

        {/* Floating Elements */}
        <HomeWhatsAppButton />
      </main>
    </>
  );
}

