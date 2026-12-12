'use client';

import { useEffect, useState } from 'react';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { showError, showSuccess } from '@/lib/toast';

export default function CourierNotificationSettings({ uid }: { uid: string }) {
  const [enabled, setEnabled] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let active = true;
    getDoc(doc(db, 'users', uid))
      .then(snap => {
        if (active) setEnabled(snap.data()?.notificariComenziNoi !== false);
      })
      .catch(error => console.error('Error loading notification settings:', error))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [uid]);

  const toggle = async () => {
    const next = !enabled;
    setSaving(true);
    try {
      await updateDoc(doc(db, 'users', uid), { notificariComenziNoi: next });
      setEnabled(next);
      showSuccess(next ? 'Notificările au fost activate.' : 'Notificările au fost dezactivate.');
    } catch (error) {
      showError(error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-slate-800/50 rounded-2xl border border-white/10 p-6 sm:p-8 shadow-xl">
      <h2 id="notif-heading" className="text-xl font-bold text-white mb-2">Notificări email</h2>
      <div className="flex items-start justify-between gap-4">
        <p id="notif-desc" className="text-sm text-gray-300">
          Primește un email când un client publică o cerere nouă pentru serviciile pe care le oferi.
          Emailul conține doar serviciul și ruta; detaliile le vezi în panoul de comenzi.
        </p>
        <button
          type="button"
          role="switch"
          aria-checked={enabled}
          aria-labelledby="notif-heading"
          aria-describedby="notif-desc"
          disabled={loading || saving}
          onClick={toggle}
          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 ${enabled ? 'bg-emerald-500' : 'bg-slate-600'}`}
        >
          <span className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
      </div>
    </div>
  );
}
