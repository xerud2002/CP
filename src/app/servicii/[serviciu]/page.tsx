import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';
import { ServiceIcon } from '@/components/icons/ServiceIcons';
import { routesData } from '@/data/transportRoutes';

const SITE_URL = 'https://curierulperfect.com';

type Params = {
  serviciu: string;
};

interface ServiceContent {
  /** H1 shown on page */
  title: string;
  /** <title> without brand (root layout appends " | Curierul Perfect") */
  metaTitle: string;
  metaDescription: string;
  longDescription: string;
  article: { heading: string; paragraphs: string[] }[];
  preparation: string[];
  askCourier: string[];
  routes: string[];
  faq: { q: string; a: string }[];
  color: string;
  borderColor: string;
}

const servicesData: Record<string, ServiceContent> = {
  colete: {
    title: 'Transport Colete România - Europa',
    metaTitle: 'Transport colete România - Europa',
    metaDescription:
      'Publică gratuit o cerere de transport colete între România și Europa și discută în chat cu transportatori interesați. Sfaturi de ambalare și etichetare.',
    longDescription:
      'Descrie coletul, punctul de plecare și destinația, iar transportatorii care fac ruta respectivă te pot contacta în chatul platformei. Tu alegi cu cine discuți.',
    article: [
      {
        heading: 'Cum funcționează transportul de colete prin platformă',
        paragraphs: [
          'Curierul Perfect nu este o firmă de curierat, ci un loc unde clienții își publică cererile, iar transportatorii independenți și firmele de transport le pot răspunde. Fiecare cerere include tipul coletului, dimensiunile și greutatea aproximative, adresele și perioada dorită.',
          'După ce publici cererea, transportatorii interesați îți scriu în chat. Detaliile concrete (ridicare, livrare, documente, condiții) le stabilești direct cu transportatorul ales.',
        ],
      },
      {
        heading: 'Ce poți trimite',
        paragraphs: [
          'Cel mai des se trimit haine, alimente ambalate, cadouri, cărți, obiecte personale sau mici electrocasnice. Fiecare transportator decide ce acceptă, iar pentru destinațiile din afara UE (de exemplu Regatul Unit, Norvegia sau Republica Moldova) se aplică reguli vamale suplimentare.',
          'Nu include produse interzise, substanțe periculoase sau bunuri pentru care nu poți prezenta documente. Dacă nu ești sigur, întreabă transportatorul înainte.',
        ],
      },
    ],
    preparation: [
      'Folosește cutii rezistente și umple golurile, ca obiectele să nu se miște.',
      'Lipește pe colet numele și telefonul expeditorului și ale destinatarului.',
      'Fotografiază coletul și conținutul înainte de predare.',
      'Pentru destinații din afara UE, pregătește o listă de conținut cu valori estimate.',
    ],
    askCourier: [
      'Ridică de la adresă sau trebuie să duci coletul într-un punct de întâlnire?',
      'Ce documente îți cere pentru ruta respectivă?',
      'Cum se confirmă predarea la destinatar?',
      'Are asigurare pentru marfă și în ce condiții se aplică?',
    ],
    routes: ['romania-germania', 'romania-italia', 'romania-spania', 'romania-uk', 'romania-franta', 'romania-belgia'],
    faq: [
      {
        q: 'Cât costă să public o cerere de transport colete?',
        a: 'Publicarea cererii este gratuită pentru clienți, iar platforma nu percepe comision. Condițiile transportului le stabilești direct cu transportatorul.',
      },
      {
        q: 'Cum știu dacă un transportator este de încredere?',
        a: 'Transportatorii pot încărca documente (act de identitate, asigurare RCA, certificat de înmatriculare) care sunt verificate de un administrator. Insigna „Verificat” arată că documentele au fost aprobate. Pune întrebări în chat înainte de a te decide.',
      },
      {
        q: 'Pot trimite colete în țări din afara UE?',
        a: 'Da, dacă există transportatori pe acea rută. Pentru țări din afara UE se aplică formalități vamale; verifică regulile actuale și discută-le cu transportatorul.',
      },
    ],
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
  },

  persoane: {
    title: 'Transport Persoane România - Europa',
    metaTitle: 'Transport persoane România - Europa',
    metaDescription:
      'Cereri gratuite de transport persoane între România și Europa. Discută în chat cu transportatori despre program, bagaje și acte de călătorie necesare.',
    longDescription:
      'Publică o cerere cu numărul de persoane, bagajele și data dorită. Transportatorii care fac curse pe ruta ta te pot contacta în chat.',
    article: [
      {
        heading: 'Cum găsești un loc într-un microbuz sau autoturism',
        paragraphs: [
          'Mulți transportatori fac curse între România și țările europene cu microbuze sau autoturisme. Prin platformă publici cererea o singură dată, iar cei interesați îți scriu direct.',
          'Stabilește în chat locul de îmbarcare, opririle, bagajele acceptate și ce se întâmplă dacă se schimbă programul.',
        ],
      },
      {
        heading: 'Acte de călătorie',
        paragraphs: [
          'În interiorul UE, cetățenii români călătoresc în general cu cartea de identitate valabilă sau cu pașaportul. Pentru Regatul Unit sau alte state din afara UE pot fi necesare pașaport și autorizații suplimentare. Minorii au nevoie de documente specifice. Verifică regulile actuale înainte de plecare.',
        ],
      },
    ],
    preparation: [
      'Verifică valabilitatea actelor de identitate pentru toți pasagerii.',
      'Pregătește un bagaj de mână cu acte, telefon, încărcător, apă și gustări.',
      'Comunică dinainte numărul și dimensiunea bagajelor.',
      'Pentru minori, informează-te despre documentele necesare la frontieră.',
    ],
    askCourier: [
      'De unde pleacă și unde oprește microbuzul?',
      'Câte bagaje sunt acceptate și de ce dimensiune?',
      'Ce asigurare are pentru pasageri?',
      'Cum vei fi anunțat dacă se schimbă programul?',
    ],
    routes: ['romania-germania', 'romania-italia', 'romania-uk', 'romania-austria', 'romania-moldova', 'romania-spania'],
    faq: [
      {
        q: 'Platforma vinde bilete?',
        a: 'Nu. Curierul Perfect te pune în legătură cu transportatori; rezervarea și condițiile călătoriei le stabilești direct cu ei.',
      },
      {
        q: 'Ce acte îmi trebuie pentru a călători în Regatul Unit?',
        a: 'În general pașaport valabil și, după caz, autorizație electronică de călătorie. Persoanele cu statut de rezident pot avea alte reguli. Verifică cerințele actuale pe site-urile oficiale.',
      },
      {
        q: 'Pot călători cu un animal de companie?',
        a: 'Doar dacă transportatorul acceptă și animalul are documentele necesare. Menționează acest lucru în cerere.',
      },
    ],
    color: 'from-rose-500/20 to-pink-500/20',
    borderColor: 'border-rose-500/30',
  },

  mobila: {
    title: 'Transport Mobilă și Mutări România - Europa',
    metaTitle: 'Mutări și transport mobilă în Europa',
    metaDescription:
      'Organizezi o mutare între România și Europa? Publică gratuit cererea cu lista de obiecte și discută în chat cu firme de mutări și transportatori.',
    longDescription:
      'Pentru o mutare, cu cât cererea este mai detaliată, cu atât discuția cu transportatorii este mai ușoară: lista de mobilier, numărul de cutii, etajele și accesul la locuință.',
    article: [
      {
        heading: 'Ce să incluzi în cererea de mutare',
        paragraphs: [
          'Enumeră piesele mari de mobilier, electrocasnicele și numărul aproximativ de cutii. Precizează etajul, dacă există lift și dacă vehiculul poate opri aproape de intrare, atât la plecare, cât și la destinație.',
          'Spune dacă ai nevoie de ajutor la demontare, încărcare sau ambalare. Unii transportatori oferă aceste servicii, alții doar transportul.',
        ],
      },
      {
        heading: 'Mutări în afara UE',
        paragraphs: [
          'Pentru mutări în sau din țări precum Regatul Unit, Norvegia sau Republica Moldova pot exista proceduri vamale pentru bunurile personale. Regulile diferă de la o țară la alta; verifică-le cu autoritățile și cu transportatorul.',
        ],
      },
    ],
    preparation: [
      'Fă o listă cu obiectele și numerotează cutiile.',
      'Demontează ce se poate și păstrează șuruburile în pungi etichetate.',
      'Protejează colțurile mobilierului cu folie sau pături.',
      'Fotografiază obiectele valoroase înainte de încărcare.',
    ],
    askCourier: [
      'Include transportul și încărcarea/descărcarea, sau doar transportul?',
      'Câte persoane vin la încărcare?',
      'Ce asigurare are pentru bunurile transportate?',
      'Este nevoie de permis de parcare la adresa de livrare?',
    ],
    routes: ['romania-uk', 'romania-germania', 'romania-spania', 'romania-italia', 'romania-olanda', 'romania-norvegia'],
    faq: [
      {
        q: 'Pot cere doar transportul unor piese de mobilier, nu o mutare completă?',
        a: 'Da. Descrie exact ce piese ai, iar transportatorii care au loc în vehicul te pot contacta.',
      },
      {
        q: 'Transportatorii ajută la încărcare?',
        a: 'Depinde de fiecare transportator. Precizează în cerere de ce ajutor ai nevoie și clarifică în chat ce este inclus.',
      },
      {
        q: 'Ce se întâmplă dacă un obiect se deteriorează?',
        a: 'Răspunderea este stabilită între tine și transportator. Întreabă dinainte ce asigurare are și fotografiază obiectele înainte de încărcare.',
      },
    ],
    color: 'from-emerald-500/20 to-teal-500/20',
    borderColor: 'border-emerald-500/30',
  },

  animale: {
    title: 'Transport Animale de Companie România - Europa',
    metaTitle: 'Transport animale de companie Europa',
    metaDescription:
      'Transport câini și pisici între România și Europa: ce documente sunt de obicei necesare și ce să întrebi transportatorul. Publică cererea gratuit.',
    longDescription:
      'Transportul animalelor de companie cere atenție la documente și la confortul pe drum. Publică cererea, iar transportatorii care acceptă animale te pot contacta.',
    article: [
      {
        heading: 'Documente de obicei necesare',
        paragraphs: [
          'Pentru călătoriile în UE, câinii, pisicile și dihorii au în general nevoie de microcip, pașaport european pentru animale de companie și vaccin antirabic valabil. Unele țări cer tratamente suplimentare (de exemplu antiparazitar pentru câini), iar statele din afara UE pot avea cerințe proprii.',
          'Regulile se schimbă și diferă în funcție de țară; consultă medicul veterinar și site-urile oficiale înainte de călătorie.',
        ],
      },
      {
        heading: 'Confortul animalului pe drum',
        paragraphs: [
          'Întreabă transportatorul cum este transportat animalul (cușcă, spațiu ventilat), cât de des se fac pauze și dacă poate primi apă. Un transport de câteva zile poate fi solicitant, așa că discută cu medicul veterinar despre pregătire.',
        ],
      },
    ],
    preparation: [
      'Verifică microcipul, pașaportul și vaccinurile împreună cu medicul veterinar.',
      'Folosește o cușcă de transport potrivită dimensiunii animalului.',
      'Pregătește hrană, apă, o pătură familiară și pungi de igienă.',
      'Notează pe cușcă numele animalului și telefonul tău.',
    ],
    askCourier: [
      'Ai mai transportat animale și în ce condiții?',
      'Vehiculul este ventilat și climatizat?',
      'Cât de des faci pauze?',
      'Ce documente vrei să vezi înainte de plecare?',
    ],
    routes: ['romania-germania', 'romania-italia', 'romania-uk', 'romania-franta', 'romania-olanda', 'romania-spania'],
    faq: [
      {
        q: 'Ce documente trebuie să aibă un câine pentru a călători în UE?',
        a: 'În general microcip, pașaport european și vaccin antirabic valabil. Unele țări au cerințe suplimentare. Verifică regulile actuale cu medicul veterinar.',
      },
      {
        q: 'Toți transportatorii acceptă animale?',
        a: 'Nu. Menționează în cerere tipul și talia animalului, iar transportatorii care acceptă animale te pot contacta.',
      },
      {
        q: 'Pot trimite un animal fără să călătoresc cu el?',
        a: 'Unii transportatori acceptă animale neînsoțite, dar regulile diferă. Discută în chat și verifică cerințele țării de destinație.',
      },
    ],
    color: 'from-pink-500/20 to-rose-500/20',
    borderColor: 'border-pink-500/30',
  },

  platforma: {
    title: 'Transport Auto pe Platformă România - Europa',
    metaTitle: 'Transport auto pe platformă în Europa',
    metaDescription:
      'Ai cumpărat o mașină din străinătate sau ai una nefuncțională? Publică gratuit o cerere de transport auto pe platformă și discută cu transportatorii.',
    longDescription:
      'Transportul pe platformă este folosit pentru mașini cumpărate din străinătate, vehicule fără înmatriculare valabilă sau mașini care nu pot fi conduse.',
    article: [
      {
        heading: 'Când alegi transportul pe platformă',
        paragraphs: [
          'Platforma este utilă când mașina nu are numere valabile, nu este funcțională sau când nu vrei să o conduci pe un drum lung. Descrie în cerere marca, modelul, dacă pornește și dacă poate fi urcată pe platformă singură.',
        ],
      },
      {
        heading: 'Acte și înmatriculare',
        paragraphs: [
          'Pentru o mașină cumpărată din străinătate ai nevoie, de regulă, de contractul de vânzare-cumpărare sau factură și de actele vehiculului. Înmatricularea în România are pași proprii; informează-te la autoritățile competente. Pentru vehicule din afara UE se aplică și proceduri vamale.',
        ],
      },
    ],
    preparation: [
      'Pregătește actele vehiculului și dovada proprietății.',
      'Fotografiază mașina din toate unghiurile înainte de încărcare.',
      'Golește mașina de obiecte personale, dacă transportatorul cere acest lucru.',
      'Spune dacă mașina pornește și se poate deplasa singură.',
    ],
    askCourier: [
      'Platforma este deschisă sau închisă?',
      'Ce asigurare are pentru vehiculul transportat?',
      'Câte mașini transportă în același timp?',
      'Ce acte trebuie să predai la încărcare?',
    ],
    routes: ['romania-germania', 'romania-belgia', 'romania-olanda', 'romania-franta', 'romania-italia', 'romania-uk'],
    faq: [
      {
        q: 'Pot transporta o mașină nefuncțională?',
        a: 'Da, dacă transportatorul are echipamentul necesar (troliu, platformă). Menționează în cerere că mașina nu pornește.',
      },
      {
        q: 'Cine se ocupă de numerele provizorii sau de export?',
        a: 'Depinde de situație și de țară. Clarifică acest aspect cu vânzătorul, cu transportatorul și cu autoritățile înainte de transport.',
      },
      {
        q: 'Pot pune bagaje în mașina transportată?',
        a: 'Doar dacă transportatorul acceptă. Mulți preferă ca vehiculul să fie gol, din motive de siguranță și asigurare.',
      },
    ],
    color: 'from-red-500/20 to-orange-500/20',
    borderColor: 'border-red-500/30',
  },

  tractari: {
    title: 'Tractări Auto și Transport Vehicule Avariate',
    metaTitle: 'Tractări auto România - Europa',
    metaDescription:
      'Ai nevoie de tractarea unei mașini avariate între România și Europa? Publică gratuit cererea și discută în chat cu transportatorii disponibili.',
    longDescription:
      'Pentru vehicule avariate sau rămase în străinătate, publică cererea cu locația exactă și starea mașinii. Transportatorii disponibili te pot contacta în chat.',
    article: [
      {
        heading: 'Ce informații să incluzi',
        paragraphs: [
          'Locația exactă a vehiculului (adresă, parcare, service), starea lui (pornește, roțile se învârt, este avariat), marca și modelul. Aceste detalii ajută transportatorul să știe ce echipament îi trebuie.',
          'Platforma nu oferă asistență rutieră de urgență. Pentru situații periculoase pe drum, sună la numărul de urgență 112 sau la asistența inclusă în asigurarea ta.',
        ],
      },
    ],
    preparation: [
      'Fotografiază vehiculul și avariile.',
      'Pregătește actele vehiculului și, dacă este cazul, documentele de la poliție sau asigurator.',
      'Anunță service-ul sau parcarea unde se află mașina despre ridicare.',
    ],
    askCourier: [
      'Ce echipament ai pentru vehicule care nu se pot deplasa?',
      'Ce asigurare ai pentru vehiculul transportat?',
      'Ce acte trebuie să predai la ridicare?',
    ],
    routes: ['romania-germania', 'romania-italia', 'romania-austria', 'romania-franta', 'romania-spania', 'romania-belgia'],
    faq: [
      {
        q: 'Platforma oferă asistență rutieră non-stop?',
        a: 'Nu. Curierul Perfect este o platformă de cereri de transport. Pentru urgențe pe drum, apelează 112 sau asistența din asigurarea ta.',
      },
      {
        q: 'Pot aduce în România o mașină avariată în străinătate?',
        a: 'Da, poți publica o cerere. Clarifică cu asiguratorul și cu transportatorul ce documente sunt necesare.',
      },
      {
        q: 'Care e diferența față de transportul pe platformă?',
        a: 'Pagina de transport auto pe platformă se adresează mai ales mașinilor cumpărate din străinătate; aici este vorba de vehicule avariate sau blocate.',
      },
    ],
    color: 'from-orange-500/20 to-amber-500/20',
    borderColor: 'border-orange-500/30',
  },

  electronice: {
    title: 'Transport Electronice și Electrocasnice Europa',
    metaTitle: 'Transport electronice și electrocasnice',
    metaDescription:
      'Trimite televizoare, laptopuri sau electrocasnice între România și Europa. Sfaturi de ambalare și întrebări pentru transportator. Cerere gratuită.',
    longDescription:
      'Electronicele și electrocasnicele sunt sensibile la șocuri și umiditate. Descrie obiectele și ambalajul, iar transportatorii interesați te pot contacta.',
    article: [
      {
        heading: 'Ambalarea face diferența',
        paragraphs: [
          'Cel mai sigur este ambalajul original al producătorului. Dacă nu îl mai ai, folosește spumă, folie cu bule și o cutie mai mare decât obiectul, ca să existe spațiu de protecție pe toate laturile.',
          'Televizoarele se transportă de obicei în poziție verticală. Mașinile de spălat au șuruburi de blocare a tamburului; montează-le înainte de transport.',
        ],
      },
      {
        heading: 'Baterii și valoare declarată',
        paragraphs: [
          'Pentru dispozitive cu baterii litiu pot exista restricții; întreabă transportatorul. Pentru destinații din afara UE, electronicele noi pot genera taxe vamale; păstrează factura.',
        ],
      },
    ],
    preparation: [
      'Fă o copie de siguranță a datelor de pe laptopuri și telefoane.',
      'Fotografiază obiectele și numerele de serie.',
      'Marchează cutiile cu „Fragil” și cu săgeți pentru poziția corectă.',
      'Păstrează facturile pentru obiectele noi.',
    ],
    askCourier: [
      'Ce asigurare ai pentru obiecte fragile?',
      'Cum fixezi coletele în vehicul?',
      'Accepți dispozitive cu baterii litiu?',
    ],
    routes: ['romania-germania', 'romania-uk', 'romania-italia', 'romania-spania', 'romania-austria', 'romania-suedia'],
    faq: [
      {
        q: 'Pot trimite un televizor fără ambalajul original?',
        a: 'Da, dar ambalează-l cu atenție (spumă, colțare, carton rigid) și transportă-l vertical. Discută cu transportatorul cum îl fixează.',
      },
      {
        q: 'Plătesc taxe pentru electronice trimise în afara UE?',
        a: 'Este posibil, în funcție de valoare și de regulile țării. Verifică regulile actuale și păstrează factura.',
      },
      {
        q: 'Ce fac dacă obiectul ajunge deteriorat?',
        a: 'Fotografiază imediat ambalajul și obiectul și contactează transportatorul. Răspunderea se stabilește între tine și transportator.',
      },
    ],
    color: 'from-purple-500/20 to-violet-500/20',
    borderColor: 'border-purple-500/30',
  },

  plicuri: {
    title: 'Transport Plicuri și Documente Europa',
    metaTitle: 'Transport plicuri și documente Europa',
    metaDescription:
      'Trimite acte și documente între România și Europa prin transportatori pe ruta ta. Sfaturi pentru documente originale. Publică cererea gratuit.',
    longDescription:
      'Pentru acte, contracte sau documente personale, publică o cerere scurtă. Transportatorii care merg pe ruta ta pot lua plicul împreună cu alte colete.',
    article: [
      {
        heading: 'Documente originale',
        paragraphs: [
          'Înainte de a trimite documente originale, fă copii sau scanări. Pentru acte greu de înlocuit (pașaport, certificate, diplome), gândește-te dacă o copie legalizată sau o variantă electronică nu este suficientă.',
          'Folosește un plic rezistent, eventual într-o folie de plastic, și scrie clar numele și telefonul destinatarului.',
        ],
      },
    ],
    preparation: [
      'Scanează sau fotografiază toate documentele.',
      'Pune actele într-o folie impermeabilă, apoi în plic.',
      'Scrie pe plic numele și telefonul destinatarului.',
    ],
    askCourier: [
      'Predai plicul personal destinatarului?',
      'Cum confirmi livrarea?',
      'Plicul călătorește separat de coletele mari?',
    ],
    routes: ['romania-uk', 'romania-germania', 'romania-italia', 'romania-spania', 'romania-moldova', 'romania-irlanda'],
    faq: [
      {
        q: 'Pot trimite un pașaport sau o carte de identitate?',
        a: 'Tehnic poți, dar sunt documente greu de înlocuit. Verifică dacă nu există alternative (de exemplu, ridicare de la consulat) și discută cu transportatorul despre predare.',
      },
      {
        q: 'Cum știu că plicul a ajuns?',
        a: 'Stabilește cu transportatorul cum confirmă predarea, de exemplu printr-un mesaj în chat sau o fotografie la livrare.',
      },
      {
        q: 'Este mai potrivit un serviciu poștal pentru documente?',
        a: 'Depinde de urgență și de documente. Prin platformă găsești transportatori care merg deja pe ruta ta; pentru documente oficiale, compară opțiunile disponibile.',
      },
    ],
    color: 'from-yellow-500/20 to-amber-500/20',
    borderColor: 'border-yellow-500/30',
  },

  paleti: {
    title: 'Transport Paleți și Marfă Paletizată Europa',
    metaTitle: 'Transport paleți România - Europa',
    metaDescription:
      'Transport paleți și marfă paletizată între România și Europa. Ce informații să incluzi, documente CMR și întrebări pentru transportator. Cerere gratuită.',
    longDescription:
      'Pentru paleți, transportatorii au nevoie de dimensiuni, greutate și tipul mărfii. Cu aceste detalii, cei care au loc în vehicul te pot contacta.',
    article: [
      {
        heading: 'Ce informații să incluzi',
        paragraphs: [
          'Numărul de paleți, dimensiunile (de exemplu europalet 120 x 80 cm), înălțimea, greutatea și dacă paleții pot fi suprapuși. Precizează dacă la încărcare și descărcare există rampă sau motostivuitor.',
        ],
      },
      {
        heading: 'Documente pentru marfă',
        paragraphs: [
          'Pentru transportul internațional de mărfuri se folosește de obicei scrisoarea de transport CMR, iar pentru marfa comercială e nevoie de factură. Pentru destinații din afara UE se adaugă declarații vamale. Discută cu transportatorul cine pregătește fiecare document.',
        ],
      },
    ],
    preparation: [
      'Fixează marfa pe palet cu folie stretch și chingi.',
      'Etichetează fiecare palet cu destinatarul și numărul de colete.',
      'Pregătește factura și lista de colisaj.',
      'Confirmă programul de lucru la locul de încărcare și descărcare.',
    ],
    askCourier: [
      'Faci transport complet sau grupaj?',
      'Vehiculul are lift hidraulic?',
      'Ce asigurare ai pentru marfă?',
      'Cine completează scrisoarea CMR?',
    ],
    routes: ['romania-germania', 'romania-olanda', 'romania-belgia', 'romania-franta', 'romania-italia', 'romania-austria'],
    faq: [
      {
        q: 'Pot trimite un singur palet?',
        a: 'Da. Mulți transportatori fac grupaj și pot lua un palet împreună cu alte mărfuri. Precizează dimensiunile și greutatea.',
      },
      {
        q: 'Ce este scrisoarea CMR?',
        a: 'Este documentul de transport folosit în transportul rutier internațional de mărfuri. Discută cu transportatorul cine o completează.',
      },
      {
        q: 'Ce se întâmplă dacă nu am motostivuitor la descărcare?',
        a: 'Spune acest lucru în cerere. Unii transportatori au vehicule cu lift hidraulic sau transpalet.',
      },
    ],
    color: 'from-slate-500/20 to-gray-500/20',
    borderColor: 'border-slate-500/30',
  },
};

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { serviciu } = await params;
  const data = servicesData[serviciu];

  if (!data) {
    return { title: 'Serviciu negăsit' };
  }

  const url = `${SITE_URL}/servicii/${serviciu}`;

  return {
    title: data.metaTitle,
    description: data.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: data.metaTitle,
      description: data.metaDescription,
      type: 'website',
      locale: 'ro_RO',
      url,
      siteName: 'Curierul Perfect',
    },
    twitter: {
      card: 'summary_large_image',
      title: data.metaTitle,
      description: data.metaDescription,
    },
  };
}

