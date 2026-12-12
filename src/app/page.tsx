'use client';

import dynamic from 'next/dynamic';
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

export default function Home() {
  return (
    <>
      <main className="min-h-screen relative bg-slate-900">
        <HeroSection />
        <HowItWorksSection />
        <PlatformVsFacebook />
        <ProcessTimeline />

        {/* SEO content */}
        <section className="py-12 sm:py-16 px-4 bg-slate-800/30">
          <div className="max-w-4xl mx-auto space-y-6 text-gray-300 leading-relaxed text-sm sm:text-base">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Curierul Perfect, platforma de transport pentru România și Europa</h1>
            <p>
              Curierul Perfect conectează clienții care caută servicii de transport cu transportatori care își pot crea profil și pot răspunde la cereri. Poți descrie o solicitare pentru servicii precum colete, mobilă, transport persoane sau transport auto; disponibilitatea depinde de transportatorii activi pe ruta aleasă.
            </p>
            <p>
              Completează cererea cu serviciul și ruta dorite. Pentru a o trimite, autentifică-te sau creează un cont; transportatorii eligibili pot apoi contacta clientul prin mesageria platformei. Detaliile și condițiile transportului se stabilesc direct între client și transportator.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Servicii complete de transport disponibile pe platformă</h2>
            <p>
              Serviciile selectabile includ colete, plicuri, mobilă, electronice, transport persoane, autoturisme, tractări și transport animale. Verifică cerințele și disponibilitatea fiecărui transportator înainte de a confirma o înțelegere.
            </p>
            <p>
              Unele funcții sunt disponibile doar conturilor de transportator aprobate. Poți verifica starea de verificare afișată în profil și poți cere transportatorului detalii suplimentare înainte de a lua o decizie.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Avantajele alegerii Curierul Perfect față de alternative</h2>
            <p>
              Platforma oferă un loc pentru publicarea cererilor și comunicarea cu transportatorii interesați. Citește profilul disponibil și clarifică în chat serviciile, condițiile și responsabilitățile înainte de a încheia o înțelegere.
            </p>
            <p>
              Ruta, serviciul și disponibilitatea se discută direct cu transportatorul. Curierul Perfect nu afișează prețuri sau recenzii ale transportatorilor în prezent.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Cum începi</h2>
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

