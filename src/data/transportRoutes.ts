/**
 * Route landing page content for /transport/[ruta].
 * Copy rules: no prices, no statistics, no delivery-time promises, no reviews.
 * Customs/regulatory notes are general guidance and always recommend verification.
 */

export type ServiceSlug =
  | 'colete'
  | 'persoane'
  | 'mobila'
  | 'animale'
  | 'platforma'
  | 'tractari'
  | 'electronice'
  | 'plicuri'
  | 'paleti';

export const serviceLinkLabels: Record<ServiceSlug, string> = {
  colete: 'Transport colete',
  persoane: 'Transport persoane',
  mobila: 'Mutări și mobilă',
  animale: 'Transport animale de companie',
  platforma: 'Transport auto pe platformă',
  tractari: 'Tractări auto',
  electronice: 'Transport electronice',
  plicuri: 'Plicuri și documente',
  paleti: 'Transport paleți',
};

export type RouteRegime = 'ue' | 'non-ue';

export interface TransportRouteFaq {
  q: string;
  a: string;
}

export interface TransportRoute {
  country: string;
  /** Destination with preposition, e.g. "în Germania" */
  countryIn: string;
  flag: string;
  /** Page title without brand; root layout appends " | Curierul Perfect" */
  title: string;
  metaDescription: string;
  heroSubtitle: string;
  intro: string[];
  regime: RouteRegime;
  customsTitle: string;
  customs: string[];
  diasporaCities: string[];
  diasporaText: string;
  typicalItems: string[];
  tips: string[];
  services: ServiceSlug[];
  faq: TransportRouteFaq[];
  related: string[];
  outboundLink?: { anchor: string; href: string };
}

const VERIFY_NOTE =
  'Regulile se pot schimba; verifică informațiile actuale cu transportatorul și pe site-urile oficiale ale autorităților vamale înainte de expediere.';

