'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';

export default function DesprePage() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Breadcrumbs items={[{ name: 'Despre noi' }]} />
      {/* Hero Section */}
      <section className="relative py-12 sm:py-16 lg:py-20 px-4 bg-linear-to-b from-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            <span className="bg-linear-to-r from-white via-orange-100 to-white bg-clip-text text-transparent">Despre</span> <span className="bg-linear-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent animate-gradient-x bg-size-[200%_auto] filter-[drop-shadow(0_0_30px_rgba(251,146,60,0.5))]">Curierul Perfect</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Conectăm clienții cu transportatori de încredere pentru servicii complete de transport în România și Europa.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="card p-5 sm:p-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">Povestea noastră</h2>
            <div className="space-y-3 sm:space-y-4 text-sm sm:text-base text-gray-300 leading-relaxed">
              <p>
                Curierul Perfect s-a născut din experiența personală a românilor care s-au confruntat cu dificultăți în găsirea de servicii de transport fiabile între România și țările din Europa de Vest.
              </p>
              <p>
                Am observat că mulți transportatori independenți ofereau servicii excelente, dar nu aveau o platformă centralizată unde să își prezinte serviciile. În același timp, clienții petreceau ore întregi căutând pe grupuri de Facebook sau prin recomandări opțiuni de transport.
              </p>
              <p>
                Astfel a apărut ideea Curierul Perfect - o platformă modernă, sigură și ușor de folosit care pune în contact direct clienții cu transportatorii verificați, eliminând intermediarii și oferind transparență totală în proces.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-10 sm:py-16 px-4 bg-slate-800/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-8">
            {/* Mission */}
            <div className="card p-5 sm:p-8">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-orange-500/20 flex items-center justify-center mb-4 sm:mb-6">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Misiunea noastră</h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Să facilităm transportul între România și Europa prin conectarea directă între clienți și curieri verificați, oferind un proces simplu, transparent și sigur pentru toate părțile implicate.
              </p>
            </div>

            {/* Vision */}
            <div className="card p-5 sm:p-8">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-green-500/20 flex items-center justify-center mb-4 sm:mb-6">
                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">Viziunea noastră</h3>
              <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                Să devenim platforma de referință pentru transport în România și Europa, oferind servicii de calitate superioară pe toate rutele naționale și internaționale.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-8 sm:mb-12">Valorile noastre</h2>
          <div className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {[
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                ),
                title: 'Încredere',
                desc: 'Verificăm fiecare curier pentru siguranța ta'
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                ),
                title: 'Transparență',
                desc: 'Comunicare directă, fără intermediari'
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                ),
                title: 'Rapiditate',
                desc: 'Răspunsuri și oferte în câteva ore'
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                ),
                title: 'Comunitate',
                desc: 'Rețea de transportatori în toată România și Europa'
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                ),
                title: 'Flexibilitate',
                desc: 'Servicii personalizate pentru fiecare nevoie'
              },
              {
                icon: (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                ),
                title: 'Suport',
                desc: 'Echipă dedicată pentru ajutor permanent'
              }
            ].map((value, idx) => (
              <div key={idx} className="card p-4 sm:p-6 hover:border-orange-500/30 transition-colors">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-orange-500/20 flex items-center justify-center mb-3 sm:mb-4">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {value.icon}
                  </svg>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-white mb-1.5 sm:mb-2">{value.title}</h3>
                <p className="text-gray-400 text-xs sm:text-sm">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">Gata să începi?</h2>
          <p className="text-sm sm:text-base text-gray-300 mb-6 sm:mb-8 max-w-md mx-auto">
            Încearcă Curierul Perfect pentru transportul tău în România și Europa.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <Link href="/comanda" className="relative group/btn inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 min-h-12 text-sm sm:text-base rounded-xl font-semibold overflow-hidden transition-all hover:scale-105 active:scale-95">
              {/* Gradient background */}
              <div className="absolute inset-0 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 transition-transform group-hover/btn:scale-110"></div>
              {/* Shine effect */}
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000"></div>
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 rounded-xl blur-lg opacity-50 group-hover/btn:opacity-75 transition-opacity"></div>
              {/* Content */}
              <span className="relative z-10 text-white">Plasează o comandă</span>
            </Link>
            <Link href="/register?role=curier" className="relative group/btn inline-flex items-center justify-center px-6 sm:px-8 py-3 sm:py-4 min-h-12 text-sm sm:text-base rounded-xl font-semibold overflow-hidden transition-all hover:scale-105 active:scale-95">
              {/* Gradient emerald background */}
              <div className="absolute inset-0 bg-linear-to-r from-emerald-500 via-teal-500 to-green-500 transition-transform group-hover/btn:scale-110"></div>
              {/* Shine effect */}
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000"></div>
              {/* Glow effect */}
              <div className="absolute -inset-1 bg-linear-to-r from-emerald-500 via-teal-500 to-green-500 rounded-xl blur-lg opacity-50 group-hover/btn:opacity-75 transition-opacity"></div>
              {/* Content */}
              <span className="relative z-10 text-white">Devino Partener</span>
            </Link>
          </div>
        </div>
      </section>

      <FAQSection
        title="Întrebări frecvente despre Curierul Perfect"
        items={[
          { q: 'Cine este în spatele Curierul Perfect?', a: 'Curierul Perfect este o platformă marketplace dezvoltată de o echipă de antreprenori români cu experiență în transport și tehnologie. Ne-am născut din nevoia reală a comunității de români din diaspora.' },
          { q: 'Sunteți o firmă de curierat?', a: 'Nu. Curierul Perfect este o platformă care conectează clienții cu transportatori independenți verificați. Nu deținem vehicule și nu efectuăm transport direct - oferim infrastructura digitală și sistemul de verificare.' },
          { q: 'În ce țări activați?', a: 'Acoperim 20 de țări din Europa: România, Anglia, Scoția, Țara Galilor, Irlanda de Nord, Germania, Franța, Italia, Spania, Belgia, Olanda, Austria, Portugalia, Grecia, Irlanda, Moldova, Danemarca, Suedia, Norvegia și Finlanda.' },
          { q: 'Cum verificați curierii?', a: 'Verificare în 4 etape: identitate (CI/pașaport), vehicul (RCA, ITP), licențe ARR și asigurare CMR. Documentele sunt validate manual de echipa noastră înainte de activarea contului.' },
          { q: 'De ce platforma este gratuită pentru clienți?', a: 'Modelul nostru se bazează pe construirea unei comunități mari de utilizatori. Clienții folosesc platforma gratuit, iar transportatorii plătesc un abonament opțional pentru funcionalități avansate.' },
        ]}
      />

      {/* SEO content */}
      <section className="py-12 sm:py-16 px-4 bg-slate-800/30">
        <div className="max-w-4xl mx-auto space-y-6 text-gray-300 leading-relaxed text-sm sm:text-base">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Cine suntem și de ce am creat Curierul Perfect</h2>
          <p>
            Curierul Perfect este o platformă românească modernă, dedicată conectării directe între clienți care au nevoie de servicii de transport și transportatori profesioniști verificați care operează în România și Europa. Am pornit la drum cu o misiune clară: să eliminăm haosul și nesiguranța din procesul de găsire a unui transportator de încredere, fie că vorbim despre trimiterea unui colet familiei din diaspora, mutarea într-o nouă locuință, transportul unui autoturism între țări sau călătoria personală cu un microbuz confortabil. Înainte de Curierul Perfect, milioane de români căutau ore întregi pe grupuri de Facebook, sunau zeci de transportatori și se mulțumeau adesea cu prețuri opace și servicii nesigure. Noi am construit alternativa profesionistă pe care comunitatea o aștepta.
          </p>
          <p>
            Echipa noastră este formată din antreprenori români cu experiență combinată de peste 20 de ani în transport, logistică și tehnologie. Cunoaștem din interior provocările pe care le întâmpină atât clienții (lipsa de transparență a prețurilor, dificultatea de a verifica reputația unui transportator, comunicarea ineficientă), cât și transportatorii independenți (dificultatea de a găsi clienți constant, costurile mari de marketing, lipsa unei platforme dedicate). Curierul Perfect rezolvă ambele probleme prin tehnologie, transparență și o comunitate activă de utilizatori care își partajează experiențele prin recenzii verificate.
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Ce ne diferențiază pe piața de transport</h2>
          <p>
            Spre deosebire de companiile tradiționale de curierat sau de grupurile informale de Facebook, Curierul Perfect oferă o experiență completă, sigură și transparentă. Verificăm fiecare transportator în 4 etape riguroase: documente de identitate (CI sau pașaport), documente vehicul (RCA, ITP, certificat de înmatriculare), licențe transport (ARR pentru transport național, copie conformă pentru internațional) și asigurări specifice (CMR pentru marfă internațională, RCA Europe pentru toate țările tranzitate). Toate documentele sunt validate manual de echipa noastră înainte ca un transportator să poată activa contul și primi cereri. Acest proces poate dura câteva zile, dar garantează că fiecare ofertă pe care o primești vine de la un profesionist real, nu de la un intermediar oportunist.
          </p>
          <p>
            Sistemul nostru de recenzii este verificat și nu poate fi manipulat: doar clienții care au finalizat un transport pot lăsa o recenzie, iar fiecare recenzie este vizibilă public împreună cu istoricul transportatorului. Comunicarea între client și transportator se face direct prin platformă, fără intermediari care iau comisioane sau alterează informațiile. Prețurile sunt 100% transparente: vezi exact cât oferă fiecare transportator, fără taxe ascunse, fără surprize la final. Mai mult, platforma este complet gratuită pentru clienți - nu plătești nimic pentru a posta o cerere sau a primi oferte. Transportatorii plătesc un abonament opțional pentru funcționalități avansate, dar tu beneficiezi de toate avantajele fără costuri.
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Acoperire geografică și servicii complete</h2>
          <p>
            Curierul Perfect operează pe 20 de țări din Europa, acoperind toate principalele rute pentru diaspora românească: Germania (peste 850.000 români), Italia (peste 1 milion), Spania (peste 670.000), Marea Britanie (peste 400.000), Franța, Belgia, Olanda, Austria, Portugalia, Grecia, Irlanda, Moldova, plus țările nordice (Danemarca, Suedia, Norvegia, Finlanda) și Marea Britanie cu toate componentele sale (Anglia, Scoția, Țara Galilor, Irlanda de Nord). Pentru fiecare rută, dispunem de zeci sau sute de transportatori activi care fac curse regulate, ceea ce garantează disponibilitate excelentă și prețuri competitive prin concurență sănătoasă.
          </p>
          <p>
            Tipurile de servicii disponibile sunt diversificate pentru a acoperi toate nevoile: transport colete (de la plicuri și documente importante până la cutii mari și pachete grele), transport mobilă (mutări complete cu echipe specializate), transport persoane (microbuze moderne pentru călătorii confortabile), transport autoturisme (pe platformă specializată cu asigurare full), transport electronice (cu protecție specială anti-zguduire), transport animale de companie (cu respectarea tuturor reglementărilor sanitar-veterinare europene), tractări auto pentru situații de urgență, plus transport paleți pentru afaceri și transport marfă comercială. Indiferent de ce ai nevoie să transporți, este foarte probabil să găsești pe Curierul Perfect un specialist potrivit pentru cererea ta.
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Comunitatea noastră și planurile de viitor</h2>
          <p>
            În spatele platformei se află o comunitate vie de zeci de mii de utilizatori - clienți români din țară și diaspora, plus transportatori profesioniști care operează zilnic pe rutele europene. Această comunitate crește în fiecare zi prin recomandări organice de la utilizatori mulțumiți și prin investiția noastră constantă în calitatea serviciilor. Echipa de suport Curierul Perfect este disponibilă zilnic prin telefon, email și chat pentru a răspunde la orice întrebare, a rezolva eventuale neînțelegeri sau a oferi consiliere pentru transporturi complexe. Pentru viitor planificăm extinderea pe noi rute (Polonia, Cehia, Slovacia, Ungaria), adăugarea de servicii noi (storage temporar, vămuire asistată, asigurări dedicate prin platformă), plus dezvoltarea aplicației mobile native pentru o experiență încă mai fluentă. Ne propunem să devenim platforma de referință pentru transport în spațiul european, păstrând în același timp valorile care ne-au definit de la început: încredere, transparență, comunicare directă și sprijin pentru comunitatea românească.
          </p>
        </div>
      </section>
    </main>
  );
}
