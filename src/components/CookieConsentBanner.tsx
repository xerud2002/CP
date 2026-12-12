'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const PREFERENCES_KEY = 'cookiePreferences';

function notifyPreferenceChange() {
  window.dispatchEvent(new Event('cookie-preferences-updated'));
}

export default function CookieConsentBanner() {
  // Rendered on the server so it paints immediately; an inline script in the root layout hides it
  // before first paint when consent already exists, and this effect then removes it from the DOM.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (localStorage.getItem(PREFERENCES_KEY)) setVisible(false);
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
      className="cookie-banner fixed inset-x-4 bottom-4 z-[100] mx-auto max-w-3xl rounded-xl border border-slate-600 bg-slate-900 p-5 text-white shadow-2xl"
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
