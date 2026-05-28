'use client';

import dynamic from 'next/dynamic';
import {
  HeroSection,
  HowItWorksSection,
  PlatformVsFacebook,
  ProcessTimeline,
} from '@/components/home';
import { COMPANY_INFO, CONTACT_INFO, SOCIAL_LINKS } from '@/lib/contact';

// Lazy load WhatsApp button - not critical for initial render
const WhatsAppButton = dynamic(() => import('@/components/ui/WhatsAppButton'), {
  ssr: false,
  loading: () => null,
});

// Structured data for SEO (static - defined outside component)
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": COMPANY_INFO.name,
  "url": COMPANY_INFO.url,
  "logo": COMPANY_INFO.logo,
  "description": COMPANY_INFO.description,
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": CONTACT_INFO.phone,
    "contactType": "customer service",
    "availableLanguage": ["Romanian", "English"]
  },
  "sameAs": [
    SOCIAL_LINKS.facebook
  ],
  "areaServed": {
    "@type": "Place",
    "name": COMPANY_INFO.areaServed
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Servicii de Transport",
    "itemListElement": [
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transport colete" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transport plicuri" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transport persoane" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transport mobilă" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transport electronice" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transport animale" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Transport cu platformă" } },
      { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tractări auto" } }
    ]
  }
};

// WebSite schema with search functionality - enables sitelinks searchbox in Google
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": COMPANY_INFO.name,
  "url": COMPANY_INFO.url,
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://curierulperfect.com/comanda?serviciu={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
};

