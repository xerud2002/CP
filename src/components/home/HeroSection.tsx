'use client';

import Link from 'next/link';
import { ServiceIcon } from '@/components/icons/ServiceIcons';
import { serviceTypes } from '@/lib/constants';

export default function HeroSection() {
  return (
    <section id="top" className="relative isolate overflow-hidden bg-slate-900 px-6 pb-16 pt-16 sm:pb-20 sm:pt-20 lg:px-8 lg:pb-24">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-96 bg-linear-to-b from-orange-500/10 via-orange-500/5 to-slate-900" />
      <div aria-hidden="true" className="absolute -top-32 left-1/2 -z-10 size-96 -translate-x-1/2 rounded-full bg-orange-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-slate-800 px-3 py-1.5 text-sm font-semibold text-orange-200 shadow-sm ring-1 ring-orange-500/30">
            <span className="size-2 rounded-full bg-orange-500" aria-hidden="true" />
            Transport național și european
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl">
            Transport direct cu parteneri,{' '}
            <span className="text-orange-300">fără pași complicați</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg/8 text-pretty text-slate-300">
            Descrie ce ai nevoie, primește mesaje de la transportatorii interesați și stabilește detaliile direct cu
            persoana aleasă. Publicarea cererii este gratuită pentru clienți.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/comanda"
              className="inline-flex w-full items-center justify-center rounded-md bg-orange-700 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 sm:w-auto"
            >
              Publică o cerere gratuit
            </Link>
            <Link
              href="/cum-functioneaza"
              className="inline-flex w-full items-center justify-center rounded-md px-4 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-white sm:w-auto"
            >
              Cum funcționează <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-slate-300">
            <li className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="text-emerald-300">✓</span>
              Documente verificate de administrator
            </li>
            <li className="inline-flex items-center gap-2">
              <span aria-hidden="true" className="text-emerald-300">✓</span>
              Comunicare directă în chat
            </li>
          </ul>
        </div>

        <section aria-labelledby="home-services" className="mx-auto mt-16 max-w-4xl">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="home-services" className="text-xl font-semibold tracking-tight text-white">
                Servicii pe platformă
              </h2>
              <p className="mt-1 text-sm text-slate-300">Alege categoria potrivită pentru cererea ta.</p>
            </div>
            <Link href="/servicii" className="text-sm font-semibold text-orange-300 hover:text-orange-200">
              Vezi toate serviciile <span aria-hidden="true">→</span>
            </Link>
          </div>
          <ul className="grid grid-cols-3 gap-2.5 sm:gap-4">
            {serviceTypes.map((service) => (
              <li key={service.id}>
                <Link
                  href={`/servicii/${service.id}`}
                  className={`group relative flex h-full flex-col items-center gap-2.5 overflow-hidden rounded-2xl border border-white/10 bg-linear-to-b from-slate-800 to-slate-800/60 px-2 py-4 text-center shadow-lg shadow-black/30 ring-1 ring-inset ring-white/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 sm:flex-row sm:gap-4 sm:p-4 sm:text-left ${service.hoverBorder}`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute -left-6 -top-6 size-24 rounded-full bg-linear-to-br opacity-0 blur-2xl transition duration-300 group-hover:opacity-30 ${service.iconGradient}`}
                  />
                  <span
                    className={`relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br text-white shadow-lg ring-1 ring-inset ring-white/25 transition duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:size-14 ${service.iconGradient} ${service.iconGlow}`}
                  >
                    {/* Glossy top highlight + bottom inner shade for a 3D look */}
                    <span aria-hidden="true" className="absolute inset-x-1 top-0.5 h-1/2 rounded-t-[10px] rounded-b-[40%] bg-linear-to-b from-white/50 to-white/0" />
                    <span aria-hidden="true" className="absolute inset-0 rounded-xl shadow-[inset_0_-4px_8px_rgba(0,0,0,0.3)]" />
                    <ServiceIcon
                      service={service.id}
                      className="relative size-6 drop-shadow-[0_2px_2px_rgba(0,0,0,0.45)] sm:size-7"
                    />
                  </span>
                  <span className="relative min-w-0 wrap-break-word text-xs font-semibold leading-tight text-slate-100 group-hover:text-white sm:text-[15px]">
                    {service.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
