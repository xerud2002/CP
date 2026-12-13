import Breadcrumbs from '@/components/seo/Breadcrumbs';

export default function TermeniPage() {
  return (
    <main className="min-h-screen bg-slate-900">
      <Breadcrumbs items={[{ name: 'Termeni și condiții' }]} />
      <section className="py-20 px-4 bg-linear-to-b from-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Termeni și <span className="text-gradient">Condiții</span>
          </h1>
          <p className="text-gray-300">Actualizat: 14 ianuarie 2026</p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto prose prose-invert prose-orange">
          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">1. Ce este Curierul Perfect?</h2>
            <p className="text-gray-300 leading-relaxed mb-4">
              Curierul Perfect este o platformă prin care clienții pot publica cereri de transport, iar transportatorii interesați pot discuta detaliile direct cu aceștia. Serviciile și disponibilitatea diferă în funcție de rută și de transportator.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Prin folosirea platformei, accepți regulile de utilizare prezentate pe această pagină. Citește-le înainte de a crea un cont sau de a publica o cerere.
            </p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">2. Cum funcționează treaba?</h2>
            <p className="text-gray-300 mb-4">Platforma facilitează publicarea cererilor și comunicarea dintre clienți și transportatori. Detaliile și condițiile transportului se stabilesc direct între aceștia.</p>
            <ul className="space-y-3 text-gray-300">
              <li><strong className="text-white">Clienții</strong> publică cereri cu serviciul, ruta și detaliile relevante pentru transport.</li>
              <li><strong className="text-white">Transportatorii</strong> pot consulta cererile eligibile și îi pot contacta pe clienți prin chat.</li>
              <li><strong className="text-white">Platforma</strong> oferă instrumente de comunicare și verificarea documentelor solicitate pentru conturile de transportator.</li>
            </ul>
            <p className="text-gray-300 mt-4">
              <strong className="text-orange-400">Important:</strong> Curierul Perfect nu efectuează transportul și nu procesează plățile. Insigna „Verificat” indică aprobarea documentelor solicitate pentru cont; nu este un rating și nu garantează un anumit transport.
            </p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">3. Cont și înregistrare</h2>
            <p className="text-gray-300 mb-4">
              Pentru anumite funcții ai nevoie de un cont. Păstrează datele de autentificare în siguranță și anunță-ne dacă observi acces neautorizat la cont.
            </p>
            <p className="text-gray-300">Trebuie să ai cel puțin 18 ani și să furnizezi informații corecte. Furnizarea unor date false poate duce la suspendarea sau închiderea contului.</p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">4. Responsabilitățile clientului</h2>
            <p className="text-gray-300 mb-4">Când publici o cerere de transport, oferă informații exacte și clarifică direct cu transportatorul:</p>
            <ul className="space-y-2 text-gray-300">
              <li>• Descrie bunurile sau serviciul, inclusiv dimensiunile, greutatea și cerințele speciale.</li>
              <li>• Confirmă data, intervalul de ridicare, adresele și orice condiții de acces.</li>
              <li>• Declară dinainte bunurile fragile sau valoroase și întreabă ce asigurare, dacă există, se aplică.</li>
              <li>• Stabilește în scris condițiile transportului și modalitatea de plată direct cu transportatorul.</li>
              <li>• Nu publica cereri pentru bunuri interzise sau periculoase și respectă regulile aplicabile rutei.</li>
            </ul>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">5. Responsabilitățile transportatorilor</h2>
            <p className="text-gray-300 mb-4">Transportatorii care folosesc platforma trebuie:</p>
            <ul className="space-y-2 text-gray-300">
              <li>• Să încarce documentele solicitate pentru serviciile oferite și să le mențină valabile.</li>
              <li>• Să comunice respectuos și să nu intimideze sau hărțuiască alți utilizatori.</li>
              <li>• Să respecte condițiile de transport stabilite direct cu clientul și să comunice schimbările relevante.</li>
              <li>• Să ofere informații corecte despre serviciul, vehiculul și asigurarea aplicabilă.</li>
            </ul>
            <p className="text-gray-300 mt-4">
              Platforma nu are în prezent recenzii sau rating public. Conturile pot fi analizate dacă sunt raportate încălcări ale regulilor platformei sau comportamente inadecvate.
            </p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">6. Plăți pentru transport</h2>
            <p className="text-gray-300 mb-4">
              <strong className="text-white">Important:</strong> Publicarea cererilor este gratuită pentru clienți. Curierul Perfect nu procesează plata transportului.
            </p>
            <p className="text-gray-300 mb-4">
              Stabilește direct cu transportatorul prețul, metoda de plată și documentele aferente. Curierul Perfect nu încasează plata pentru transport.
            </p>
            <p className="text-gray-300">
              Întreabă transportatorul ce documente de plată sau transport poate furniza pentru serviciul convenit și verifică cerințele aplicabile situației tale.
            </p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">7. Modificarea sau anularea unei cereri</h2>
            <p className="text-gray-300 mb-4">
              <strong className="text-white">Cât timp cererea este „Nouă”:</strong> O poți modifica sau șterge din platformă.
            </p>
            <p className="text-gray-300 mb-4">
              <strong className="text-white">După primul mesaj al unui transportator:</strong> Cererea trece în starea „În lucru” și nu mai poate fi modificată sau ștearsă din platformă. Pentru anulare ori schimbări, discută direct cu transportatorul și verifică înțelegerea dintre voi.
            </p>
            <p className="text-gray-300">
              <strong className="text-white">Schimbări de rută sau dată:</strong> Informează transportatorul cât mai curând și confirmă împreună orice modificare a condițiilor.
            </p>
          </div>

          <div className="card p-8 mb-6 bg-orange-500/10 border-orange-500/30">
            <h2 className="text-2xl font-bold text-white mb-4">8. Probleme în timpul transportului</h2>
            <p className="text-gray-300 mb-4">
              <strong className="text-orange-400">Citește cu atenție informațiile despre responsabilități și asigurare.</strong>
            </p>
            <p className="text-gray-300 mb-4">
              Curierul Perfect facilitează publicarea cererilor și comunicarea; transportul este efectuat de transportatorul ales. Situațiile legate de o cursă trebuie discutate cu acesta, iar răspunderea depinde de înțelegerea dintre părți și de regulile aplicabile.
            </p>
            <ul className="space-y-2 text-gray-300 mb-4">
              <li>• Pentru pierdere sau deteriorare, contactează transportatorul și verifică termenii conveniți și acoperirea de asigurare aplicabilă.</li>
              <li>• Pentru întârzieri sau schimbări de program, discută direct cu transportatorul.</li>
              <li>• Dacă suspectezi o faptă ilegală, contactează autoritățile competente.</li>
            </ul>
            <p className="text-gray-300 mb-4">
              <strong className="text-white">Ce poate face platforma:</strong> Poți semnala echipei o problemă legată de cont sau de folosirea platformei. Curierul Perfect nu mediază litigiile de transport și nu garantează recuperarea bunurilor sau a sumelor.
            </p>
            <p className="text-gray-300">
              <strong className="text-white">Plăți și despăgubiri:</strong> Curierul Perfect nu încasează plata transportului și nu oferă despăgubiri pentru bunuri transportate de terți.
            </p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">9. Asigurare și bunuri transportate</h2>
            <p className="text-gray-300 mb-4">
              Nu presupune că asigurarea vehiculului acoperă bunurile transportate. Întreabă transportatorul ce tip de poliță se aplică, ce bunuri și valori acoperă și care sunt limitele și excluderile.
            </p>
            <p className="text-gray-300">
              Pentru bunuri valoroase, clarifică aceste condiții înainte de predare și verifică dacă ai nevoie de o asigurare separată.
            </p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">10. Conținutul platformei și datele personale</h2>
            <p className="text-gray-300 mb-4">
              Logo-ul Curierul Perfect, elementele vizuale și textele platformei nu pot fi reproduse sau folosite fără acordul scris.
            </p>
            <p className="text-gray-300">
              Informații despre datele personale folosite de proiect și furnizorii tehnici se găsesc în <a href="/confidentialitate" className="text-orange-400 hover:underline">Politica de Confidențialitate</a>.
            </p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">11. Când îți închidem contul</h2>
            <p className="text-gray-300 mb-4">Sperăm să nu fie cazul, dar îți putem închide/suspenda contul dacă:</p>
            <ul className="space-y-2 text-gray-300">
              <li>• Încalci în mod repetat regulile de aici</li>
              <li>• Dai date false sau încerci să înșeli alți utilizatori</li>
              <li>• Ai comportament abuziv - insulți, ameninți, hărțuiești alte persoane</li>
              <li>• Folosești platforma pentru activități ilegale</li>
            </ul>
            <p className="text-gray-300 mt-4">
              Accesul la cont poate fi suspendat sau închis în situațiile descrise mai sus, în conformitate cu regulile platformei.
            </p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">12. Putem schimba regulile?</h2>
            <p className="text-gray-300 mb-4">
              Putem actualiza acești termeni. Pentru modificări relevante, vom publica versiunea actualizată pe această pagină sau vom folosi notificările disponibile în platformă.
            </p>
            <p className="text-gray-300">
              Dacă nu dorești să folosești platforma în baza termenilor actualizați, poți înceta utilizarea și poți solicita închiderea contului.
            </p>
          </div>

          <div className="card p-8 mb-6">
            <h2 className="text-2xl font-bold text-white mb-4">13. Legea și jurisdicția</h2>
            <p className="text-gray-300 mb-4">
              Curierul Perfect este în prezent un proiect personal. Entitatea juridică, legea aplicabilă și instanțele competente nu sunt confirmate în această versiune; aceste informații trebuie verificate înainte ca pagina să fie folosită ca document juridic pentru un serviciu comercial.
            </p>
          </div>

          <div className="card p-8 bg-linear-to-br from-orange-500/10 to-amber-500/5 border-orange-500/30">
            <h2 className="text-2xl font-bold text-white mb-4">14. Ai întrebări sau probleme?</h2>
            <p className="text-gray-300 mb-4">
              Dacă ai întrebări despre folosirea platformei sau despre acești termeni, ne poți scrie:
            </p>
            <div className="space-y-2 text-gray-300">
              <p><strong className="text-white">Email:</strong> <a href="mailto:contact@curierulperfect.com" className="text-orange-400 hover:underline">contact@curierulperfect.com</a></p>
              <p><a href="https://wa.me/447880312621" className="text-orange-400 hover:underline">Scrie-ne pe WhatsApp</a></p>
            </div>
            <p className="text-gray-300 mt-4">
              Menționează pagina sau funcția la care te referi. Timpul de răspuns poate varia.
            </p>
          </div>

          <div className="card p-8 mt-8 bg-slate-800/50">
            <p className="text-gray-400 text-sm text-center">
              Versiunea din 14 ianuarie 2026. © Curierul Perfect - Toate drepturile rezervate.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
