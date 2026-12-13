'use client';

import { useState } from 'react';
import { showSuccess, showError } from '@/lib/toast';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import FAQSection from '@/components/seo/FAQSection';

const reclamatiiFaq = [
  { q: 'Cât durează până primesc un răspuns?', a: 'Nu avem un termen fix de soluționare. Include numărul comenzii și o descriere clară, ca echipa să poată înțelege solicitarea.' },
  { q: 'Ce situații pot semnala?', a: 'Poți semnala o problemă legată de cont sau de folosirea platformei. Pentru pierderea, deteriorarea ori întârzierea unui transport, contactează mai întâi transportatorul și verifică înțelegerea și asigurarea aplicabile.' },
  { q: 'Ce informații să includ?', a: 'Adaugă numărul comenzii, data incidentului, o descriere concretă și detaliile relevante din conversația cu transportatorul.' },
  { q: 'Curierul Perfect stabilește despăgubirea?', a: 'Nu. Curierul Perfect nu este parte la contractul de transport și nu stabilește despăgubiri. Răspunderea depinde de înțelegerea cu transportatorul, de asigurarea aplicabilă și de regulile legale relevante.' },
];

export default function ReclamatiiPage() {
  const [formData, setFormData] = useState({
    nume: '',
    email: '',
    orderNumber: '',
    tipReclamatie: '',
    descriere: '',
  });
  const [loading, setLoading] = useState(false);
  const [startedAt] = useState(() => Date.now());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nume: formData.nume,
          email: formData.email,
          telefon: '',
          subiect: 'reclamatie',
          mesaj: [
            `Număr comandă: ${formData.orderNumber || 'Nespecificat'}`,
            `Categorie: ${formData.tipReclamatie}`,
            '',
            formData.descriere,
          ].join('\n'),
          website: '',
          elapsedMs: Date.now() - startedAt,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Eroare la trimiterea reclamației.');
      }

      showSuccess('Mesajul despre reclamație a fost trimis.');
      setFormData({ nume: '', email: '', orderNumber: '', tipReclamatie: '', descriere: '' });
    } catch (error) {
      showError(error instanceof Error ? error.message : 'Eroare la trimiterea reclamației. Încearcă din nou.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-900">
      <Breadcrumbs items={[{ name: 'Reclamații' }]} />
      {/* Hero Section */}
      <section className="py-16 sm:py-20 px-4 bg-linear-to-b from-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-10 left-10 w-72 h-72 bg-red-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-72 h-72 bg-orange-500/5 rounded-full blur-3xl"></div>
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Sesizări despre platformă și transport
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Reclamații și <span className="text-gradient">Soluționare</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
            Descrie problema și include numărul comenzii, dacă este cazul. Pentru condițiile unui transport, discută direct cu transportatorul.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {/* Process Steps */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <div className="card p-5 text-center group hover:border-orange-500/30 transition">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <span className="font-bold text-orange-400 text-lg">1</span>
              </div>
              <h3 className="font-semibold text-white mb-1">Descrii situația</h3>
              <p className="text-xs text-gray-500">Completezi formularul</p>
            </div>
            <div className="card p-5 text-center group hover:border-blue-500/30 transition">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <span className="font-bold text-blue-400 text-lg">2</span>
              </div>
              <h3 className="font-semibold text-white mb-1">Trimiți solicitarea</h3>
              <p className="text-xs text-gray-500">După completare</p>
            </div>
            <div className="card p-5 text-center group hover:border-purple-500/30 transition">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-purple-500/20 to-violet-500/20 border border-purple-500/30 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <span className="font-bold text-purple-400 text-lg">3</span>
              </div>
              <h3 className="font-semibold text-white mb-1">Analizăm solicitarea</h3>
              <p className="text-xs text-gray-500">În funcție de caz</p>
            </div>
            <div className="card p-5 text-center group hover:border-emerald-500/30 transition">
              <div className="w-12 h-12 rounded-xl bg-linear-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                <span className="font-bold text-emerald-400 text-lg">4</span>
              </div>
              <h3 className="font-semibold text-white mb-1">Revenim cu pașii următori</h3>
              <p className="text-xs text-gray-500">După analiză</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Form - takes 3 columns */}
            <div className="lg:col-span-3">
              <div className="card p-6 sm:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">Formular reclamație</h2>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 mb-2 text-sm font-medium">Nume complet *</label>
                      <input
                        type="text"
                        required
                        placeholder="Ion Popescu"
                        className="form-input w-full"
                        value={formData.nume}
                        onChange={(e) => setFormData({...formData, nume: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2 text-sm font-medium">Email *</label>
                      <input
                        type="email"
                        required
                        placeholder="email@exemplu.ro"
                        className="form-input w-full"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-300 mb-2 text-sm font-medium">Număr comandă</label>
                      <input
                        type="text"
                        placeholder="Ex: #CP141135"
                        className="form-input w-full"
                        value={formData.orderNumber}
                        onChange={(e) => setFormData({...formData, orderNumber: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-gray-300 mb-2 text-sm font-medium">Tipul reclamației *</label>
                      <select
                        required
                        className="form-input w-full"
                        value={formData.tipReclamatie}
                        onChange={(e) => setFormData({...formData, tipReclamatie: e.target.value})}
                      >
                        <option value="">Selectează tipul</option>
                        <option value="intarziere">Întârziere livrare</option>
                        <option value="deteriorare">Colet deteriorat</option>
                        <option value="pierdere">Colet pierdut</option>
                        <option value="comportament">Comportament neprofesionist</option>
                        <option value="conditii">Neclarități privind condițiile stabilite</option>
                        <option value="anulare">Anulare comandă</option>
                        <option value="altele">Altele</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-gray-300 mb-2 text-sm font-medium">Descrierea problemei *</label>
                    <textarea
                      required
                      rows={5}
                      maxLength={4500}
                      placeholder="Descrie ce s-a întâmplat, când a avut loc și ce ai discutat deja cu transportatorul..."
                      className="form-input w-full resize-none"
                      value={formData.descriere}
                      onChange={(e) => setFormData({...formData, descriere: e.target.value})}
                    />
                  </div>

                  <p className="text-sm text-gray-400">
                    Nu include date sensibile în formular. Dacă este nevoie să trimiți documente, scrie la{' '}
                    <a href="mailto:contact@curierulperfect.com" className="text-orange-400 hover:underline">
                      contact@curierulperfect.com
                    </a>{' '}
                    și menționează numărul comenzii.
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-primary w-full py-3.5 text-base font-semibold disabled:opacity-50"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Se trimite...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                        Trimite reclamația
                      </span>
                    )}
                  </button>
                </form>
              </div>
            </div>

            {/* Sidebar - takes 2 columns */}
            <div className="lg:col-span-2 space-y-4">
              {/* What to include */}
              <div className="card p-5 bg-blue-500/5 border-blue-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-white">Ce să incluzi?</h3>
                </div>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    Numărul comenzii (#CP...)
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    Data și ora incidentului
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    Data incidentului și o descriere clară
                  </li>
                  <li className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    Mesajele relevante din chat
                  </li>
                </ul>
              </div>

              {/* Policy */}
              <div className="card p-5 bg-emerald-500/5 border-emerald-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-white">Politica noastră</h3>
                </div>
                <p className="text-sm text-gray-400 mb-3">
                  Curierul Perfect facilitează comunicarea, dar nu este parte la înțelegerea de transport.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                    <span className="text-gray-300"><strong className="text-amber-400">Deteriorare:</strong> Discută cu transportatorul și asigurătorul</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-400"></span>
                    <span className="text-gray-300"><strong className="text-red-400">Comportament:</strong> Poate fi semnalat echipei</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400"></span>
                    <span className="text-gray-300"><strong className="text-blue-400">Întârziere:</strong> Clarifică direct cu transportatorul</span>
                  </div>
                </div>
              </div>

              {/* Contact */}
              <div className="card p-5 bg-linear-to-br from-orange-500/5 to-purple-500/5 border-orange-500/20">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-white">Contact</h3>
                </div>
                <p className="text-sm text-gray-400 mb-3">Pentru întrebări despre cont sau platformă, scrie-ne:</p>
                <div className="space-y-2">
                  <a href="mailto:contact@curierulperfect.com" className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center shrink-0">
                      <svg className="w-4 h-4 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="text-sm text-white font-medium">contact@curierulperfect.com</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FAQSection title="Întrebări despre reclamații" items={reclamatiiFaq} />
    </main>
  );
}