export const routesData: Record<string, TransportRoute> = {
  'romania-germania': {
    country: 'Germania',
    countryIn: 'în Germania',
    flag: 'de',
    title: 'Transport România - Germania și retur',
    metaDescription:
      'Cereri de transport România - Germania: colete, mutări, persoane și auto. Sfaturi pentru München, Stuttgart, Berlin sau Frankfurt. Gratuit pentru clienți.',
    heroSubtitle: 'Publică gratuit cererea și discută în chat cu transportatori interesați de ruta România - Germania.',
    intro: [
      'Germania este una dintre destinațiile cele mai căutate de românii care lucrează sau studiază în străinătate, iar ruta este parcursă frecvent atât de transportatori de colete, cât și de microbuze de persoane și de firme de mutări. Pe Curierul Perfect descrii ce ai de transportat, iar transportatorii care operează pe această rută te pot contacta prin chat.',
      'Fiind ambele state membre UE, bunurile personale circulă fără declarații vamale între România și Germania. Diferența o fac detaliile practice: adresa completă, numele afișat pe cutia poștală sau pe sonerie și programul de livrare stabilit cu destinatarul.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: fără vamă pentru bunuri personale',
    customs: [
      'Între România și Germania nu există formalități vamale pentru bunurile de uz personal. Pentru mărfuri comerciale, transportatorul îți poate cere factură și scrisoare de transport (CMR).',
      'Camioanele grele au restricții de circulație în Germania duminica și în zilele de sărbătoare legală, ceea ce poate influența programul de livrare pentru mutări sau paleți. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['München', 'Nürnberg', 'Stuttgart', 'Frankfurt am Main', 'Berlin', 'Köln', 'Düsseldorf', 'Hamburg'],
    diasporaText:
      'Comunități românești importante se găsesc mai ales în sudul Germaniei (Bavaria și Baden-Württemberg), în zona Rin-Main și în marile orașe. Dacă destinația este o localitate mai mică, menționează cel mai apropiat oraș mare în cerere, ca transportatorii să își poată evalua traseul.',
    typicalItems: [
      'Pachete cu alimente de casă și produse românești',
      'Bagaje și haine pentru sezon',
      'Mobilier și electrocasnice la mutare',
      'Biciclete, scaune auto pentru copii, cărucioare',
      'Autoturisme cumpărate din Germania aduse pe platformă în România',
    ],
    tips: [
      'Scrie pe colet numele exact afișat pe cutia poștală sau pe sonerie la adresa din Germania.',
      'Pentru blocuri cu multe apartamente, adaugă etajul și un număr de telefon al destinatarului.',
      'La mutări, întreabă transportatorul dacă poate opri pe stradă la adresa de livrare sau dacă e nevoie de aprobare pentru parcare temporară.',
      'Pentru mașini aduse din Germania, clarifică dinainte cine se ocupă de numerele de export și de actele vehiculului.',
    ],
    services: ['colete', 'mobila', 'persoane', 'platforma', 'paleti'],
    faq: [
      {
        q: 'Am nevoie de declarație vamală pentru un colet trimis în Germania?',
        a: 'Pentru bunuri personale trimise între România și Germania, ambele state UE, în general nu. Pentru mărfuri comerciale, discută cu transportatorul ce documente sunt necesare.',
      },
      {
        q: 'Pot găsi transport pentru o mașină cumpărată din Germania?',
        a: 'Poți publica o cerere pentru transport auto pe platformă. Transportatorii interesați te contactează în chat, iar detaliile despre acte, încărcare și asigurare le stabilești direct cu ei.',
      },
      {
        q: 'Ce informații ajută la o livrare reușită în Germania?',
        a: 'Adresa completă cu cod poștal, numele de pe cutia poștală sau de pe sonerie, etajul și un telefon al destinatarului. Fără aceste date, livrarea poate fi mai dificilă.',
      },
      {
        q: 'Transportatorii merg și în orașe mici din Germania?',
        a: 'Depinde de traseul fiecărui transportator. Indică localitatea exactă și orașul mare cel mai apropiat, iar cei care pot ajunge acolo te vor contacta.',
      },
    ],
    related: ['romania-austria', 'romania-olanda', 'romania-belgia', 'romania-danemarca'],
  },

  'romania-italia': {
    country: 'Italia',
    countryIn: 'în Italia',
    flag: 'it',
    title: 'Transport România - Italia și retur',
    metaDescription:
      'Transport România - Italia pentru colete, persoane, mobilă și animale. Sfaturi pentru Roma, Torino, Milano, Padova, zone ZTL și insule. Cerere gratuită.',
    heroSubtitle: 'Găsește transportatori pentru Roma, Torino, Milano, Veneto și sudul Italiei.',
    intro: [
      'Italia găzduiește una dintre cele mai mari comunități românești din Europa, iar legătura dintre familiile de acasă și cele din Italia se vede în cererile frecvente de colete, transport persoane și mutări. Pe Curierul Perfect publici gratuit cererea și vorbești în chat cu transportatorii care merg pe această rută.',
      'Ruta este lungă și traversează de obicei Ungaria, Slovenia sau Austria, iar destinațiile variază de la marile orașe din nord până la sudul peninsulei și insule. Cu cât precizezi mai clar regiunea, cu atât transportatorii potriviți te găsesc mai ușor.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: circulație liberă pentru bunuri personale',
    customs: [
      'Bunurile personale nu necesită declarație vamală între România și Italia. Pentru alimente perisabile sau lichide, regulile țin în primul rând de ambalare și de acceptul transportatorului.',
      'Multe centre istorice italiene au zone cu acces restricționat (ZTL), unde vehiculele de livrare au nevoie de permis. Confirmă cu transportatorul unde poate opri. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Roma', 'Torino', 'Milano', 'Padova', 'Verona', 'Bologna', 'Florența', 'Napoli'],
    diasporaText:
      'Românii din Italia sunt răspândiți în Lazio, Piemont, Lombardia, Veneto și Emilia-Romagna, dar și în regiunile din sud. Pentru Sicilia și Sardinia, transportul include traversarea cu feribotul, așa că întreabă din timp dacă transportatorul acoperă insulele.',
    typicalItems: [
      'Colete cu alimente tradiționale ambalate în vid',
      'Bagaje pentru persoane care călătoresc cu microbuzul',
      'Mobilier și cutii la revenirea definitivă în România',
      'Animale de companie însoțite de pașaportul european',
      'Documente și acte pentru rude',
    ],
    tips: [
      'Ambalează lichidele (vin, ulei, dulcețuri) în pungi etanșe și cutii separate, marcate ca fragile.',
      'Pentru adrese din centrul istoric, verifică dacă strada este în zonă ZTL și propune un punct de întâlnire accesibil.',
      'Specifică regiunea și provincia, nu doar orașul; multe localități au nume asemănătoare.',
      'Pentru transport persoane, întreabă dinainte ce bagaje sunt acceptate și unde se fac opririle.',
    ],
    services: ['colete', 'persoane', 'mobila', 'animale', 'plicuri'],
    faq: [
      {
        q: 'Pot trimite alimente de casă în Italia?',
        a: 'Între state UE, alimentele pentru consum personal pot fi transportate, dar fiecare transportator decide ce acceptă. Ambalează-le etanș și descrie conținutul în cerere.',
      },
      {
        q: 'Există transportatori pentru Sicilia sau Sardinia?',
        a: 'Unii transportatori acoperă și insulele, cu traversare pe feribot. Menționează insula și localitatea în cerere pentru a primi răspunsuri doar de la cei care merg acolo.',
      },
      {
        q: 'Ce este o zonă ZTL și de ce contează?',
        a: 'ZTL este o zonă cu trafic limitat, frecventă în centrele istorice. Vehiculele fără permis pot fi amendate, așa că stabilește cu transportatorul un loc de predare accesibil.',
      },
    ],
    related: ['romania-spania', 'romania-austria', 'romania-franta', 'romania-grecia'],
  },

  'romania-spania': {
    country: 'Spania',
    countryIn: 'în Spania',
    flag: 'es',
    title: 'Transport România - Spania și retur',
    metaDescription:
      'Transport România - Spania: colete, mutări, persoane și auto spre Madrid, Castellón, Valencia sau Barcelona. Atenție la regimul special al Insulelor Canare.',
    heroSubtitle: 'Cereri pentru Madrid, Castellón, Valencia, Barcelona, Andaluzia și restul Spaniei.',
    intro: [
      'Spania are o comunitate românească numeroasă, mai ales în jurul Madridului și pe coasta mediteraneeană. Distanța mare face ca organizarea să conteze: o cerere clară, cu adrese complete și volum estimat, îi ajută pe transportatori să îți răspundă cu detalii realiste.',
      'Pe Curierul Perfect publici gratuit cererea, apoi discuți în chat cu transportatorii care fac drumul spre Spania, de obicei prin Ungaria, Austria sau Italia și Franța.',
    ],
    regime: 'ue',
    customsTitle: 'UE pe continent, regim special în Insulele Canare',
    customs: [
      'Între România și Spania continentală sau Insulele Baleare, bunurile personale circulă fără declarații vamale.',
      'Insulele Canare fac parte din Spania, dar se află în afara zonei de TVA a UE, așa că pentru bunurile trimise acolo pot fi necesare formalități vamale. Clarifică acest aspect cu transportatorul înainte de a stabili detaliile. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Madrid', 'Alcalá de Henares', 'Coslada', 'Castellón de la Plana', 'Valencia', 'Barcelona', 'Zaragoza', 'Almería'],
    diasporaText:
      'Comunitățile românești sunt concentrate în Comunitatea Madrid (inclusiv localitățile din jur, precum Alcalá de Henares sau Coslada), în provincia Castellón, în Valencia, Catalonia, Aragon și Andaluzia. Specifică provincia în cerere, nu doar orașul.',
    typicalItems: [
      'Colete pentru familie și pachete de sărbători',
      'Mutări complete sau parțiale',
      'Autoturisme transportate pe platformă',
      'Bagaje pentru persoane care se mută sezonier',
      'Electrocasnice și electronice ambalate',
    ],
    tips: [
      'Spaniolii folosesc adesea două nume de familie; scrie numele destinatarului exact cum apare pe ușă sau pe cutia poștală.',
      'Pentru apartamente, include în adresă numărul scării, etajul și ușa (de exemplu „3º B”).',
      'Pe drumuri lungi, ambalează mobilierul cu pături sau folie și numerotează cutiile.',
      'Dacă destinația este în Insulele Canare, întreabă din timp ce documente vamale sunt necesare.',
    ],
    services: ['colete', 'mobila', 'persoane', 'platforma', 'electronice'],
    faq: [
      {
        q: 'Este nevoie de vamă pentru colete trimise în Spania?',
        a: 'Pentru Spania continentală și Insulele Baleare, în general nu, pentru bunuri personale. Insulele Canare au un regim fiscal special, iar acolo pot exista formalități vamale.',
      },
      {
        q: 'Cum scriu corect o adresă din Spania?',
        a: 'Include strada, numărul, scara, etajul și ușa, codul poștal, localitatea și provincia. Adaugă un telefon al destinatarului.',
      },
      {
        q: 'Pot organiza o mutare completă România - Spania?',
        a: 'Da, poți publica o cerere de mutare cu lista de obiecte și volumul estimat. Transportatorii interesați te contactează în chat pentru detalii.',
      },
    ],
    related: ['romania-portugalia', 'romania-italia', 'romania-franta', 'romania-germania'],
  },

  'romania-uk': {
    country: 'Marea Britanie',
    countryIn: 'în Marea Britanie',
    flag: 'gb',
    title: 'Transport România - UK după Brexit',
    metaDescription:
      'Transport România - Regatul Unit: colete, mutări și persoane. Ce înseamnă Brexit pentru vamă, alimente, alcool și acte de călătorie. Cerere gratuită.',
    heroSubtitle: 'Prezentare generală pentru Anglia, Scoția, Țara Galilor și Irlanda de Nord.',
    intro: [
      'Regatul Unit nu mai face parte din Uniunea Europeană, iar asta schimbă felul în care se trimit coletele și se organizează mutările. Transportatorii care lucrează pe această rută trebuie să gestioneze declarații vamale și controale la intrarea în Marea Britanie.',
      'Pe Curierul Perfect poți găsi transportatori pentru colete, mutări rezidențiale complete cu manipulare profesională a mobilei sau transport persoane. Publici cererea gratuit și discuți direct în chat despre documente, program și condiții.',
    ],
    regime: 'non-ue',
    customsTitle: 'Țară terță după Brexit: declarații vamale și restricții',
    customs: [
      'Bunurile trimise din România în Marea Britanie sunt supuse formalităților vamale. Conținutul trebuie descris corect, iar valoarea declarată poate genera TVA sau taxe vamale. Cadourile între persoane fizice pot beneficia de anumite scutiri, în limitele stabilite de autoritățile britanice.',
      'Alcoolul și tutunul sunt produse accizabile, cu reguli stricte. Marea Britanie a introdus și restricții privind importul de carne și produse lactate din UE pentru uz personal. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Londra', 'Birmingham', 'Manchester', 'Leicester', 'Glasgow', 'Edinburgh', 'Cardiff', 'Belfast'],
    diasporaText:
      'Românii din Regatul Unit locuiesc în toate cele patru națiuni componente. Avem pagini dedicate pentru Anglia, Scoția, Țara Galilor și Irlanda de Nord, cu sfaturi specifice fiecărei zone.',
    typicalItems: [
      'Colete cu haine, cărți și obiecte personale',
      'Mutări rezidențiale complete',
      'Bagaje pentru persoane care călătoresc cu microbuzul',
      'Documente și acte',
      'Electronice ambalate corespunzător',
    ],
    tips: [
      'Fă o listă detaliată a conținutului fiecărui colet, cu valoare estimată; transportatorul are nevoie de ea pentru vamă.',
      'Nu include carne, lactate, alcool sau țigări fără să verifici regulile actuale și să întrebi transportatorul.',
      'Pentru călătorii, cetățenii români au nevoie în general de pașaport și, după caz, de autorizație electronică de călătorie (ETA); persoanele cu statut EUSS pot avea alte reguli.',
      'Codul poștal britanic (postcode) este esențial pentru livrare; verifică-l înainte de a-l trece în cerere.',
    ],
    services: ['colete', 'mobila', 'persoane', 'plicuri', 'electronice'],
    faq: [
      {
        q: 'Plătesc taxe pentru un colet trimis în UK?',
        a: 'Pot apărea TVA sau taxe vamale în funcție de conținut și valoare. Regulile pentru cadouri și bunuri personale sunt stabilite de autoritățile britanice; verifică-le pe gov.uk și discută cu transportatorul.',
      },
      {
        q: 'Pot trimite mâncare de casă în Marea Britanie?',
        a: 'Există restricții pentru carne și lactate provenite din UE. Alte alimente pot avea reguli specifice. Verifică regulile actuale înainte de a include alimente în colet.',
      },
      {
        q: 'Ce acte îmi trebuie pentru transport persoane spre UK?',
        a: 'În general, pașaport valabil și, dacă este cazul, autorizație ETA. Persoanele cu statut EUSS pot avea alte reguli. Verifică cerințele actuale înainte de călătorie.',
      },
      {
        q: 'Care e diferența dintre această pagină și cea pentru Anglia?',
        a: 'Pagina de față explică regulile generale pentru Regatul Unit. Paginile pentru Anglia, Scoția, Țara Galilor și Irlanda de Nord conțin sfaturi locale pentru fiecare zonă.',
      },
    ],
    related: ['romania-anglia', 'romania-scotia', 'romania-tara-galilor', 'romania-irlanda-de-nord'],
    outboundLink: {
      anchor: 'mutări rezidențiale complete cu manipulare profesională a mobilei',
      href: 'https://movingcost.co.uk/',
    },
  },

  'romania-anglia': {
    country: 'Anglia',
    countryIn: 'în Anglia',
    flag: 'gb',
    title: 'Transport România - Anglia (Londra)',
    metaDescription:
      'Transport România - Anglia: colete și mutări spre Londra, Birmingham, Manchester sau Leicester. Sfaturi pentru ULEZ, parcare și livrări în Londra.',
    heroSubtitle: 'Cereri pentru Londra, Midlands, nord-vestul Angliei și sud-est.',
    intro: [
      'Majoritatea românilor din Regatul Unit locuiesc în Anglia, în special în Londra și în orașele din Midlands. Pentru transportatori, livrările în Anglia înseamnă trafic intens, reguli de parcare stricte și, în Londra, zone cu taxe pentru vehicule.',
      'Publică gratuit cererea pe Curierul Perfect, precizează cartierul sau orașul și discută în chat cu transportatorii care fac livrări regulate în Anglia.',
    ],
    regime: 'non-ue',
    customsTitle: 'Reguli post-Brexit, aceleași ca în restul Marii Britanii',
    customs: [
      'Coletele și bagajele care intră în Anglia trec prin aceleași formalități vamale ca pentru restul Marii Britanii. Ghidul general despre vamă, alimente și produse accizabile este pe pagina Transport România - UK.',
      'În Londra, multe vehicule de livrare plătesc taxe de acces în zone precum ULEZ sau Congestion Charge, iar parcarea pentru descărcare este restricționată. Discută cu transportatorul despre locul și ora de predare. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Londra (Harrow, Ilford, Edgware, Colindale)', 'Birmingham', 'Manchester', 'Leicester', 'Luton', 'Peterborough', 'Reading', 'Coventry'],
    diasporaText:
      'În Londra, comunitățile românești sunt răspândite în mai multe cartiere din nord-vest și est. În afara capitalei, orașe precum Birmingham, Leicester, Luton sau Peterborough au comunități active. Menționează cartierul și postcode-ul complet.',
    typicalItems: [
      'Colete pentru familie, în ambele sensuri',
      'Mutări din apartamente sau case cu terasă',
      'Bagaje pentru studenți și lucrători',
      'Documente oficiale',
    ],
    tips: [
      'Pentru apartamente din Londra, verifică dacă există lift și unde poate opri vehiculul pentru descărcare.',
      'Indică postcode-ul complet; în Londra, același nume de stradă poate exista în mai multe cartiere.',
      'Dacă te muți, rezervă din timp, dacă este nevoie, un loc de parcare pentru descărcare la consiliul local (council).',
      'Pentru conținutul coletelor, aplică regulile post-Brexit: listă de conținut, fără alimente sau produse restricționate nedeclarate.',
    ],
    services: ['colete', 'mobila', 'persoane', 'plicuri'],
    faq: [
      {
        q: 'Transportatorii livrează în centrul Londrei?',
        a: 'Unii da, dar trebuie să țină cont de zonele cu taxe de acces și de restricțiile de parcare. Stabilește în chat adresa exactă și ora de livrare.',
      },
      {
        q: 'Ce se întâmplă cu vama pentru un colet spre Anglia?',
        a: 'Anglia face parte din Regatul Unit, deci se aplică formalitățile vamale post-Brexit. Detaliile generale sunt pe pagina Transport România - UK.',
      },
      {
        q: 'Pot organiza o mutare dintr-o casă din Anglia în România?',
        a: 'Da. Descrie volumul, numărul de camere și accesul la locuință, iar transportatorii interesați te vor contacta pentru a stabili detaliile.',
      },
    ],
    related: ['romania-uk', 'romania-scotia', 'romania-tara-galilor', 'romania-irlanda'],
  },

  'romania-franta': {
    country: 'Franța',
    countryIn: 'în Franța',
    flag: 'fr',
    title: 'Transport România - Franța și retur',
    metaDescription:
      'Transport România - Franța: colete, persoane și mutări spre Paris, Lyon, Marseille sau Strasbourg. Sfaturi despre vigneta Crit\u2019Air și adrese. Gratuit.',
    heroSubtitle: 'Găsește transportatori pentru Île-de-France, Lyon, Marseille, Strasbourg și sudul Franței.',
    intro: [
      'Franța este o destinație importantă pentru românii care lucrează în construcții, servicii sau sănătate, iar regiunea pariziană concentrează o mare parte din cereri. Pe Curierul Perfect poți descrie gratuit ce ai de trimis și vorbești în chat cu transportatorii care merg pe această rută.',
      'Traseul spre Franța trece de obicei prin Ungaria, Austria și Germania sau prin nordul Italiei. Pentru livrările în marile orașe, contează regulile locale privind accesul vehiculelor.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: fără vamă, dar cu zone cu emisii reduse',
    customs: [
      'Bunurile personale circulă fără declarații vamale între România și Franța.',
      'Multe orașe franceze au zone cu emisii reduse (ZFE), unde vehiculele au nevoie de vigneta Crit\u2019Air. Transportatorul trebuie să știe dacă adresa de livrare este într-o astfel de zonă. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Paris și Île-de-France', 'Lyon', 'Marseille', 'Nisa', 'Strasbourg', 'Toulouse', 'Bordeaux', 'Lille'],
    diasporaText:
      'Mulți români locuiesc în suburbiile Parisului, iar alte comunități se găsesc în regiunea Lyon, pe Coasta de Azur și în Alsacia. Pentru Île-de-France, precizează orașul exact din departament, nu doar „Paris”.',
    typicalItems: [
      'Colete cu produse românești și cadouri',
      'Bagaje pentru transport persoane',
      'Mutări parțiale sau complete',
      'Unelte și echipamente de lucru',
      'Documente',
    ],
    tips: [
      'Adresele franceze includ adesea cod de acces la intrare (digicode) și etaj; trece-le în cerere.',
      'Pentru suburbiile Parisului, scrie codul poștal complet și numele comunei.',
      'Întreabă transportatorul dacă vehiculul are vigneta Crit\u2019Air necesară pentru oraș.',
      'Pentru mobilier, verifică dimensiunile liftului sau ale scării înainte de mutare.',
    ],
    services: ['colete', 'persoane', 'mobila', 'paleti'],
    faq: [
      {
        q: 'Am nevoie de documente vamale pentru Franța?',
        a: 'Pentru bunuri personale între România și Franța, în general nu. Pentru marfă comercială, transportatorul îți poate cere factură și CMR.',
      },
      {
        q: 'Ce este vigneta Crit\u2019Air?',
        a: 'Este un autocolant care indică nivelul de emisii al vehiculului și este cerut în zonele cu emisii reduse din multe orașe franceze. Contează pentru vehiculul transportatorului.',
      },
      {
        q: 'Livrează transportatorii în suburbiile Parisului?',
        a: 'Depinde de traseul fiecăruia. Indică localitatea exactă și codul poștal, iar transportatorii care acoperă zona te pot contacta.',
      },
    ],
    related: ['romania-belgia', 'romania-spania', 'romania-italia', 'romania-germania'],
  },

  'romania-austria': {
    country: 'Austria',
    countryIn: 'în Austria',
    flag: 'at',
    title: 'Transport România - Austria și retur',
    metaDescription:
      'Transport România - Austria: colete, persoane și mutări spre Viena, Linz, Graz, Salzburg sau Innsbruck. Sfaturi practice pentru o rută scurtă și frecventă.',
    heroSubtitle: 'Cereri pentru Viena, Austria Superioară, Stiria, Salzburg și Tirol.',
    intro: [
      'Austria este printre cele mai apropiate destinații din vestul Europei, iar mulți români lucrează acolo în construcții, turism, îngrijire și industrie. Apropierea face ruta potrivită și pentru transporturi mai mici sau pentru navetă.',
      'Pe Curierul Perfect publici cererea gratuit și discuți în chat cu transportatorii care trec prin Ungaria spre Viena sau mai departe spre vestul Austriei.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: circulație liberă',
    customs: [
      'Între România și Austria nu sunt necesare declarații vamale pentru bunuri personale.',
      'Austria aplică taxe de drum (vignetă sau taxare pe kilometru pentru vehiculele grele) și restricții de circulație pentru camioane în weekend și de sărbători, ceea ce poate influența programul. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Viena', 'Linz', 'Graz', 'Salzburg', 'Innsbruck', 'Wels', 'Wiener Neustadt'],
    diasporaText:
      'Viena concentrează cea mai mare parte a comunității românești, iar alte orașe precum Linz, Graz sau Salzburg au, de asemenea, comunități active. Zonele turistice din Tirol și Salzburg atrag lucrători sezonieri.',
    typicalItems: [
      'Bagaje pentru sezonul turistic',
      'Colete cu produse de acasă',
      'Mobilier și cutii la mutare',
      'Echipamente de lucru',
    ],
    tips: [
      'Pentru zonele montane din Tirol sau Salzburg, menționează dacă accesul este dificil iarna.',
      'Scrie numele destinatarului exact ca pe ușă; în blocurile vieneze apartamentul este indicat prin număr de scară și ușă (Stiege/Tür).',
      'Pentru lucrătorii sezonieri, stabilește din timp data de plecare și bagajele acceptate.',
    ],
    services: ['colete', 'persoane', 'mobila', 'electronice'],
    faq: [
      {
        q: 'Este nevoie de vamă pentru Austria?',
        a: 'Nu pentru bunurile personale, deoarece ambele țări sunt în UE. Pentru marfă comercială, transportatorul îți poate cere factură.',
      },
      {
        q: 'Ajung transportatorii și în stațiunile montane?',
        a: 'Unii da. Precizează localitatea și condițiile de acces, mai ales iarna, iar transportatorii potriviți te vor contacta.',
      },
      {
        q: 'Cum scriu adresa unui apartament din Viena?',
        a: 'Pe lângă stradă și număr, include scara (Stiege) și ușa (Tür), plus codul poștal. Adaugă telefonul destinatarului.',
      },
    ],
    related: ['romania-germania', 'romania-italia', 'romania-belgia', 'romania-olanda'],
  },

  'romania-belgia': {
    country: 'Belgia',
    countryIn: 'în Belgia',
    flag: 'be',
    title: 'Transport România - Belgia și retur',
    metaDescription:
      'Transport România - Belgia: colete, mutări și persoane spre Bruxelles, Anvers, Gent sau Liège. Sfaturi despre adrese bilingve și zone cu emisii reduse.',
    heroSubtitle: 'Cereri pentru Bruxelles, Flandra și Valonia.',
    intro: [
      'Belgia are o comunitate românească activă, concentrată mai ales în regiunea Bruxelles și în orașele flamande. Ruta trece de obicei prin Germania și este folosită atât pentru colete, cât și pentru mutări și transport persoane.',
      'Publică gratuit cererea pe Curierul Perfect și discută în chat cu transportatorii care livrează în Belgia, inclusiv în localitățile din jurul capitalei.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: fără vamă pentru bunuri personale',
    customs: [
      'Bunurile personale circulă liber între România și Belgia, fără declarații vamale.',
      'Bruxelles, Anvers și Gent au zone cu emisii reduse (LEZ), cu reguli pentru vehiculele care intră. Confirmă cu transportatorul accesul la adresa de livrare. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Bruxelles (Anderlecht, Schaerbeek)', 'Anvers', 'Gent', 'Liège', 'Charleroi', 'Leuven', 'Mechelen'],
    diasporaText:
      'Comunitatea românească este prezentă mai ales în comunele din regiunea Bruxelles, dar și în Anvers, Gent și Valonia. Precizează comuna exactă, deoarece Bruxelles este format din mai multe comune distincte.',
    typicalItems: [
      'Colete pentru familie',
      'Mutări din apartamente',
      'Bagaje pentru transport persoane',
      'Unelte și echipamente de construcții',
    ],
    tips: [
      'În Bruxelles, numele străzilor apar în franceză și neerlandeză; folosește codul poștal pentru a evita confuziile.',
      'Pentru blocurile vechi fără lift, menționează etajul și lățimea scării.',
      'Verifică dacă adresa se află într-o zonă LEZ și discută accesul cu transportatorul.',
    ],
    services: ['colete', 'mobila', 'persoane', 'paleti'],
    faq: [
      {
        q: 'Am nevoie de declarație vamală pentru Belgia?',
        a: 'Nu pentru bunurile personale. Pentru marfă comercială, transportatorul îți poate cere factură și CMR.',
      },
      {
        q: 'De ce contează comuna din Bruxelles?',
        a: 'Regiunea Bruxelles are mai multe comune cu coduri poștale diferite. Comuna corectă ajută transportatorul să planifice livrarea.',
      },
      {
        q: 'Transportatorii merg și în Valonia?',
        a: 'Depinde de traseul fiecăruia. Indică orașul și codul poștal, iar transportatorii care acoperă zona te vor contacta.',
      },
    ],
    related: ['romania-olanda', 'romania-franta', 'romania-germania', 'romania-uk'],
  },

  'romania-olanda': {
    country: 'Olanda',
    countryIn: 'în Olanda',
    flag: 'nl',
    title: 'Transport România - Olanda și retur',
    metaDescription:
      'Transport România - Olanda (Țările de Jos): colete, mutări și persoane spre Amsterdam, Rotterdam, Haga sau Westland. Sfaturi pentru case înguste și parcare.',
    heroSubtitle: 'Cereri pentru Randstad, Brabantul de Nord și zonele cu sere din Westland.',
    intro: [
      'Mulți români lucrează în Olanda în logistică, agricultură, sere și industrie, iar cererile de transport sunt frecvente atât pentru colete, cât și pentru mutări și transport persoane. Ruta trece în general prin Germania.',
      'Pe Curierul Perfect publici cererea gratuit și discuți în chat cu transportatorii care livrează în Țările de Jos, inclusiv în zonele rurale și agricole.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: circulație liberă',
    customs: [
      'Bunurile personale nu necesită declarație vamală între România și Olanda.',
      'Orașele olandeze au adesea zone cu emisii reduse și parcare strict reglementată. Pentru mutări, poate fi nevoie de permis temporar pentru oprire. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Amsterdam', 'Rotterdam', 'Haga', 'Utrecht', 'Eindhoven', 'Westland', 'Venlo', 'Tilburg'],
    diasporaText:
      'Pe lângă marile orașe din Randstad, mulți români locuiesc în zone cu activitate logistică și agricolă, precum Westland, Venlo sau Brabantul de Nord, uneori în cazare oferită de angajator. Precizează adresa exactă și dacă este cazare colectivă.',
    typicalItems: [
      'Bagaje pentru lucrătorii sezonieri',
      'Colete cu produse de acasă',
      'Mobilier la mutare',
      'Biciclete',
    ],
    tips: [
      'Casele olandeze vechi au scări foarte înguste; mobilierul mare se urcă uneori pe fereastră, cu scripete. Menționează acest lucru în cerere.',
      'Pentru cazare colectivă, scrie numele complet al destinatarului și numărul camerei.',
      'Verifică regulile de parcare și dacă este necesar un permis temporar pentru descărcare.',
    ],
    services: ['colete', 'persoane', 'mobila', 'paleti'],
    faq: [
      {
        q: 'Este nevoie de vamă pentru Olanda?',
        a: 'Nu pentru bunurile personale. Pentru marfă comercială, transportatorul îți poate cere factură și CMR.',
      },
      {
        q: 'Cum se mută mobila într-o casă olandeză cu scări înguste?',
        a: 'Uneori mobilierul se urcă pe fereastră, cu scripete. Descrie situația în cerere, ca transportatorii să știe dacă au echipamentul necesar.',
      },
      {
        q: 'Pot trimite un colet la o adresă de cazare oferită de angajator?',
        a: 'Da, dacă destinatarul poate primi coletul acolo. Scrie numele complet, numărul camerei și un telefon de contact.',
      },
    ],
    related: ['romania-belgia', 'romania-germania', 'romania-danemarca', 'romania-uk'],
  },

  'romania-scotia': {
    country: 'Scoția',
    countryIn: 'în Scoția',
    flag: 'sc',
    title: 'Transport România - Scoția și retur',
    metaDescription:
      'Transport România - Scoția: colete, mutări și persoane spre Glasgow, Edinburgh, Aberdeen sau Highlands. Reguli post-Brexit și sfaturi pentru zone izolate.',
    heroSubtitle: 'Cereri pentru Glasgow, Edinburgh, Aberdeen, Dundee și Highlands.',
    intro: [
      'Scoția face parte din Regatul Unit, dar distanța mai mare față de porturile de intrare și zonele rurale întinse fac ca planificarea să fie diferită de livrările în Anglia. Mulți români lucrează aici în ospitalitate, agricultură, procesare alimentară și sănătate.',
      'Publică gratuit cererea pe Curierul Perfect, precizează dacă destinația este într-un oraș sau într-o zonă izolată și discută în chat cu transportatorii care ajung în Scoția.',
    ],
    regime: 'non-ue',
    customsTitle: 'Reguli post-Brexit, ca în restul Marii Britanii',
    customs: [
      'Bunurile trimise în Scoția trec prin aceleași formalități vamale ca pentru restul Marii Britanii; regulile generale despre alimente, alcool și tutun sunt explicate pe pagina Transport România - UK.',
      'Pentru insule (Hebride, Orkney, Shetland) este nevoie de transport maritim suplimentar, iar nu toți transportatorii acoperă aceste zone. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Glasgow', 'Edinburgh', 'Aberdeen', 'Dundee', 'Inverness', 'Perth'],
    diasporaText:
      'Comunitățile românești sunt mai prezente în Glasgow și Edinburgh, dar și în nord-est, în zona Aberdeen, și în zonele agricole unde se lucrează sezonier, de exemplu la cules de fructe.',
    typicalItems: [
      'Bagaje pentru lucrători sezonieri în agricultură',
      'Colete pentru familie',
      'Mutări din apartamente',
      'Documente',
    ],
    tips: [
      'Pentru zone rurale din Highlands, oferă un punct de întâlnire alternativ, accesibil vehiculelor mari.',
      'Verifică postcode-ul complet; în zonele rurale, acesta poate acoperi o arie largă.',
      'Pregătește lista de conținut pentru vamă, ca pentru orice colet trimis în Regatul Unit.',
    ],
    services: ['colete', 'persoane', 'mobila', 'plicuri'],
    faq: [
      {
        q: 'Regulile vamale pentru Scoția diferă de cele din Anglia?',
        a: 'Scoția face parte din Regatul Unit, deci se aplică aceleași reguli vamale post-Brexit ca în Anglia. Diferențele țin mai ales de logistică și distanță.',
      },
      {
        q: 'Ajung transportatorii pe insulele scoțiene?',
        a: 'Unii pot organiza transport maritim suplimentar, dar nu toți. Menționează insula în cerere pentru a primi răspunsuri doar de la cei care acoperă zona.',
      },
      {
        q: 'Pot trimite bagaje pentru munca sezonieră în Scoția?',
        a: 'Da. Indică adresa fermei sau a cazării și perioada în care destinatarul este acolo.',
      },
    ],
    related: ['romania-uk', 'romania-anglia', 'romania-irlanda-de-nord', 'romania-norvegia'],
  },

  'romania-tara-galilor': {
    country: 'Țara Galilor',
    countryIn: 'în Țara Galilor',
    flag: 'wls',
    title: 'Transport România - Țara Galilor',
    metaDescription:
      'Transport România - Țara Galilor: colete, mutări și persoane spre Cardiff, Swansea, Newport sau Wrexham. Reguli post-Brexit și sfaturi pentru adrese bilingve.',
    heroSubtitle: 'Cereri pentru Cardiff, Swansea, Newport, Wrexham și sudul Țării Galilor.',
    intro: [
      'Țara Galilor este parte a Regatului Unit, iar livrările ajung de obicei prin sudul Angliei, pe autostrada care leagă Londra de Cardiff. Comunitatea românească este mai mică decât în Anglia, așa că o cerere bine descrisă îi ajută pe transportatori să grupeze transporturile.',
      'Pe Curierul Perfect publici gratuit cererea și discuți în chat cu transportatorii care pot include Țara Galilor în traseu.',
    ],
    regime: 'non-ue',
    customsTitle: 'Reguli post-Brexit, ca în restul Marii Britanii',
    customs: [
      'Pentru bunurile trimise în Țara Galilor se aplică formalitățile vamale ale Regatului Unit. Regulile generale sunt explicate pe pagina Transport România - UK.',
      'Indicatoarele și adresele sunt bilingve (engleză și galeză), dar postcode-ul rămâne cel mai sigur reper pentru livrare. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Cardiff', 'Swansea', 'Newport', 'Wrexham', 'Bridgend'],
    diasporaText:
      'Românii din Țara Galilor locuiesc mai ales în orașele din sud, precum Cardiff, Newport și Swansea, iar în nord-est în zona Wrexham. Zonele rurale din centru sunt mai greu accesibile.',
    typicalItems: [
      'Colete pentru familie',
      'Bagaje pentru studenți',
      'Mutări parțiale',
      'Documente',
    ],
    tips: [
      'Folosește denumirea în engleză a localității și postcode-ul complet.',
      'Dacă destinația este în zona rurală, propune un punct de predare într-un oraș apropiat.',
      'Ai răbdare la grupare: transportatorii combină adesea livrările din Anglia cu cele din Țara Galilor.',
    ],
    services: ['colete', 'mobila', 'persoane', 'plicuri'],
    faq: [
      {
        q: 'Se aplică vamă pentru coletele trimise în Țara Galilor?',
        a: 'Da, ca pentru tot Regatul Unit după Brexit. Pregătește o listă de conținut și verifică regulile pentru produsele restricționate.',
      },
      {
        q: 'Ce adresă scriu dacă localitatea are nume în galeză?',
        a: 'Poți folosi denumirea în engleză, dar important este postcode-ul complet, pe care transportatorul îl folosește pentru navigație.',
      },
      {
        q: 'Ajung transportatorii și în zonele rurale?',
        a: 'Depinde de traseu. Indică localitatea exactă sau un punct de predare într-un oraș apropiat.',
      },
    ],
    related: ['romania-uk', 'romania-anglia', 'romania-scotia', 'romania-irlanda'],
  },

  'romania-irlanda-de-nord': {
    country: 'Irlanda de Nord',
    countryIn: 'în Irlanda de Nord',
    flag: 'nir',
    title: 'Transport România - Irlanda de Nord',
    metaDescription:
      'Transport România - Irlanda de Nord: colete și mutări spre Belfast, Newry sau Dungannon. Regim special pentru mărfuri după Brexit și rute prin Irlanda.',
    heroSubtitle: 'Cereri pentru Belfast, Derry/Londonderry, Newry, Craigavon și Dungannon.',
    intro: [
      'Irlanda de Nord face parte din Regatul Unit, dar are un regim special pentru mărfuri după Brexit. Din acest motiv, traseul ales de transportator, prin Republica Irlanda sau prin Marea Britanie, poate influența documentele necesare.',
      'Pe Curierul Perfect publici gratuit cererea și discuți în chat cu transportatorii care ajung în Irlanda de Nord despre traseu, acte și program.',
    ],
    regime: 'non-ue',
    customsTitle: 'Regim special pentru mărfuri (Windsor Framework)',
    customs: [
      'Pentru mărfuri, Irlanda de Nord aplică în mare parte regulile pieței unice a UE, conform acordurilor post-Brexit. Bunurile care vin direct din UE, prin Republica Irlanda, pot avea formalități diferite față de cele care trec prin Marea Britanie.',
      'Pentru persoane, Irlanda de Nord rămâne parte a Regatului Unit, deci se aplică regulile britanice de intrare. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Belfast', 'Derry/Londonderry', 'Newry', 'Craigavon', 'Dungannon', 'Ballymena'],
    diasporaText:
      'Comunitatea românească este prezentă în Belfast și în orașele cu industrie alimentară și agricultură, precum Dungannon, Craigavon sau Newry.',
    typicalItems: [
      'Colete pentru familie',
      'Bagaje pentru lucrători în industria alimentară',
      'Mutări parțiale',
      'Documente',
    ],
    tips: [
      'Întreabă transportatorul pe ce traseu ajunge: prin Republica Irlanda sau prin Marea Britanie cu feribotul.',
      'Scrie postcode-ul britanic complet (începe cu BT).',
      'Păstrează lista de conținut și valoarea estimată a coletului, utile indiferent de traseu.',
    ],
    services: ['colete', 'mobila', 'persoane', 'plicuri'],
    faq: [
      {
        q: 'Irlanda de Nord are aceleași reguli vamale ca Anglia?',
        a: 'Nu întotdeauna. Pentru mărfuri există un regim special după Brexit, care diferă de restul Marii Britanii. Discută cu transportatorul și verifică informațiile oficiale actuale.',
      },
      {
        q: 'Pe unde ajung transportatorii în Irlanda de Nord?',
        a: 'Unii trec prin Republica Irlanda, alții prin Marea Britanie, cu feribotul spre Belfast. Traseul poate influența documentele necesare.',
      },
      {
        q: 'Ce acte îmi trebuie pentru a călători în Irlanda de Nord?',
        a: 'Se aplică regulile de intrare ale Regatului Unit. Verifică cerințele actuale privind pașaportul și autorizația ETA înainte de călătorie.',
      },
    ],
    related: ['romania-irlanda', 'romania-uk', 'romania-scotia', 'romania-anglia'],
  },

  'romania-moldova': {
    country: 'Moldova',
    countryIn: 'în Republica Moldova',
    flag: 'md',
    title: 'Transport România - Republica Moldova',
    metaDescription:
      'Transport România - Republica Moldova: colete, persoane, mobilă și auto spre Chișinău, Bălți sau Cahul. Vamă la frontiera UE, puncte de trecere pe Prut.',
    heroSubtitle: 'Cereri pentru Chișinău, Bălți, Cahul, Ungheni și restul Republicii Moldova.',
    intro: [
      'Ruta România - Republica Moldova este scurtă, dar trece frontiera externă a Uniunii Europene, pe Prut. Legăturile de familie strânse fac ca cererile să fie variate: colete, transport persoane, mobilier sau autoturisme.',
      'Pe Curierul Perfect publici gratuit cererea, iar transportatorii care trec frecvent prin punctele de frontieră te pot contacta în chat. Comunicarea se face fără bariere de limbă.',
    ],
    regime: 'non-ue',
    customsTitle: 'Frontieră externă UE: control vamal la intrare și la ieșire',
    customs: [
      'Republica Moldova nu este stat membru UE, așa că bunurile sunt supuse controlului vamal în ambele sensuri. Există limite pentru alimente, alcool, tutun și pentru bunurile de valoare care pot fi transportate fără taxe.',
      'Pentru autoturisme și bunuri comerciale există proceduri separate. Punctele de trecere folosite des sunt Albița - Leușeni, Sculeni și Giurgiulești. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Chișinău', 'Bălți', 'Cahul', 'Ungheni', 'Orhei', 'Soroca', 'Comrat'],
    diasporaText:
      'Cererile vin atât din partea familiilor din Republica Moldova cu rude în România, cât și din partea studenților și lucrătorilor din orașele românești. Iași, Galați și București sunt puncte de plecare frecvente.',
    typicalItems: [
      'Colete pentru familie, în ambele sensuri',
      'Bagaje pentru studenți',
      'Mobilier și electrocasnice',
      'Autoturisme pe platformă',
      'Documente',
    ],
    tips: [
      'Fă o listă a conținutului și păstrează bonurile pentru bunurile noi; pot fi cerute la vamă.',
      'Nu include alcool, tutun sau alimente în cantități mari fără să verifici limitele în vigoare.',
      'Pentru transport persoane, verifică valabilitatea actului de identitate sau a pașaportului cu care treci frontiera.',
      'Pentru autoturisme, informează-te dinainte despre regulile de înmatriculare și vămuire.',
    ],
    services: ['colete', 'persoane', 'mobila', 'platforma', 'plicuri'],
    faq: [
      {
        q: 'Ce limite vamale există pentru coletele spre Republica Moldova?',
        a: 'Există limite pentru alimente, alcool, tutun și valoarea bunurilor. Acestea se pot schimba, așa că verifică regulile actuale ale autorităților vamale și discută cu transportatorul.',
      },
      {
        q: 'Pe unde trec transportatorii frontiera?',
        a: 'Frecvent prin Albița - Leușeni, Sculeni sau Giurgiulești, în funcție de destinație. Traseul exact îl stabilești cu transportatorul.',
      },
      {
        q: 'Pot transporta o mașină în Republica Moldova?',
        a: 'Poți publica o cerere de transport auto. Procedurile de vămuire și înmatriculare sunt separate; verifică-le cu autoritățile și cu transportatorul.',
      },
    ],
    related: ['romania-grecia', 'romania-austria', 'romania-germania', 'romania-italia'],
  },

  'romania-irlanda': {
    country: 'Irlanda',
    countryIn: 'în Irlanda',
    flag: 'ie',
    title: 'Transport România - Irlanda și retur',
    metaDescription:
      'Transport România - Irlanda: colete, mutări și persoane spre Dublin, Cork, Limerick sau Galway. UE, dar în afara Schengen; rute prin Franța sau Marea Britanie.',
    heroSubtitle: 'Cereri pentru Dublin, Cork, Limerick, Galway și Waterford.',
    intro: [
      'Republica Irlanda este stat membru UE, dar nu face parte din spațiul Schengen și se află pe o insulă. Transportatorii ajung acolo fie cu feribotul direct din Franța, fie traversând Marea Britanie, ceea ce poate implica formalități de tranzit.',
      'Pe Curierul Perfect publici gratuit cererea și discuți în chat cu transportatorii despre traseu, program și condiții.',
    ],
    regime: 'ue',
    customsTitle: 'UE, dar în afara Schengen: atenție la traseu',
    customs: [
      'Bunurile personale circulă fără vamă între România și Irlanda. Dacă transportul trece prin Marea Britanie, pot fi necesare documente de tranzit, deoarece Regatul Unit nu mai este în UE.',
      'Pentru călători, la intrarea în Irlanda se verifică actele, deoarece țara nu este în Schengen; cetățenii români pot folosi cartea de identitate sau pașaportul valabil. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Dublin', 'Cork', 'Limerick', 'Galway', 'Waterford', 'Drogheda'],
    diasporaText:
      'Comunitatea românească este concentrată în zona Dublin, dar și în Cork, Limerick și Galway. Pentru localitățile mici, indică cel mai apropiat oraș mare.',
    typicalItems: [
      'Colete pentru familie',
      'Mutări complete',
      'Bagaje pentru transport persoane',
      'Autoturisme transportate pe platformă',
    ],
    tips: [
      'Folosește codul poștal irlandez (Eircode); multe adrese din zonele rurale nu au număr de stradă.',
      'Întreabă transportatorul dacă folosește feribotul direct din Franța sau traversează Marea Britanie.',
      'Pentru transport auto, ține cont că în Irlanda se circulă pe partea stângă și volanul este pe dreapta.',
    ],
    services: ['colete', 'mobila', 'persoane', 'platforma'],
    faq: [
      {
        q: 'Am nevoie de vamă pentru un colet în Irlanda?',
        a: 'Nu pentru bunuri personale, deoarece Irlanda este în UE. Dacă transportul tranzitează Marea Britanie, transportatorul poate avea nevoie de documente de tranzit.',
      },
      {
        q: 'Ce este Eircode?',
        a: 'Este codul poștal irlandez, unic pentru fiecare adresă. Include-l în cerere; ajută mult la livrare, mai ales în zonele rurale.',
      },
      {
        q: 'Pot călători în Irlanda doar cu buletinul?',
        a: 'Cetățenii români pot folosi, în general, cartea de identitate valabilă sau pașaportul. Verifică cerințele actuale înainte de plecare.',
      },
    ],
    related: ['romania-irlanda-de-nord', 'romania-uk', 'romania-franta', 'romania-anglia'],
  },

  'romania-norvegia': {
    country: 'Norvegia',
    countryIn: 'în Norvegia',
    flag: 'no',
    title: 'Transport România - Norvegia',
    metaDescription:
      'Transport România - Norvegia: colete, mutări și persoane spre Oslo, Bergen, Stavanger sau Trondheim. Norvegia nu e în UE: vamă, limite la alcool și alimente.',
    heroSubtitle: 'Cereri pentru Oslo, Bergen, Stavanger, Trondheim și Kristiansand.',
    intro: [
      'Norvegia face parte din Spațiul Economic European și din Schengen, dar nu din uniunea vamală a UE. Asta înseamnă că bunurile trec prin vamă, chiar dacă persoanele circulă fără controale sistematice.',
      'Pe Curierul Perfect publici gratuit cererea și discuți în chat cu transportatorii care fac drumul lung spre nord, de obicei prin Germania și Danemarca sau Suedia.',
    ],
    regime: 'non-ue',
    customsTitle: 'În afara uniunii vamale UE: declarații și limite stricte',
    customs: [
      'Bunurile care intră în Norvegia trebuie declarate, iar pentru cele care depășesc limitele de scutire se pot plăti taxe. Alcoolul și tutunul au limite stricte și taxe mari, iar unele alimente, precum carnea și lactatele, au restricții.',
      'Pentru mutări, pot exista reguli speciale de scutire pentru bunurile personale folosite. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Oslo', 'Bergen', 'Stavanger', 'Trondheim', 'Kristiansand', 'Drammen'],
    diasporaText:
      'Românii din Norvegia lucrează în construcții, industria navală, pescuit și servicii, cu prezență în Oslo și pe coasta de vest. Zonele din nord sunt mult mai greu accesibile, mai ales iarna.',
    typicalItems: [
      'Bagaje și echipamente de lucru',
      'Mutări complete',
      'Colete cu haine și obiecte personale',
      'Unelte',
    ],
    tips: [
      'Pregătește o listă de conținut cu valori estimate; transportatorul are nevoie de ea pentru declarația vamală.',
      'Nu include alcool, tutun sau carne fără să verifici limitele norvegiene actuale.',
      'Iarna, drumurile din Norvegia cer echipare specială; discută cu transportatorul despre program și flexibilitate.',
    ],
    services: ['colete', 'mobila', 'persoane', 'paleti'],
    faq: [
      {
        q: 'Norvegia este în UE?',
        a: 'Nu. Norvegia este în Spațiul Economic European și în Schengen, dar nu în uniunea vamală a UE, așa că bunurile trec prin vamă.',
      },
      {
        q: 'Pot trimite alcool sau mâncare în Norvegia?',
        a: 'Există limite stricte pentru alcool și tutun și restricții pentru unele alimente. Verifică regulile actuale ale vămii norvegiene înainte de expediere.',
      },
      {
        q: 'Cum ajung transportatorii în Norvegia?',
        a: 'De obicei prin Germania și Danemarca sau Suedia, uneori cu feribotul. Traseul îl stabilești cu transportatorul.',
      },
    ],
    related: ['romania-suedia', 'romania-danemarca', 'romania-finlanda', 'romania-germania'],
  },

  'romania-suedia': {
    country: 'Suedia',
    countryIn: 'în Suedia',
    flag: 'se',
    title: 'Transport România - Suedia și retur',
    metaDescription:
      'Transport România - Suedia: colete, mutări și persoane spre Stockholm, Göteborg, Malmö sau Uppsala. Rute prin Danemarca sau cu feribotul și sfaturi de iarnă.',
    heroSubtitle: 'Cereri pentru Stockholm, Göteborg, Malmö, Uppsala și sudul Suediei.',
    intro: [
      'Suedia este stat membru UE și Schengen, așa că bunurile personale circulă fără vamă. Distanța este însă mare, iar traseul include fie podul Øresund prin Danemarca, fie o traversare cu feribotul din Germania sau Polonia.',
      'Pe Curierul Perfect publici gratuit cererea și discuți în chat cu transportatorii care merg spre Scandinavia.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: fără vamă pentru bunuri personale',
    customs: [
      'Bunurile personale circulă fără declarații vamale între România și Suedia. Pentru alcool și tutun există reguli privind cantitățile considerate de uz personal.',
      'Iarna, vehiculele trebuie să fie echipate corespunzător pentru condițiile de drum, ceea ce poate influența programul. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Stockholm', 'Göteborg', 'Malmö', 'Uppsala', 'Västerås', 'Örebro'],
    diasporaText:
      'Comunitatea românească este prezentă mai ales în Stockholm, Göteborg și Malmö. Livrările spre nordul țării sunt mai rare și pot necesita mai multă flexibilitate.',
    typicalItems: [
      'Colete pentru familie',
      'Mutări',
      'Bagaje pentru persoane',
      'Electronice',
    ],
    tips: [
      'În blocurile suedeze, numele locatarului apare pe ușă sau pe panoul de la intrare; scrie-l exact.',
      'Pentru livrări iarna, lasă o marjă de flexibilitate la data de primire.',
      'Specifică dacă adresa are cod de acces la intrare.',
    ],
    services: ['colete', 'mobila', 'persoane', 'electronice'],
    faq: [
      {
        q: 'Am nevoie de declarație vamală pentru Suedia?',
        a: 'Nu pentru bunuri personale, deoarece Suedia este în UE. Pentru alcool și tutun, verifică regulile privind cantitățile pentru uz personal.',
      },
      {
        q: 'Pe ce traseu se ajunge în Suedia?',
        a: 'Fie prin Danemarca, peste podul Øresund, fie cu feribotul din Germania sau Polonia. Traseul îl stabilește transportatorul.',
      },
      {
        q: 'Transportatorii livrează și în nordul Suediei?',
        a: 'Mai rar. Indică localitatea exactă, iar transportatorii care pot ajunge acolo te vor contacta.',
      },
    ],
    related: ['romania-danemarca', 'romania-norvegia', 'romania-finlanda', 'romania-germania'],
  },

  'romania-danemarca': {
    country: 'Danemarca',
    countryIn: 'în Danemarca',
    flag: 'dk',
    title: 'Transport România - Danemarca și retur',
    metaDescription:
      'Transport România - Danemarca: colete, mutări și persoane spre Copenhaga, Aarhus, Odense sau Aalborg. Sfaturi pentru controale la frontieră și adrese daneze.',
    heroSubtitle: 'Cereri pentru Copenhaga, Aarhus, Odense, Aalborg și Iutlanda.',
    intro: [
      'Danemarca este stat membru UE și Schengen, iar ruta trece prin Germania. Mulți români lucrează aici în agricultură, construcții, curățenie și logistică, iar cererile includ colete, bagaje și mutări.',
      'Pe Curierul Perfect publici gratuit cererea și discuți în chat cu transportatorii care ajung în Danemarca sau o traversează spre Suedia și Norvegia.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: fără vamă, posibile controale temporare',
    customs: [
      'Bunurile personale circulă fără declarații vamale între România și Danemarca.',
      'La granița germano-daneză pot exista periodic controale temporare, așa că pasagerii trebuie să aibă la ei actul de identitate valabil. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Copenhaga', 'Aarhus', 'Odense', 'Aalborg', 'Esbjerg', 'Vejle'],
    diasporaText:
      'Românii din Danemarca locuiesc atât în Copenhaga și Aarhus, cât și în zonele agricole din Iutlanda, unde se lucrează adesea sezonier.',
    typicalItems: [
      'Bagaje pentru lucrători sezonieri',
      'Colete cu produse de acasă',
      'Mutări',
      'Biciclete',
    ],
    tips: [
      'Adresele daneze indică etajul și partea apartamentului (de exemplu „2. th.” pentru dreapta); copiază-le exact.',
      'Pentru ferme, adaugă indicații de acces și un telefon al destinatarului.',
      'Pasagerii trebuie să aibă la ei actul de identitate valabil, chiar dacă circulă în Schengen.',
    ],
    services: ['colete', 'persoane', 'mobila', 'paleti'],
    faq: [
      {
        q: 'Este nevoie de vamă pentru Danemarca?',
        a: 'Nu pentru bunuri personale, deoarece Danemarca este în UE.',
      },
      {
        q: 'Cum scriu o adresă de apartament din Danemarca?',
        a: 'Include strada, numărul, etajul și partea (th. pentru dreapta, tv. pentru stânga), codul poștal și orașul.',
      },
      {
        q: 'Pot exista controale la frontiera cu Germania?',
        a: 'Da, periodic pot exista controale temporare. Pasagerii trebuie să aibă actele de identitate valabile la ei.',
      },
    ],
    related: ['romania-suedia', 'romania-norvegia', 'romania-germania', 'romania-olanda'],
  },

  'romania-finlanda': {
    country: 'Finlanda',
    countryIn: 'în Finlanda',
    flag: 'fi',
    title: 'Transport România - Finlanda și retur',
    metaDescription:
      'Transport România - Finlanda: colete, mutări și persoane spre Helsinki, Espoo, Tampere sau Turku. Rute prin Țările Baltice sau feribot și sfaturi pentru iarnă.',
    heroSubtitle: 'Cereri pentru Helsinki, Espoo, Vantaa, Tampere, Turku și Oulu.',
    intro: [
      'Finlanda este stat membru UE și Schengen, dar este una dintre destinațiile cele mai îndepărtate din Europa pentru transportul rutier din România. Traseul include de obicei Polonia și Țările Baltice, cu feribot de la Tallinn la Helsinki, sau un feribot direct din Germania.',
      'Pe Curierul Perfect publici gratuit cererea și discuți în chat cu transportatorii care fac drumuri spre nord.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: fără vamă pentru bunuri personale',
    customs: [
      'Bunurile personale circulă fără declarații vamale între România și Finlanda. Pentru alcool și tutun se aplică reguli privind cantitățile de uz personal.',
      'Iarna, condițiile de drum impun echipare specială a vehiculelor, iar programul poate fi influențat de vreme. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Helsinki', 'Espoo', 'Vantaa', 'Tampere', 'Turku', 'Oulu'],
    diasporaText:
      'Comunitatea românească din Finlanda este mai mică și concentrată în zona capitalei (Helsinki, Espoo, Vantaa), dar și în orașele universitare precum Tampere, Turku și Oulu.',
    typicalItems: [
      'Bagaje pentru studenți și cercetători',
      'Mutări',
      'Colete pentru familie',
      'Electronice',
    ],
    tips: [
      'Planifică din timp: transporturile spre Finlanda sunt mai rare decât spre Europa Centrală.',
      'Iarna, lasă o marjă de flexibilitate pentru data livrării.',
      'Pentru studenți, verifică dacă se poate livra la cămin și în ce interval orar.',
    ],
    services: ['colete', 'mobila', 'persoane', 'electronice'],
    faq: [
      {
        q: 'Este nevoie de vamă pentru Finlanda?',
        a: 'Nu pentru bunuri personale, deoarece Finlanda este în UE.',
      },
      {
        q: 'Cum ajung transportatorii în Finlanda?',
        a: 'De obicei prin Polonia și Țările Baltice, cu feribotul Tallinn - Helsinki, sau cu feribotul direct din Germania.',
      },
      {
        q: 'Pot trimite bagajele unui student în Finlanda?',
        a: 'Da. Indică adresa căminului sau a locuinței și intervalul în care destinatarul poate primi bagajele.',
      },
    ],
    related: ['romania-suedia', 'romania-norvegia', 'romania-danemarca', 'romania-germania'],
  },

  'romania-grecia': {
    country: 'Grecia',
    countryIn: 'în Grecia',
    flag: 'gr',
    title: 'Transport România - Grecia și retur',
    metaDescription:
      'Transport România - Grecia: colete, persoane și mutări spre Atena, Salonic sau insule. Rută prin Bulgaria, sfaturi pentru feribot și sezonul turistic.',
    heroSubtitle: 'Cereri pentru Atena, Salonic, Larisa, Patras și insulele grecești.',
    intro: [
      'Grecia este una dintre cele mai apropiate destinații din UE, accesibilă prin Bulgaria. Mulți români lucrează sezonier în turism, agricultură și construcții, iar cererile includ colete, bagaje, transport persoane și mutări.',
      'Pe Curierul Perfect publici gratuit cererea și discuți în chat cu transportatorii care merg pe această rută, inclusiv spre insule, unde este nevoie de feribot.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: fără vamă pentru bunuri personale',
    customs: [
      'Bunurile personale circulă fără declarații vamale între România și Grecia; traseul prin Bulgaria rămâne în interiorul UE.',
      'Pentru insule, transportul include feribotul, iar în sezonul turistic locurile pentru vehicule se ocupă repede. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Atena', 'Salonic', 'Larisa', 'Patras', 'Heraklion (Creta)', 'Rodos'],
    diasporaText:
      'Comunitatea românească se află în Atena și Salonic, dar și în zonele agricole din Tesalia și în insulele turistice, unde se lucrează sezonier.',
    typicalItems: [
      'Bagaje pentru lucrători sezonieri în turism',
      'Colete pentru familie',
      'Mutări',
      'Autoturisme',
    ],
    tips: [
      'Pentru insule, întreabă dacă transportatorul livrează până la adresă sau până în portul de pe continent.',
      'În sezonul turistic, publică cererea din timp.',
      'Scrie adresa cu caractere latine, cum apare pe hartă, pentru a evita confuziile cu alfabetul grec.',
    ],
    services: ['colete', 'persoane', 'mobila', 'platforma'],
    faq: [
      {
        q: 'Este nevoie de vamă pentru Grecia?',
        a: 'Nu pentru bunuri personale, deoarece Grecia, Bulgaria și România sunt toate state membre UE.',
      },
      {
        q: 'Transportatorii ajung și pe insulele grecești?',
        a: 'Unii da, cu feribotul. Precizează insula și localitatea, iar transportatorii care acoperă zona te vor contacta.',
      },
      {
        q: 'Cum scriu o adresă din Grecia?',
        a: 'Folosește transliterarea în caractere latine și codul poștal, plus un telefon al destinatarului. Un link de hartă ajută mult.',
      },
    ],
    related: ['romania-italia', 'romania-moldova', 'romania-austria', 'romania-germania'],
  },

  'romania-portugalia': {
    country: 'Portugalia',
    countryIn: 'în Portugalia',
    flag: 'pt',
    title: 'Transport România - Portugalia',
    metaDescription:
      'Transport România - Portugalia: colete, mutări și persoane spre Lisabona, Porto, Algarve sau Coimbra. Una dintre cele mai lungi rute rutiere; sfaturi utile.',
    heroSubtitle: 'Cereri pentru Lisabona, Porto, Algarve, Coimbra și Braga.',
    intro: [
      'Portugalia este una dintre cele mai îndepărtate destinații rutiere din UE pentru transportul din România, iar traseul trece prin Spania. Distanța face ca transportatorii să grupeze adesea transporturile spre Peninsula Iberică.',
      'Pe Curierul Perfect publici gratuit cererea și discuți în chat cu transportatorii care merg spre Spania și Portugalia.',
    ],
    regime: 'ue',
    customsTitle: 'Uniunea Europeană: fără vamă pentru bunuri personale',
    customs: [
      'Bunurile personale circulă fără declarații vamale între România și Portugalia continentală.',
      'Madeira și Azore sunt accesibile doar pe mare sau pe calea aerului și au proceduri de transport suplimentare; întreabă transportatorul dacă le acoperă. ' + VERIFY_NOTE,
    ],
    diasporaCities: ['Lisabona', 'Porto', 'Faro și Algarve', 'Coimbra', 'Braga', 'Setúbal'],
    diasporaText:
      'Românii din Portugalia locuiesc mai ales în zona Lisabona, în Porto și în Algarve, unde mulți lucrează în turism și agricultură.',
    typicalItems: [
      'Mutări complete sau parțiale',
      'Colete pentru familie',
      'Bagaje pentru transport persoane',
      'Autoturisme',
    ],
    tips: [
      'Publică cererea din timp și fii flexibil cu data; transporturile spre Portugalia sunt grupate.',
      'Codul poștal portughez are formatul 1234-567; verifică-l înainte de a-l trece în cerere.',
      'Pentru mutări, numerotează cutiile și păstrează o listă a conținutului.',
    ],
    services: ['colete', 'mobila', 'persoane', 'platforma'],
    faq: [
      {
        q: 'Este nevoie de vamă pentru Portugalia?',
        a: 'Nu pentru bunuri personale trimise în Portugalia continentală, deoarece ambele țări sunt în UE.',
      },
      {
        q: 'Transportatorii merg și în Madeira sau Azore?',
        a: 'Mai rar, deoarece este nevoie de transport maritim sau aerian. Menționează insula în cerere.',
      },
      {
        q: 'De ce e bine să fiu flexibil cu data?',
        a: 'Ruta este lungă, iar transportatorii grupează adesea mai multe cereri spre Peninsula Iberică. Flexibilitatea crește șansele de a găsi pe cineva disponibil.',
      },
    ],
    related: ['romania-spania', 'romania-franta', 'romania-italia', 'romania-germania'],
  },
};

export const transportRouteSlugs = Object.keys(routesData);

/** Main routes highlighted on home, /transport and /servicii pages */
export const popularRouteSlugs = [
  'romania-germania',
  'romania-italia',
  'romania-spania',
  'romania-uk',
  'romania-franta',
  'romania-austria',
  'romania-belgia',
  'romania-olanda',
];

export function getRouteLabel(slug: string): string {
  const route = routesData[slug];
  return route ? `România - ${route.country}` : slug;
}
