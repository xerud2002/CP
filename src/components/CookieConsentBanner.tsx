'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const PREFERENCES_KEY = 'cookiePreferences';

function notifyPreferenceChange() {
  window.dispatchEvent(new Event('cookie-preferences-updated'));
}

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(PREFERENCES_KEY);
    if (!saved) setVisible(true);
  }, []);

  const save = (analytics: boolean, marketing: boolean) => {
    localStorage.setItem(PREFERENCES_KEY, JSON.stringify({
      essential: true,
      analytics,
      marketing,
    }));
    setVisible(false);
    notifyPreferenceChange();
  };

  if (!visible) return null;

  return (
    <aside
      role="region"
      aria-label="Preferințe cookies"
      className="fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-3xl rounded-xl border border-slate-600 bg-slate-900 p-5 text-white shadow-2xl"
    >
      <p className="font-semibold">Preferințe cookies</p>
      <p className="mt-2 text-sm text-slate-300">
        Folosim cookies esențiale pentru funcționarea site-ului. Analiticele sunt dezactivate până când alegi să le accepți.{' '}
        <Link href="/cookies" className="text-orange-300 underline">Detalii</Link>
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button className="btn-secondary" onClick={() => save(false, false)}>
          Doar esențiale
        </button>
        <button className="btn-primary" onClick={() => save(true, false)}>
          Acceptă toate
        </button>
      </div>
    </aside>
  );
}
