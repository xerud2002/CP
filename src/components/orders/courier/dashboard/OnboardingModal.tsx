'use client';

import { memo, useId, useRef, useState } from 'react';
import { useDialog } from '@/hooks/useDialog';

// ============================================
// ONBOARDING MODAL COMPONENT
// ============================================

const OnboardingModal = memo(function OnboardingModal({ onClose }: { onClose: () => void }) {
  const [currentStep, setCurrentStep] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useDialog(dialogRef, true, onClose);

  const steps = [
    {
      title: 'Ofertă Specială!',
      subtitle: '100% GRATUIT pe perioadă nedeterminată',
      content: 'Acces exclusiv pentru curieri verificați. Platformă complet gratuită pe perioadă nedeterminată!',
      items: ['Comenzi nelimitate', 'Zero comisioane permanent', 'Chat direct cu clienții - contactezi direct', 'Acces gratuit pe perioadă nedeterminată'],
      cta: 'Revendică Acces Gratuit',
    },
    {
      title: 'Cum funcționează?',
      subtitle: 'Pași simpli',
      content: 'Procesul este rapid și transparent.',
      items: ['Vezi comenzile disponibile', 'Contactezi clienții direct', 'Negociezi prețul liber', 'Construiești reputația'],
      cta: 'Continuă',
    },
    {
      title: 'Gata de Start!',
      subtitle: 'Următorii pași',
      content: 'Completează profilul și activează serviciile tale.',
      items: ['Adaugă descriere & experiență', 'Selectează serviciile oferite', 'Răspunde rapid la mesaje', 'Construiește reputația'],
      cta: 'Începe Acum!',
    },
  ];

  const step = steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === steps.length - 1;

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      
      {/* Modal */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-sm bg-slate-900 rounded-2xl border border-slate-700/50 shadow-2xl overflow-hidden"
      >
        
        {/* Progress bar */}
        <div className="h-1 bg-slate-800">
          <div 
            className="h-full bg-orange-500 transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>

        {/* Header */}
        <div className="px-6 pt-5 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {steps.map((_, idx) => (
              <div 
                key={idx}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentStep ? 'bg-orange-500 w-4' : idx < currentStep ? 'bg-orange-500/50' : 'bg-slate-700'
                }`}
              />
            ))}
          </div>
          <button onClick={onClose} aria-label="?nchide" className="p-1 text-slate-500 hover:text-white rounded transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="px-6 pb-6">
          {/* Step number */}
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              {currentStep + 1}
            </span>
            <span className="text-orange-400 text-sm font-medium">{step.subtitle}</span>
          </div>

          {/* Title & description */}
          <h2 id={titleId} className="text-xl font-bold text-white mb-2">{step.title}</h2>
          <p className="text-slate-400 text-sm mb-5">{step.content}</p>

          {/* Items list */}
          <div className="space-y-2 mb-6">
            {step.items.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-2.5 bg-slate-800/50 rounded-lg">
                <svg className="w-4 h-4 text-orange-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-slate-300 text-sm">{item}</span>
              </div>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex gap-3">
            {!isFirst && (
              <button
                onClick={() => setCurrentStep(prev => prev - 1)}
                className="p-3 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <button
              onClick={() => isLast ? onClose() : setCurrentStep(prev => prev + 1)}
              className="flex-1 py-3 px-4 bg-orange-500 hover:bg-orange-400 rounded-xl font-semibold text-white transition-all active:scale-[0.98]"
            >
              {step.cta}
            </button>
          </div>

          {/* Skip on first step */}
          {isFirst && (
            <button onClick={onClose} className="w-full text-center text-xs text-slate-500 hover:text-slate-400 mt-3 py-2">
              Sări introducerea
            </button>
          )}
        </div>
      </div>
    </div>
  );
});

export default OnboardingModal;
