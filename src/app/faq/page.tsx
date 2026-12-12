import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Întrebări Frecvente (FAQ) - Curierul Perfect',
  description: 'Găsește răspunsuri despre cereri de transport, conturi, verificarea transportatorilor și comunicarea prin Curierul Perfect.',
  alternates: {
    canonical: 'https://curierulperfect.com/faq',
  },
};

// FAQ data for both display and structured data
const faqs = [
  {
    category: 'Despre platformă',
    questions: [
      { 
        q: 'Ce este Curierul Perfect și cum funcționează?', 
        a: 'Curierul Perfect conectează clienții care caută transport cu transportatori care pot răspunde la cereri. Completezi formularul, te autentifici pentru a-l trimite, apoi comunici cu transportatorii interesați prin chat.'
      },
      { 
        q: 'Cum stabilesc condițiile transportului?',
        a: 'Discută direct cu transportatorul prin chat pentru a stabili serviciul, disponibilitatea și condițiile înainte de a confirma înțelegerea.'
      },
      { 
        q: 'În ce țări activați și ce rute acoperiți?', 
        a: 'Poți selecta țările disponibile în formularul de comandă. Disponibilitatea transportului depinde de rutele și serviciile oferite de transportatorii activi.'
      },
      { 
        q: 'Care e diferența față de curierii tradiționali?', 
        a: 'Platforma permite publicarea unei cereri și comunicarea directă cu transportatorii interesați. Verifică profilul și clarifică detaliile serviciului înainte de a lua o decizie.'
      },
      {
        q: 'Este sigur să folosesc transportatori independenți?',
        a: 'Unele conturi de transportator sunt marcate ca verificate după ce administratorii examinează documentele trimise. Verifică starea afișată în profil și cere transportatorului orice informații suplimentare de care ai nevoie.'
      }
    ]
  },
  {
    category: 'Comenzi și transport',
    questions: [
      { 
        q: 'Cum plasez o comandă?', 
        a: 'Deschide formularul, completează detaliile cererii și autentifică-te sau creează un cont pentru a o trimite. După publicare, poți comunica prin chat cu transportatorii interesați.'
      },
      { 
        q: 'Cât durează până primesc oferte?', 
        a: 'Timpul și numărul răspunsurilor depind de disponibilitatea transportatorilor pentru ruta și serviciul cerut.'
      },
      { 
        q: 'Pot anula sau modifica o comandă?', 
        a: 'Poți modifica sau anula o cerere nouă din cont. Dacă ai început deja colaborarea cu un transportator, discută direct cu acesta pentru a stabili pașii următori.'
      },
      { 
        q: 'Ce se întâmplă dacă coletul se pierde sau e deteriorat?', 
        a: 'Contactează transportatorul prin chat și păstrează documentele relevante. Pentru ajutor suplimentar, folosește formularul de contact sau pagina de reclamații; condițiile de răspundere depind de acordul și asigurarea transportatorului.'
      },
      { 
        q: 'Pot urmări coletul în timp real?', 
        a: 'Platforma nu oferă urmărire GPS în timp real. Întreabă transportatorul ce actualizări poate furniza pe durata transportului.'
      }
    ]
  },
  {
    category: 'Înțelegeri și plată',
    questions: [
      { 
        q: 'Cum discut despre condițiile colaborării?',
        a: 'Folosește chat-ul pentru a clarifica serviciul, programul, responsabilitățile și orice alte condiții direct cu transportatorul.'
      },
      { 
        q: 'Cum se face plata transportului?',
        a: 'Platforma nu procesează plăți. Stabilește modalitatea de plată direct cu transportatorul și verifică toate condițiile înainte de a confirma.'
      },
      { 
        q: 'Ce trebuie să clarific înainte de transport?',
        a: 'Confirmă în scris detaliile serviciului, programul, modalitatea de plată și responsabilitățile fiecărei părți.'
      }
    ]
  },
  {
    category: 'Curieri și siguranță',
    questions: [
      { 
        q: 'Cum sunt verificați curierii din platformă?', 
        a: 'Administratorii examinează documentele trimise de transportatori și actualizează starea de verificare a contului. Verifică indicatorul afișat în profil; acesta nu înlocuiește verificarea condițiilor și documentelor relevante pentru transportul tău.'
      },
      { 
        q: 'Ce înseamnă badge-urile din profilul transportatorilor?', 
        a: 'Indicatorul „Verificat” înseamnă că administratorii au aprobat documentele solicitate pentru cont. Nu reprezintă un rating și nu garantează disponibilitatea unui anumit serviciu.'
      },
      { 
        q: 'Ce fac dacă am probleme cu un transport?', 
        a: 'Încearcă mai întâi să clarifici problema cu transportatorul prin chat. Dacă ai nevoie de ajutor suplimentar, contactează echipa prin pagina de contact sau trimite o reclamație.'
      }
    ]
  },
  {
    category: 'Servicii speciale',
    questions: [
      {
        q: 'Cum funcționează transportul de animale de companie?',
        a: 'Cerințele pentru transportul animalelor depind de specie, rută și reglementările aplicabile. Confirmă documentele și condițiile de transport direct cu transportatorul înainte de a trimite cererea.'
      },
      {
        q: 'Oferiti transport refrigerat?',
        a: 'Verifică dacă serviciul necesar poate fi selectat în formular și discută cerințele speciale direct cu transportatorul. Nu presupune că vehicule sau certificări specifice sunt disponibile.'
      },
      {
        q: 'Pot trimite bunuri foarte grele sau supradimensionate?',
        a: 'Descrie dimensiunile, greutatea și cerințele bunului în cerere. Transportatorul poate confirma dacă dispune de vehiculul și echipamentul necesar.'
      }
    ]
  }
];