export default function Home() {
  return (
    <>
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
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
              Curierul Perfect este cea mai modernă platformă românească de transport care conectează direct clienții cu transportatori profesioniști verificați pentru orice tip de serviciu de livrare în România și Europa. Indiferent dacă ai nevoie să trimiți un colet familiei din diaspora, să muți complet o casă în altă țară, să transporți un autoturism între România și Germania, Italia sau Spania, sau să călătorești confortabil cu microbuzul spre destinații europene, platforma noastră îți oferă acces la o rețea largă de transportatori verificați cu prețuri transparente și competitive. Acoperim 20 de țări europene: Germania, Italia, Spania, Marea Britanie (Anglia, Scoția, Țara Galilor, Irlanda de Nord), Franța, Belgia, Olanda, Austria, Portugalia, Grecia, Irlanda, Moldova, Danemarca, Suedia, Norvegia, Finlanda - plus toate regiunile României.
            </p>
            <p>
              Modelul nostru de marketplace elimină intermediarii și comisioanele ascunse, oferind transparență totală în procesul de transport. Postezi cererea ta gratuit în doar 2-3 minute, primești între 3 și 10 oferte personalizate de la transportatori verificați în câteva ore, compari toate ofertele într-un dashboard unic (vezi prețuri, recenzii, profile complete cu istoricul transportatorilor), alegi oferta care ți se potrivește cel mai bine și comunici direct cu transportatorul prin sistemul integrat de mesagerie al platformei. Nu există intermediari care să distorsioneze informațiile sau să ia comisioane, iar prețurile sunt în medie cu 30-50% mai mici decât tarifele companiilor internaționale de curierat pentru rute similare.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Servicii complete de transport disponibile pe platformă</h2>
            <p>
              Pe Curierul Perfect găsești transportatori specializați pentru toate tipurile de servicii: transport colete (de la plicuri și documente importante până la cutii mari și pachete grele de zeci de kilograme), transport mobilă cu echipe specializate în împachetare și instalare la destinație, transport persoane cu microbuze moderne care fac curse regulate spre principalele destinații europene, transport autoturisme pe platforme specializate cu asigurare full, transport electronice cu protecție anti-zguduire pentru obiecte fragile precum televizoare, calculatoare, electrocasnice mari, transport animale de companie cu respectarea tuturor reglementărilor sanitar-veterinare europene, tractări auto pentru situații de urgență, plus transport paleți și marfă comercială pentru afaceri. Pentru fiecare serviciu, dispunem de transportatori experimentați cu echipamentele și calificările necesare.
            </p>
            <p>
              Toți transportatorii din platforma noastră sunt verificați în 4 etape riguroase: documente de identitate (CI sau pașaport), documente vehicul (RCA, ITP, certificat de înmatriculare), licențe transport (ARR pentru transport național, copie conformă pentru internațional) și asigurări specifice (CMR pentru marfă internațională, RCA Europe pentru toate țările tranzitate, Casco pentru vehicule). Procesul de verificare este realizat manual de echipa noastră înainte ca un transportator să poată activa contul și primi cereri. Sistemul de recenzii este verificat și nu poate fi manipulat: doar clienții care au finalizat un transport pot lăsa o recenzie publică, iar toate recenziile sunt vizibile cu istoricul complet al transportatorului. Aceasta îți permite să faci alegeri informate bazate pe experiențele reale ale altor clienți.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Avantajele alegerii Curierul Perfect față de alternative</h2>
            <p>
              Înainte de Curierul Perfect, milioane de români căutau servicii de transport pe grupuri de Facebook (cu riscul de a fi păcăliți de transportatori neverificați), prin recomandări limitate (depinzând de cercul personal) sau la companii internaționale de curierat cu prețuri foarte mari. Platforma noastră elimină toate aceste probleme oferind o experiență profesionistă, sigură și transparentă. Comparativ cu grupurile de Facebook, oferim verificare riguroasă a transportatorilor (vs. nimeni nu verifică pe Facebook), sistem de recenzii care nu poate fi manipulat (vs. comentarii care pot fi șterse), comunicare salvată în istoric pentru dovada acordurilor (vs. mesaje care dispar), suport echipă pentru rezolvarea problemelor (vs. nimeni nu intervine pe Facebook).
            </p>
            <p>
              Comparativ cu companiile internaționale de curierat, oferim prețuri cu 30-50% mai mici pentru transport personal (deoarece transportatorii independenți au costuri operaționale mai mici și nu există marje de profit ale companiilor mari), flexibilitate totală în programare (negocierez direct ora și data cu transportatorul), comunicare directă în română fără intermediari, plus servicii specializate care nu sunt oferite de companiile mari (transport mobilă pentru mutări complete, transport persoane cu microbuze, transport animale de companie). Pentru românii din diaspora care trimit regulat pachete acasă sau bunuri spre familia din România, economiile lunare pot ajunge la sute de RON.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white">Începe acum, este simplu și gratuit</h2>
            <p>
              Începerea pe Curierul Perfect este foarte simplă și complet gratuită pentru clienți. Nu este nevoie să te înregistrezi pentru a posta primul cerere - poți încerca direct platforma pentru a vedea cum funcționează. Completezi formularul cu detaliile transportului tău (tip serviciu, adrese, dimensiuni, data dorită) și în câteva ore vei primi oferte personalizate de la transportatori verificați. După ce alegi oferta potrivită și comunici cu transportatorul, plata se face direct între tine și el (cash la ridicare/livrare, transfer bancar sau card prin POS mobil), fără comisioane ale platformei. Echipa noastră de suport este disponibilă zilnic prin telefon, email, WhatsApp și formular de contact pentru orice întrebare sau asistență.
            </p>
            <p>
              Pentru transportatori profesioniști care doresc să se înscrie ca parteneri, oferim platforma cea mai bună din România pentru a-ți construi sau extinde afacerea. Primești cereri verificate zilnic, eviți cheltuielile mari de marketing, beneficiezi de vizibilitate constantă în fața clienților și îți poți optimiza câștigurile prin sistemul transparent de oferte. Înregistrarea ca partener este gratuită, iar procesul de verificare durează doar 24-72 ore. Mii de transportatori români deja activi pe platformă raportează creșteri semnificative ale veniturilor lunare datorită Curierul Perfect. Indiferent dacă ești client cu o nevoie ocazională de transport sau transportator profesionist care vrei să îți crești afacerea, Curierul Perfect este partenerul tău de încredere pentru transport în România și Europa.
            </p>
          </div>
        </section>

        {/* Floating Elements */}
        <WhatsAppButton />
      </main>
    </>
  );
}

