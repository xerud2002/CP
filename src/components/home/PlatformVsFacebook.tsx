'use client';

import Link from 'next/link';

const cpKeyFeatures = [
  {
    id: 1,
    title: 'Documente verificate',
    description: 'Transportatorii încarcă actul de identitate, asigurarea RCA și actele vehiculului, iar un administrator le verifică',
    fbAlt: 'În grupuri: Verificare manuală',
    fbDescription: 'Trebuie să verifici singur fiecare transportator - un proces care necesită timp și experiență',
    icon: (
      <svg className="w-6 h-6 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Cereri structurate',
    description: 'Formularul cere ruta, serviciul și detaliile importante, așa că transportatorii înțeleg din prima ce ai nevoie',
    fbAlt: 'În grupuri: Postări libere',
    fbDescription: 'Detaliile lipsesc des din postări și se pierd în comentarii, așa că se repetă aceleași întrebări',
    icon: (
      <svg className="w-6 h-6 text-emerald-300" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Chat privat pe fiecare comandă',
    description: 'Discuți cu fiecare transportator într-o conversație separată, legată de cererea ta',
    fbAlt: 'În grupuri: Conversații împrăștiate',
    fbDescription: 'Mesajele vin pe mai multe canale și e greu să ții evidența cine ce a propus',
    icon: (
      <svg className="w-6 h-6 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 01.865-.501 48.172 48.172 0 003.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Control total al ofertelor',
    description: 'Tu alegi câte oferte primești și cu cine comunici - totul organizat',
    fbAlt: 'În grupuri: Gestionare manuală',
    fbDescription: 'Multe mesaje de sortat manual - necesită timp pentru a găsi ofertele potrivite',
    icon: (
      <svg className="w-6 h-6 text-emerald-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
      </svg>
    ),
  },
];


export default function PlatformVsFacebook() {
  return (
    <section className="below-fold relative overflow-hidden bg-slate-900 px-3 py-12 sm:px-4 sm:py-16 md:py-20">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-10 md:mb-14">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-200">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Avantajele platformei
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 sm:mb-4 px-2">
            <span className="text-white">De ce să alegi </span>
            <span className="text-orange-300">Curierul Perfect?</span>
          </h2>
          <p className="mx-auto max-w-2xl px-4 text-sm text-slate-300 sm:text-base">
            O platformă profesională dedicată vs. alternative improvizate
          </p>
        </div>

        {/* Compact Comparison Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-5 mb-10 sm:mb-12">
          {cpKeyFeatures.map((feature) => (
            <div 
              key={feature.id} 
              className="group relative rounded-xl border border-slate-700 bg-slate-800 p-4 shadow-sm transition-all duration-300 hover:border-emerald-400/60 hover:shadow-md sm:p-5 sm:hover:-translate-y-1"
            >
              {/* CP Advantage */}
              <div className="mb-3 flex items-start gap-3 border-b border-slate-700 pb-3 sm:mb-4 sm:gap-4 sm:pb-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 transition-transform group-hover:scale-110 sm:size-12">
                  {feature.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 sm:mb-1.5">
                    <svg className="w-4 h-4 shrink-0 text-emerald-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-base font-semibold text-white transition-colors group-hover:text-emerald-200 sm:text-lg">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Alternative comparison - warning tone */}
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-amber-500/25 bg-amber-500/10 sm:size-12">
                  <svg className="size-5 text-amber-300 sm:size-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 sm:mb-1.5">
                    <svg className="size-3.5 shrink-0 text-amber-300 sm:size-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                    </svg>
                    <h4 className="text-sm font-medium text-amber-200 sm:text-base">
                      {feature.fbAlt}
                    </h4>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
                    {feature.fbDescription}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="inline-block rounded-2xl border border-orange-500/25 bg-orange-500/10 p-6 shadow-sm sm:p-8">
            <h3 className="mb-3 text-2xl font-semibold text-white sm:text-3xl">
              Caută <span className="text-orange-200">siguranță</span> și <span className="text-orange-200">profesionalism</span> pentru transporturile tale!
            </h3>
            <p className="mx-auto mb-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Descoperă o experiență superioară: platformă dedicată cu 
              <span className="font-semibold text-emerald-200"> transportatori cu documente verificate de un administrator, cereri clare și comunicare directă</span> pentru fiecare comandă.
            </p>
            <Link href="/comanda" className="inline-flex items-center justify-center gap-2 rounded-md bg-orange-700 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400">
              <span>Publică o cerere gratuită</span>
              <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
