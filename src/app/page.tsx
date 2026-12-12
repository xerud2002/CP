'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import {
  HeroSection,
  HowItWorksSection,
  PlatformVsFacebook,
  ProcessTimeline,
} from '@/components/home';

// Lazy load WhatsApp button - not critical for initial render
const WhatsAppButton = dynamic(() => import('@/components/ui/WhatsAppButton'), {
  ssr: false,
  loading: () => null,
});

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
      <main className="min-h-screen relative bg-slate-900">
        <HeroSection />
        <HowItWorksSection />
        <PlatformVsFacebook />
        <ProcessTimeline />

        {/* Trust */}
        <section className="py-12 sm:py-16 px-4" aria-labelledby="trust-heading">
          <div className="max-w-6xl mx-auto">
            <h2 id="trust-heading" className="text-2xl sm:text-3xl font-bold text-white text-center mb-3">
              Cum funcționează încrederea pe Curierul Perfect
            </h2>
            <p className="text-gray-400 text-center max-w-2xl mx-auto mb-10">
              Ce face concret platforma și ce rămâne de stabilit direct între tine și transportator.
            </p>
            <div className="grid gap-6 sm:grid-cols-2">
              {trustPoints.map((point) => (
                <div key={point.title} className="rounded-2xl bg-slate-800/50 border border-white/10 p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{point.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{point.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-gray-300">
              Ai întrebări? Scrie-ne pe WhatsApp:{' '}
              <a
                href="https://wa.me/447880312621"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
              >
                +44 7880 312621
              </a>
            </p>
          </div>
        </section>

        {/* Popular routes */}
        <section className="py-12 sm:py-16 px-4 bg-slate-800/30" aria-labelledby="routes-heading">
          <div className="max-w-6xl mx-auto">
            <h2 id="routes-heading" className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
              Rute populare
            </h2>
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {popularRoutes.map((route) => (
                <li key={route.slug}>
                  <Link
                    href={`/transport/${route.slug}`}
                    className="flex items-center gap-3 rounded-xl bg-slate-800/60 border border-white/10 hover:border-orange-500/40 p-4 text-sm text-white hover:text-orange-400 transition-colors"
                  >
                    <Image src={`/img/flag/${route.flag}.svg`} alt="" width={28} height={20} className="rounded shadow shrink-0" />
                    <span>România - {route.country}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-center text-gray-400">
              <Link href="/transport" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
                Vezi toate rutele de transport
              </Link>
              {' · '}
              <Link href="/ghid" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
                Ghiduri de transport
              </Link>
            </p>
          </div>
        </section>

        {/* SEO content */}
        <section className="py-12 sm:py-16 px-4 bg-slate-800/30">
          <div className="max-w-4xl mx-auto space-y-6 text-gray-300 leading-relaxed text-sm sm:text-base">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Curierul Perfect, platforma de transport pentru România și Europa</h2>
            <p>
              Curierul Perfect conectează clienții care caută servicii de transport cu transportatori care își pot crea profil și pot răspunde la cereri. Poți descrie o solicitare pentru servicii precum colete, mobilă, transport persoane sau transport auto; disponibilitatea depinde de transportatorii activi pe ruta aleasă.
            </p>
            <p>
              Completează cererea cu serviciul și ruta dorite. Pentru a o trimite, autentifică-te sau creează un cont; transportatorii eligibili pot apoi contacta clientul prin mesageria platformei. Detaliile și condițiile transportului se stabilesc direct între client și transportator.
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">Servicii complete de transport disponibile pe platformă</h3>
            <p>
              Serviciile selectabile includ colete, plicuri, mobilă, electronice, transport persoane, autoturisme, tractări și transport animale. Verifică cerințele și disponibilitatea fiecărui transportator înainte de a confirma o înțelegere.
            </p>
            <p>
              Unele funcții sunt disponibile doar conturilor de transportator aprobate. Poți verifica starea de verificare afișată în profil și poți cere transportatorului detalii suplimentare înainte de a lua o decizie.
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">Avantajele alegerii Curierul Perfect față de alternative</h3>
            <p>
              Platforma oferă un loc pentru publicarea cererilor și comunicarea cu transportatorii interesați. Citește profilul disponibil și clarifică în chat serviciile, condițiile și responsabilitățile înainte de a încheia o înțelegere.
            </p>
            <p>
              Ruta, serviciul și disponibilitatea se discută direct cu transportatorul. Curierul Perfect nu afișează prețuri sau recenzii ale transportatorilor în prezent. Pentru sfaturi despre ambalare, acte și vamă, citește <Link href="/ghid" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">Ghiduri de transport</Link>.
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-white">Cum începi</h3>
            <p>
              Deschide formularul de comandă, completează detaliile necesare și autentifică-te pentru a trimite cererea. După publicare, poți comunica cu transportatorii prin chat și stabili direct cu aceștia detaliile transportului.
            </p>
            <p>
              Transportatorii își pot crea un cont, completa profilul și trimite documentele solicitate pentru verificare. După aprobare, pot accesa cererile compatibile cu serviciile selectate.
            </p>
          </div>
        </section>

        {/* Floating Elements */}
        <WhatsAppButton />
      </main>
    </>
  );
}

