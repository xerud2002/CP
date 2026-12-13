'use client';

import Link from 'next/link';

const timelineSteps = [
  {
    id: 1,
    title: 'Completezi formularul',
    description: 'Alegi serviciul, introduci adresele și descrii ce vrei să transporți. Simplu, în doar 2 minute.',
    timeLabel: '2 minute',
    color: 'orange',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'Primești mesaje',
    description: 'Transportatorii disponibili pe ruta ta văd cererea și îți pot scrie în chat.',
    timeLabel: 'Variabil',
    color: 'emerald',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Compari și alegi',
    description: 'Citești mesajele, verifici profilul și insigna de verificare, pui întrebări și alegi transportatorul potrivit.',
    timeLabel: 'În ritmul tău',
    color: 'blue',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Confirmi detaliile',
    description: 'Comunici direct cu transportatorul ales prin chat, stabilești detaliile și confirmi comanda.',
    timeLabel: 'Instant',
    color: 'violet',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    id: 5,
    title: 'Transportul e realizat',
    description: 'Transportatorul ridică și livrează coletul. Detaliile ridicării și livrării le stabilești direct cu el, în chat.',
    timeLabel: 'Conform acordului',
    color: 'amber',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
  },
  {
    id: 6,
    title: 'Finalizezi comanda',
    description: 'După transport, marchezi comanda ca finalizată în contul tău, iar conversația rămâne disponibilă pentru referință.',
    timeLabel: 'Opțional',
    color: 'rose',
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
];

const colorClasses: Record<string, { 
  iconBg: string;
  iconText: string;
  badge: string;
  badgeText: string;
  dot: string;
  line: string;
}> = {
  orange: {
    iconBg: 'bg-linear-to-br from-orange-500 to-orange-600',
    iconText: 'text-white',
    badge: 'bg-orange-500/10 border-orange-500/25',
    badgeText: 'text-orange-200',
    dot: 'bg-orange-500',
    line: 'from-orange-500',
  },
  emerald: {
    iconBg: 'bg-linear-to-br from-emerald-500 to-emerald-600',
    iconText: 'text-white',
    badge: 'bg-emerald-500/10 border-emerald-500/25',
    badgeText: 'text-emerald-200',
    dot: 'bg-emerald-500',
    line: 'from-emerald-500',
  },
  blue: {
    iconBg: 'bg-linear-to-br from-blue-500 to-blue-600',
    iconText: 'text-white',
    badge: 'bg-blue-500/10 border-blue-500/25',
    badgeText: 'text-blue-200',
    dot: 'bg-blue-500',
    line: 'from-blue-500',
  },
  violet: {
    iconBg: 'bg-linear-to-br from-violet-500 to-violet-600',
    iconText: 'text-white',
    badge: 'bg-violet-500/10 border-violet-500/25',
    badgeText: 'text-violet-200',
    dot: 'bg-violet-500',
    line: 'from-violet-500',
  },
  amber: {
    iconBg: 'bg-linear-to-br from-amber-500 to-amber-600',
    iconText: 'text-white',
    badge: 'bg-amber-500/10 border-amber-500/25',
    badgeText: 'text-amber-200',
    dot: 'bg-amber-500',
    line: 'from-amber-500',
  },
  rose: {
    iconBg: 'bg-linear-to-br from-rose-500 to-rose-600',
    iconText: 'text-white',
    badge: 'bg-rose-500/10 border-rose-500/25',
    badgeText: 'text-rose-200',
    dot: 'bg-rose-500',
    line: 'from-rose-500',
  },
};

export default function ProcessTimeline() {
  return (
    <section className="below-fold relative overflow-hidden bg-slate-800/40 px-4 py-16 sm:py-20 md:py-24">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200 shadow-sm">
            <svg className="w-4 h-4 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            Procesul complet
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-white">De la comandă la </span>
            <span className="text-orange-300">livrare</span>
          </h2>
          <p className="mx-auto max-w-2xl text-base text-slate-300 sm:text-lg">
            Urmărește fiecare pas - transparent, simplu și eficient
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line - tablet and desktop - centered */}
          <div className="hidden sm:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2">
            <div className="h-full w-full bg-linear-to-b from-orange-300 via-blue-300 to-rose-300"></div>
          </div>

          {/* Mobile vertical line */}
          <div className="sm:hidden absolute left-6 top-0 bottom-0 w-0.5">
            <div className="h-full w-full bg-linear-to-b from-orange-300 via-blue-300 to-rose-300"></div>
          </div>

          {/* Steps */}
          <div className="space-y-4 sm:space-y-0">
            {timelineSteps.map((step, index) => {
              const colors = colorClasses[step.color];
              const isLeft = index % 2 === 0;
              
              return (
                <div key={step.id} className="relative">
                  {/* Tablet & Desktop Layout - Alternating sides */}
                  <div className={`hidden sm:grid grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-8`}>
                    {/* Left side content */}
                    <div className={`${isLeft ? 'text-right' : ''}`}>
                      {isLeft && (
                        <div className="ml-auto max-w-md rounded-xl border border-slate-700 bg-slate-800 p-4 shadow-sm sm:rounded-2xl md:p-6">
                          <div className={`inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full border ${colors.badge} mb-2 md:mb-3`}>
                            <svg className={`w-3 md:w-3.5 h-3 md:h-3.5 ${colors.badgeText}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className={`text-[10px] md:text-xs font-semibold ${colors.badgeText}`}>{step.timeLabel}</span>
                          </div>
                          <h3 className="mb-1.5 text-base font-semibold text-white md:mb-2 md:text-xl">{step.title}</h3>
                          <p className="text-xs leading-relaxed text-slate-300 md:text-sm">{step.description}</p>
                        </div>
                      )}
                    </div>
                    
                    {/* Center icon on the line */}
                    <div className="relative z-10 flex flex-col items-center">
                      {/* Outer glow ring */}
                      <div className={`absolute inset-0 w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-2xl ${colors.iconBg} opacity-20 blur-md`}></div>
                      {/* Icon container */}
                      <div className={`relative flex h-12 w-12 items-center justify-center rounded-xl border-2 border-slate-900 shadow-md md:h-16 md:w-16 md:rounded-2xl ${colors.iconBg} ${colors.iconText}`}>
                        <div className="w-6 h-6 md:w-7 md:h-7">
                          {step.icon}
                        </div>
                      </div>
                      {/* Step number badge */}
                      <div className={`absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-slate-900 text-[10px] font-bold text-white shadow-lg md:-top-2 md:-right-2 md:h-7 md:w-7 md:text-xs ${colors.dot}`}>
                        {step.id}
                      </div>
                    </div>
                    
                    {/* Right side content */}
                    <div className={`${!isLeft ? '' : ''}`}>
                      {!isLeft && (
                        <div className="mr-auto max-w-md rounded-xl border border-slate-700 bg-slate-800 p-4 shadow-sm sm:rounded-2xl md:p-6">
                          <div className={`inline-flex items-center gap-1.5 md:gap-2 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full border ${colors.badge} mb-2 md:mb-3`}>
                            <svg className={`w-3 md:w-3.5 h-3 md:h-3.5 ${colors.badgeText}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className={`text-[10px] md:text-xs font-semibold ${colors.badgeText}`}>{step.timeLabel}</span>
                          </div>
                          <h3 className="mb-1.5 text-base font-semibold text-white md:mb-2 md:text-xl">{step.title}</h3>
                          <p className="text-xs leading-relaxed text-slate-300 md:text-sm">{step.description}</p>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Mobile Layout */}
                  <div className="sm:hidden flex items-start gap-4">
                    {/* Icon */}
                    <div className="relative z-10 shrink-0">
                      {/* Outer glow */}
                      <div className={`absolute inset-0 w-11 h-11 rounded-xl ${colors.iconBg} opacity-20 blur-sm`}></div>
                      {/* Icon container */}
                      <div className={`relative flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900 shadow-md ${colors.iconBg} ${colors.iconText}`}>
                        <div className="w-5 h-5">
                          {step.icon}
                        </div>
                      </div>
                      {/* Step number badge */}
                      <div className={`absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-slate-900 text-[10px] font-bold text-white shadow ${colors.dot}`}>
                        {step.id}
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="flex-1 pt-0.5 pb-5">
                      <div className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border ${colors.badge} mb-1.5`}>
                        <svg className={`w-2.5 h-2.5 ${colors.badgeText}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className={`text-[10px] font-semibold ${colors.badgeText}`}>{step.timeLabel}</span>
                      </div>
                      <h3 className="mb-1 text-base font-semibold text-white">{step.title}</h3>
                      <p className="text-xs leading-relaxed text-slate-300">{step.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-14 sm:mt-16 text-center">
          <Link
            href="/comanda"
            className="inline-flex items-center justify-center gap-2.5 rounded-md bg-orange-700 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
          >
            <span>Publică o cerere gratuită</span>
            <svg className="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <p className="mt-4 flex items-center justify-center gap-4 text-sm text-slate-300">
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Gratuit
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Fără obligații
            </span>
            <span className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Comunicare în chat
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
