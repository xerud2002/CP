import type { Article } from '../types';

export const article: Article = {
  slug: 'transport-paleti-romania-germania-firme',
  title: 'Transport paleți România–Germania pentru firme mici',
  description:
    'Tipuri de paleți, ambalare și etichetare, documente pentru livrări în UE (factură, CMR, RO e-Transport) și ce discuți cu transportatorul.',
  publishDate: '2027-01-31',
  category: 'Sfaturi',
  readingMinutes: 7,
  intro:
    'Pentru o firmă mică din România care vinde în Germania, primele livrări pe paleți ridică multe întrebări: ce palet folosești, cum îl ambalezi, ce documente pleacă odată cu marfa și ce trebuie raportat în România. Germania este una dintre cele mai circulate destinații din România, iar transportatorii lucrează frecvent cu încărcături parțiale. Acest ghid îți oferă o orientare practică; pentru partea fiscală, discută întotdeauna cu contabilul tău.',
  sections: [
    {
      heading: 'Ce palet folosești',
      paragraphs: [
        'Cel mai răspândit în Europa este paletul EUR (marcat adesea EPAL), cu dimensiunile 1200 × 800 mm. Este standardul pe care îl înțeleg toți transportatorii și depozitele din Germania, iar camioanele și dubele sunt dimensionate în funcție de el. Există și paletul industrial de 1200 × 1000 mm și jumătățile de palet, folosite pentru volume mai mici.',
        'Spune-i transportatorului ce tip de palet ai și dacă paleții trebuie returnați sau schimbați la destinație. În comerțul cu Germania, schimbul de paleți este o practică frecventă, dar nu automată; dacă nu o stabilești dinainte, pot apărea neînțelegeri cu destinatarul.',
      ],
    },
    {
      heading: 'Ambalarea și etichetarea paletului',
      paragraphs: [
        'Un palet bine pregătit ajunge întreg chiar dacă este manipulat de mai multe ori. Așază marfa grea jos și pe cea ușoară sus, fără ca nimic să depășească marginile paletului. Înfășoară totul cu folie stretch, de jos în sus, prinzând și paletul în folie, iar pentru marfa grea sau instabilă folosește colțare de carton și benzi de fixare.',
      ],
      bullets: [
        'Nu depăși marginile paletului; marfa care iese în afară se lovește la încărcare.',
        'Pune o etichetă vizibilă pe cel puțin două laturi: expeditor, destinatar, număr de paleți (de exemplu 1/3, 2/3).',
        'Marchează clar dacă paletul nu se suprapune sau dacă marfa este fragilă.',
        'Notează greutatea și înălțimea fiecărui palet; transportatorul are nevoie de ele pentru încărcare.',
        'Fotografiază fiecare palet înainte de predare.',
      ],
    },
    {
      heading: 'Documentele comerciale pentru o livrare în UE',
      paragraphs: [
        'Pentru o vânzare între două firme din state membre diferite, documentul de bază este factura. În cazul livrărilor intracomunitare, regimul de TVA depinde de situația ambelor firme, iar factura trebuie să conțină mențiunile specifice. Verifică în sistemul VIES codul de TVA al clientului german și cere-i contabilului să-ți confirme cum se emite factura.',
        'Transportul rutier internațional de mărfuri se face de regulă cu o scrisoare de trăsură CMR, completată de expeditor și de transportator și semnată la încărcare și la livrare. CMR-ul semnat de destinatar este și o dovadă utilă că marfa a ajuns în celălalt stat, lucru important pentru documentarea livrării intracomunitare. Păstrează un exemplar.',
      ],
      bullets: [
        'Factura, cu datele complete ale ambelor firme și codurile de TVA.',
        'Scrisoarea de trăsură CMR, semnată la încărcare și la livrare.',
        'Lista de colete (packing list), mai ales dacă ai mai mulți paleți sau produse diferite.',
        'Documentele specifice produsului, dacă există (de exemplu pentru alimente sau produse reglementate).',
      ],
    },
    {
      heading: 'RO e-Transport: ce trebuie să verifici',
      paragraphs: [
        'România monitorizează prin sistemul RO e-Transport al ANAF transporturile rutiere de bunuri cu risc fiscal ridicat pe teritoriul național și transporturile rutiere internaționale de bunuri, inclusiv livrările intracomunitare, în anumite condiții. Pentru transporturile declarate se generează un cod UIT, care trebuie pus la dispoziția transportatorului și a șoferului înainte de plecare.',
        'Obligația de declarare depinde de mai mulți factori, printre care tipul operațiunii, vehiculul folosit și praguri de greutate sau valoare ale încărcăturii, care au fost modificate de mai multe ori. Nu te baza pe informații vechi: verifică ghidul actual RO e-Transport de pe site-ul ANAF și stabilește cu contabilul cine declară transportul și cum transmiți codul UIT transportatorului.',
      ],
    },
    {
      heading: 'Particularități la livrarea în Germania',
      paragraphs: [
        'Multe firme și depozite din Germania lucrează cu intervale fixe de recepție. Cere destinatarului programul de recepție, dacă are rampă de descărcare și dacă trebuie făcută o programare în prealabil. Dacă livrarea este la o adresă fără rampă, transportatorul are nevoie de un vehicul cu lift hidraulic sau de un transpalet.',
        'Dacă vinzi produse ambalate direct către consumatori finali din Germania, verifică și obligațiile privind ambalajele (de exemplu înregistrarea în registrul german de ambalaje). Acestea nu țin de transport, dar sunt des ignorate de firmele mici aflate la primele vânzări.',
      ],
    },
    {
      heading: 'Cum alegi transportatorul',
      paragraphs: [
        'Pe Curierul Perfect publici o cerere pentru paleți, cu localitatea de încărcare, adresa din Germania, numărul, dimensiunile și greutatea paleților și data de încărcare. Transportatorii parteneri, independenți, care își încarcă documentele în profil, îți pot trimite oferte prin chat. Tu compari condițiile și decizi.',
      ],
      bullets: [
        'Faceți transport dedicat sau grupaj cu alte încărcături?',
        'Aveți lift hidraulic sau transpalet, dacă destinația nu are rampă?',
        'Emiteți CMR și cum îmi trimiteți exemplarul semnat la livrare?',
        'Ce asigurare aveți pentru marfa transportată și ce acoperă?',
        'Cum procedăm dacă destinatarul refuză sau amână recepția?',
      ],
    },
  ],
  faqs: [
    {
      q: 'Ce dimensiuni are un palet EUR?',
      a: 'Paletul EUR (EPAL) are 1200 × 800 mm. Este standardul cel mai folosit în Europa și cel mai ușor de încărcat în camioane și dube.',
    },
    {
      q: 'Am nevoie de CMR pentru transportul în Germania?',
      a: 'În transportul rutier internațional de mărfuri contra cost se folosește de regulă scrisoarea de trăsură CMR. Stabilește cu transportatorul cine o completează și păstrează exemplarul semnat la livrare.',
    },
    {
      q: 'Trebuie să declar transportul în RO e-Transport?',
      a: 'Poate fi necesar, în funcție de tipul operațiunii, vehicul și pragurile de greutate sau valoare în vigoare. Verifică ghidul actual de pe site-ul ANAF și discută cu contabilul.',
    },
    {
      q: 'Se returnează paleții la destinație?',
      a: 'Nu automat. Schimbul de paleți este o practică frecventă, dar trebuie stabilit dinainte cu clientul și cu transportatorul.',
    },
  ],
  relatedRoutes: ['romania-germania', 'romania-austria'],
  relatedServices: ['paleti'],
};