export function generateStaticParams() {
  return Object.keys(servicesData).map((serviciu) => ({ serviciu }));
}

const platformFacts = [
  'Gratuit pentru clienți, fără comision perceput de platformă',
  'Documentele transportatorilor sunt verificate de un administrator',
  'Comunicarea are loc în chatul platformei',
  'Tu alegi cu cine discuți și cu cine colaborezi',
];

export default async function ServiciuPage({ params }: { params: Promise<Params> }) {
  const { serviciu } = await params;
  const data = servicesData[serviciu];

  if (!data) {
    notFound();
  }

  const url = `${SITE_URL}/servicii/${serviciu}`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.title,
    description: data.metaDescription,
    url,
    provider: {
      '@type': 'Organization',
      name: 'Curierul Perfect',
      url: SITE_URL,
    },
    areaServed: { '@type': 'Place', name: 'Europa' },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Acasă', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Servicii', item: `${SITE_URL}/servicii` },
      { '@type': 'ListItem', position: 3, name: data.title, item: url },
    ],
  };

  const routes = data.routes.filter((slug) => routesData[slug]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <main className="min-h-screen bg-slate-900">
        {/* Hero */}
        <section className="relative py-12 sm:py-16 lg:py-24 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-slate-800/50 to-slate-900"></div>
          <div className={`absolute inset-0 bg-linear-to-br ${data.color} opacity-30`}></div>

          <div className="max-w-6xl mx-auto relative z-10">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm mb-6 sm:mb-8 flex-wrap">
              <Link href="/" className="text-gray-400 hover:text-white transition-colors">Acasă</Link>
              <span className="text-gray-600" aria-hidden="true">/</span>
              <Link href="/servicii" className="text-gray-400 hover:text-white transition-colors">Servicii</Link>
              <span className="text-gray-600" aria-hidden="true">/</span>
              <span className="text-white font-medium">{data.title.split(' România')[0]}</span>
            </nav>

            <div className="flex flex-col lg:flex-row items-start gap-6 sm:gap-8">
              <div className="flex-1 w-full">
                <div className="flex items-start gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl bg-slate-800/80 border-2 ${data.borderColor} flex items-center justify-center shadow-2xl shrink-0`}>
                    <ServiceIcon service={serviciu} className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8" />
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight text-white">
                    {data.title}
                  </h1>
                </div>
                <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-300 leading-relaxed mb-6 lg:mb-8 max-w-2xl">
                  {data.longDescription}
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    href={`/comanda?serviciu=${serviciu}`}
                    className="inline-flex items-center justify-center gap-2 px-6 lg:px-8 py-3.5 lg:py-4 bg-orange-500 hover:bg-orange-600 text-white text-sm sm:text-base font-semibold rounded-xl transition-all min-h-12"
                  >
                    Publică o cerere gratuită
                  </Link>
                  <Link
                    href="/cum-functioneaza"
                    className="inline-flex items-center justify-center gap-2 px-6 lg:px-8 py-3.5 lg:py-4 bg-slate-800/80 hover:bg-slate-700 text-white text-sm sm:text-base font-medium rounded-xl border border-white/10 transition-all min-h-12"
                  >
                    Cum funcționează
                  </Link>
                </div>
              </div>

              <aside className="lg:w-80 w-full">
                <div className="bg-slate-800/50 border border-white/10 rounded-2xl p-5 lg:p-6 shadow-2xl">
                  <h2 className="text-white text-base font-semibold mb-4">Pe scurt despre platformă</h2>
                  <ul className="space-y-3">
                    {platformFacts.map((fact) => (
                      <li key={fact} className="flex items-start gap-3 text-sm text-gray-300">
                        <svg className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {fact}
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* Article */}
        <section className="py-10 sm:py-14 lg:py-16 px-4 bg-linear-to-b from-slate-900 to-slate-800/50">
          <div className="max-w-4xl mx-auto space-y-10">
            {data.article.map((block) => (
              <div key={block.heading}>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-4">{block.heading}</h2>
                <div className="space-y-4 text-gray-300 leading-relaxed">
                  {block.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Checklists */}
        <section className="py-10 sm:py-14 px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-slate-800/40 rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-bold text-white mb-4">Cum te pregătești</h2>
              <ul className="space-y-3">
                {data.preparation.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-300">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-800/40 rounded-2xl p-6 border border-white/10">
              <h2 className="text-xl font-bold text-white mb-4">Ce să întrebi transportatorul în chat</h2>
              <ul className="space-y-3">
                {data.askCourier.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-300">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Popular routes */}
        <section className="py-10 sm:py-14 px-4 bg-slate-800/30">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white text-center mb-3">Rute populare</h2>
            <p className="text-gray-400 text-center mb-8 max-w-2xl mx-auto">
              Sfaturi specifice fiecărei țări (vamă, adrese, orașe) găsești pe paginile de rută.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {routes.map((slug) => {
                const route = routesData[slug];
                return (
                  <Link
                    key={slug}
                    href={`/transport/${slug}`}
                    className="flex items-center gap-3 bg-slate-800/50 border border-white/10 hover:border-orange-500/40 rounded-xl p-4 transition-all"
                  >
                    <Image src={`/img/flag/${route.flag}.svg`} alt="" width={28} height={21} className="rounded" />
                    <span className="text-white text-sm font-medium">Transport România - {route.country}</span>
                  </Link>
                );
              })}
            </div>
            <p className="mt-8 text-center text-sm text-gray-400">
              <Link href="/transport" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
                Toate rutele
              </Link>
              {' · '}
              <Link href="/ghid" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
                Ghiduri de transport
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-10 sm:py-14 px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white text-center mb-8">Întrebări frecvente</h2>
            <div className="space-y-3">
              {data.faq.map((item) => (
                <details key={item.q} className="group bg-slate-800/50 border border-white/10 rounded-xl overflow-hidden">
                  <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                    <h3 className="text-white font-medium pr-4">{item.q}</h3>
                    <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="text-gray-400">{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-gray-400">
              Ai alte întrebări? Vezi{' '}
              <Link href="/faq" className="text-orange-400 hover:text-orange-300 underline underline-offset-2">
                pagina de întrebări frecvente
              </Link>
              .
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="py-14 sm:py-20 px-4 bg-slate-800/30">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Publică cererea ta</h2>
            <p className="text-gray-400 mb-8">
              Este gratuit. Transportatorii interesați îți scriu în chat, iar tu decizi cu cine colaborezi.
            </p>
            <Link
              href={`/comanda?serviciu=${serviciu}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all"
            >
              Publică o cerere gratuită
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
