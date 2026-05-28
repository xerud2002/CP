'use client';

import { useState } from 'react';

export interface FAQItem {
  q: string;
  a: string;
}

interface FAQSectionProps {
  items: FAQItem[];
  title?: string;
  subtitle?: string;
  className?: string;
}

export default function FAQSection({
  items,
  title = 'Întrebări frecvente',
  subtitle,
  className = '',
}: FAQSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <section className={`py-12 sm:py-16 px-4 ${className}`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3">
            {title}
          </h2>
          {subtitle && <p className="text-sm sm:text-base text-gray-400">{subtitle}</p>}
        </div>

        <div className="space-y-3 sm:space-y-4">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <details
                key={idx}
                open={isOpen}
                onToggle={(e) => {
                  if ((e.target as HTMLDetailsElement).open) setOpenIdx(idx);
                  else if (isOpen) setOpenIdx(null);
                }}
                className="card overflow-hidden group"
              >
                <summary className="flex items-center justify-between gap-4 p-4 sm:p-5 cursor-pointer list-none hover:bg-slate-800/40 transition-colors">
                  <h3 className="text-base sm:text-lg font-semibold text-white pr-2">{item.q}</h3>
                  <svg
                    className={`w-5 h-5 text-orange-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-4 sm:px-5 pb-4 sm:pb-5 text-sm sm:text-base text-gray-300 leading-relaxed">
                  {item.a}
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