// Generate FAQPage structured data
function generateFAQSchema() {
  const allQuestions = faqs.flatMap(section => 
    section.questions.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allQuestions
  };
}

// Generate BreadcrumbList structured data
const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Acasă',
      item: 'https://curierulperfect.com'
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Întrebări Frecvente',
      item: 'https://curierulperfect.com/faq'
    }
  ]
};

export default function FAQPage() {
  const faqSchema = generateFAQSchema();

  return (
    <>
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      
      <main className="min-h-screen bg-slate-900">
        {/* Breadcrumb Navigation */}
        <nav className="max-w-4xl mx-auto px-4 pt-6" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-sm text-gray-400">
            <li>
              <Link href="/" className="hover:text-orange-400 transition-colors">Acasă</Link>
            </li>
            <li className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-white">Întrebări Frecvente</span>
            </li>
          </ol>
        </nav>

        <section className="py-16 px-4 bg-linear-to-b from-slate-800 to-slate-900">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Întrebări <span className="text-gradient">Frecvente</span>
            </h1>
            <p className="text-xl text-gray-300">
              Găsește răspunsuri rapide la cele mai comune întrebări despre Curierul Perfect
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-4xl mx-auto space-y-12">
            {faqs.map((section, idx) => (
              <div key={idx}>
                <h2 className="text-2xl font-bold text-white mb-6">{section.category}</h2>
                <div className="space-y-4">
                  {section.questions.map((item, qIdx) => (
                    <details key={qIdx} className="card group">
                      <summary className="p-6 cursor-pointer flex justify-between items-center">
                        <span className="font-semibold text-white">{item.q}</span>
                        <svg className="w-5 h-5 text-orange-400 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <div className="px-6 pb-6 border-t border-white/5 pt-4 text-gray-300 leading-relaxed">{item.a}</div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 px-4 bg-slate-800/50">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Nu ai găsit răspunsul?</h2>
            <p className="text-gray-300 mb-8">Echipa noastră de suport e aici să te ajute!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" className="btn-primary px-8 py-3">Contactează-ne</Link>
              <a href="https://wa.me/447880312621" target="_blank" rel="noopener noreferrer" className="btn-secondary px-8 py-3 inline-flex items-center gap-2">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* SEO content */}
        <section className="py-12 sm:py-16 px-4 bg-slate-800/30">
          <div className="max-w-4xl mx-auto space-y-6 text-gray-300 leading-relaxed text-sm sm:text-base">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Ghid complet pentru utilizatorii Curierul Perfect</h2>
            <p>
              Curierul Perfect este conceput pentru a fi simplu de utilizat de oricine, indiferent de experiența cu platformele digitale. Această secțiune de întrebări frecvente este actualizată regulat pe baza întrebărilor reale primite de la utilizatorii noștri și acoperă toate aspectele importante ale platformei: cum să postezi o cerere, cum să compari ofertele, cum să comunici cu transportatorii, cum să faci plata în siguranță, cum să lași recenzii și multe altele. Pentru întrebări specifice care nu sunt acoperite aici, echipa noastră de suport este disponibilă prin formularul de contact, email și WhatsApp, răspunzând în general în câteva ore în timpul programului de lucru.
            </p>
            <p>
              Pentru clienții la prima utilizare a platformei, recomandăm să citești și paginile noastre dedicate Cum funcționează și Despre noi pentru o înțelegere completă a procesului și a valorilor care ne definesc. Procesul tipic durează doar 2-3 minute pentru a posta o cerere, primești oferte în câteva ore și poți finaliza un transport în 24-72 ore pentru rute interne sau 3-7 zile pentru transport internațional. Toate aceste etape sunt clare și transparente, fără surprize neplăcute.
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Aspecte tehnice și sfaturi de utilizare</h2>
            <p>
              Platforma Curierul Perfect funcționează optim pe toate dispozitivele moderne: computer, tabletă, smartphone. Pentru cea mai bună experiență, recomandăm un browser modern (Chrome, Firefox, Safari, Edge - versiuni recente) și o conexiune stabilă la internet. Pentru utilizatorii care preferă mobilul, site-ul este complet responsiv și se adaptează automat la dimensiunea ecranului. Procesul de înregistrare durează doar câteva minute și necesită un email valid și un număr de telefon (pentru verificarea SMS și comunicare cu transportatorii). După înregistrare, profilul tău este salvat și poți reveni oricând pentru a posta cereri noi, vedea istoricul transporturilor sau gestiona setările contului.
            </p>
            <p>
              Pentru a maximiza șansele de a primi oferte bune și rapide, recomandăm să oferi cât mai multe detalii relevante în cererea ta: descriere clară a bunurilor (tip, materiale, dimensiuni aproximative, greutate estimată), fotografii dacă este posibil (mai ales pentru mobilă și obiecte fragile), adrese exacte cu coduri poștale, flexibilitate în dată dacă este posibil (oferă o fereastră de 2-3 zile pentru cele mai bune prețuri), instrucțiuni clare pentru manipulare specială sau acces dificil. Cu cât informațiile sunt mai complete, cu atât ofertele primite vor fi mai precise și nu vor exista surprize la finalizare.
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Reglementări legale și protecția datelor</h2>
            <p>
              Curierul Perfect operează în conformitate strictă cu legislația română și europeană privind protecția datelor personale (GDPR). Toate datele tale sunt stocate securizat, criptate în tranzit și la rest, accesibile doar pentru tine și transportatorii pe care îi alegi pentru comunicare. Nu vindem niciodată date către terți și nu permitem accesul nepermis la informațiile tale personale. Politica noastră completă de confidențialitate este disponibilă în secțiunea dedicată din meniul site-ului, iar pentru orice întrebare sau cerere legată de datele tale (acces, ștergere, portabilitate), echipa noastră DPO răspunde în maxim 30 zile conform reglementărilor GDPR.
            </p>
            <p>
              Pentru transport internațional între România și alte țări UE, beneficiezi de libertatea de circulație a bunurilor pentru consum personal, fără controale vamale sau taxe suplimentare. Pentru transport spre țări non-UE (Marea Britanie post-Brexit, Norvegia, Moldova), aplicăm proceduri vamale specifice cu documentație detaliată. Transportatorii noștri oferă consiliere completă pentru toate aceste aspecte, iar echipa de suport poate oferi clarificări suplimentare. Pentru cazuri complexe (transport de medicamente cu rețetă, obiecte de valoare deosebită, animale exotice), recomandăm contactul prealabil cu echipa noastră pentru consultanță personalizată înainte de a posta cererea, asigurând astfel o experiență de transport fără probleme.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
