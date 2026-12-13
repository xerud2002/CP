import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Întrebări Frecvente (FAQ)',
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
        a: 'Poți modifica sau șterge cererea cât timp are statusul „Nouă”. După primul mesaj de la un transportator, statusul devine „În lucru”; discută cu acesta în chat despre orice schimbare.'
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
        q: 'Oferiți transport refrigerat?',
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
              Găsește răspunsuri la cele mai comune întrebări despre Curierul Perfect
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
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Ghid pentru utilizatorii Curierul Perfect</h2>
            <p>
              Curierul Perfect este o platformă gratuită pentru clienți: publici o cerere de transport, transportatorii interesați îți scriu în chat, iar tu decizi cu cine colaborezi. Platforma nu procesează plăți, nu afișează prețuri și nu are în prezent recenzii sau rating public. Prețul, data și condițiile transportului se stabilesc direct cu transportatorul.
            </p>
            <p>
              Dacă folosești platforma pentru prima dată, citește și paginile{' '}
              <Link href="/cum-functioneaza" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">Cum funcționează</Link> și{' '}
              <Link href="/despre" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">Despre noi</Link>. Pentru sfaturi practice despre ambalare, acte și vamă, vezi{' '}
              <Link href="/ghid" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">Ghiduri de transport</Link>.
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Sfaturi pentru o cerere clară</h2>
            <p>
              Cu cât cererea e mai completă, cu atât transportatorii înțeleg mai ușor ce ai nevoie: descrie bunurile (tip, dimensiuni aproximative, greutate estimată), adaugă fotografii pentru mobilă sau obiecte fragile, indică localitățile exacte și menționează dacă ai o perioadă flexibilă sau instrucțiuni speciale de manipulare și acces.
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Transport în UE și în afara UE</h2>
            <p>
              Între România și țările UE, bunurile personale circulă de regulă fără formalități vamale. Pentru țări din afara UE, precum Regatul Unit, Elveția, Norvegia sau Republica Moldova, pot exista declarații vamale, taxe și restricții pentru alimente, alcool sau tutun. Regulile se schimbă, așa că verifică informațiile actuale pe site-urile oficiale ale autorităților vamale și discută-le cu transportatorul înainte de plecare.
            </p>
            <p>
              Rute frecvent căutate:{' '}
              <Link href="/transport/romania-germania" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">România - Germania</Link>,{' '}
              <Link href="/transport/romania-italia" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">România - Italia</Link>,{' '}
              <Link href="/transport/romania-spania" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">România - Spania</Link>,{' '}
              <Link href="/transport/romania-uk" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">România - Regatul Unit</Link> sau{' '}
              <Link href="/transport" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">toate rutele</Link>.
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Protecția datelor</h2>
            <p>
              Datele personale sunt prelucrate conform{' '}
              <Link href="/confidentialitate" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">Politicii de confidențialitate</Link>. Pentru cereri legate de datele tale (acces, rectificare, ștergere), folosește{' '}
              <Link href="/contact" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">pagina de contact</Link>.
            </p>
          </div>
        </section>      </main>
    </>
  );
}
