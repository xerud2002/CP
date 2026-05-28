import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ServiceIcon } from '@/components/icons/ServiceIcons';
import type { Metadata } from 'next';

type Params = {
  serviciu: string;
};

const servicesData: Record<string, {
  title: string;
  description: string;
  longDescription: string;
  article: string;
  insurance: { title: string; description: string }[];
  benefits: string[];
  popularRoutes: string[];
  faq: { q: string; a: string }[];
  color: string;
  borderColor: string;
}> = {
  colete: {
    title: 'Transport Colete România - Europa',
    description: 'Trimite colete rapid și sigur între România și orice țară europeană. Curieri verificați, servicii de încredere.',
    longDescription: 'Serviciul nostru de transport colete conectează România cu toată Europa. Indiferent dacă trimiți pachete mici sau cutii mari, curieri verificați asigură livrarea în siguranță.',
    article: `Transport colete între România și Europa reprezintă una dintre cele mai solicitate servicii în rândul românilor care locuiesc în străinătate sau au afaceri internaționale. Platforma Curierul Perfect pune la dispoziție o rețea extinsă de transportatori verificați, toți având asigurare CMR valabilă și documentație completă pentru transport internațional de mărfuri.

Fiecare transportator din platforma noastră trece printr-un proces riguros de verificare care include validarea documentelor, verificarea asigurării de răspundere civilă și a asigurării CMR (Convenția referitoare la contractul de transport internațional de mărfuri pe șosele). Această convenție internațională garantează că marfa dvs. este protejată pe tot parcursul transportului, iar în cazul improbabil al unor deteriorări sau pierderi, sunteți acoperit până la limita specificată în convenție.

Transportul de colete pe rute internaționale necesită mai mult decât un simplu vehicul și un șofer. Necesită experiență în gestionarea documentelor vamale, cunoașterea regulamentelor specifice fiecărei țări și, cel mai important, profesionalism în manipularea și securizarea coletelor. Transportatorii noștri sunt instruiți în tehnici de ambalare și fixare a mărfii pentru a preveni deteriorările pe parcursul călătoriei, indiferent de distanță sau condițiile meteorologice.

Pe platforma Curierul Perfect, transparența este o prioritate. Fiecare transportator are obligația de a specifica tipul și limitele asigurării deținute, astfel încât dumneavoastră să puteți lua o decizie informată. Pentru colete cu valoare ridicată, recomandăm întotdeauna să alegeți transportatori cu asigurare extinsă sau să contractați o poliță suplimentară de asigurare pentru marfă.

Procesul de transport începe cu <a href="/comanda" class="text-emerald-400 hover:text-emerald-300 underline">postarea cererii dumneavoastră pe platformă</a>, unde specificați detaliile coletului: dimensiuni, greutate, natura conținutului și datele de ridicare și livrare. În câteva ore, primiți oferte de la transportatori verificați care operează pe ruta solicitată. Puteți compara prețurile, citiți recenziile altor clienți și verificați detaliile asigurării fiecărui transportator înainte de a lua o decizie.

Majoritatea transportatorilor noștri oferă servicii complete care includ: ridicare de la adresa specificată în România, manipulare cu grijă pe tot parcursul transportului, tracking în timp real prin GPS și livrare la adresa finală în țara de destinație. Pentru colete fragile sau valoroase, mulți transportatori oferă servicii suplimentare de ambalare profesională cu materiale de protecție precum spumă antișoc, folie cu bule și cutii întărite.

Timpul de livrare variază în funcție de destinație și tipul serviciului ales. Pentru <a href="/transport/romania-germania" class="text-emerald-400 hover:text-emerald-300 underline">transport către Germania</a>, durata medie este de 2-3 zile. Pentru <a href="/transport/romania-uk" class="text-emerald-400 hover:text-emerald-300 underline">Marea Britanie</a>, din cauza procedurilor vamale post-Brexit, trebuie să adăugați încă 1-2 zile. Destinațiile din <a href="/transport/romania-italia" class="text-emerald-400 hover:text-emerald-300 underline">Italia</a> și <a href="/transport/romania-spania" class="text-emerald-400 hover:text-emerald-300 underline">Spania</a> necesită în general 3-4 zile, în timp ce destinațiile nordice pot dura până la 5 zile din cauza distanțelor mari.

Un aspect esențial în alegerea unui transportator este experiența sa în gestionarea documentelor vamale. Pentru expedieri în afara Uniunii Europene sau în cazul unor mărfuri specifice, sunt necesare declarații vamale, facturi comerciale și uneori permise speciale. Transportatorii noștri verificați au experiență în pregătirea acestor documente și pot oferi asistență completă pentru a asigura trecerea rapidă prin vamă fără întârzieri sau costuri suplimentare. Pentru întrebări frecvente despre proces, consultați <a href="/faq" class="text-emerald-400 hover:text-emerald-300 underline">secțiunea FAQ</a>.

Tipurile de colete acceptate pe platformă acoperă întreaga gamă de nevoi de expediere. Coletele mici, până în 5 kilograme și cu dimensiuni de plic mare sau cutie de pantofi, sunt ideale pentru cadouri, mostre comerciale, obiecte personale uitate acasă sau documente voluminoase. Coletele medii, între 5 și 30 de kilograme, includ de obicei pachete cu produse alimentare tradiționale românești trimise familiei din străinătate, haine sezoniere, electronice mici sau cărți. Coletele mari, peste 30 de kilograme, sunt potrivite pentru electrocasnice, piese de mobilier dezasamblat, biciclete sau bagaje de mutare parțială. Indiferent de categorie, transportatorii noștri au capacitatea de a acomoda dimensiuni speciale și forme neregulate.

Pregătirea corectă a coletului înainte de ridicare face diferența între o livrare reușită și una problematică. Folosiți cutii de carton solide, preferabil cu pereți dubli pentru obiecte grele sau fragile, și evitați reciclarea cutiilor deteriorate sau umede. Spațiile goale din interior trebuie umplute cu materiale de protecție - folie cu bule, hârtie mototolită, chips-uri de polistiren - pentru a preveni mișcarea conținutului. Lichidele trebuie sigilate suplimentar în pungi etanșe pentru a preveni scurgerile care ar putea afecta și alte colete. Etichetați clar coletul cu numele, adresa și numărul de telefon al expeditorului și destinatarului, atât pe partea exterioară cât și în interior, ca măsură de siguranță în cazul deteriorării etichetei externe.

În cazul puțin probabil al unor probleme la livrare - colet deteriorat, conținut lipsă sau întârziere semnificativă - platforma noastră facilitează rezolvarea rapidă a situației. Primul pas este documentarea problemei prin fotografii la momentul recepției și notarea oricăror nereguli pe documentul de livrare în prezența curierului. Apoi, contactați transportatorul direct prin sistemul de mesagerie al platformei pentru a iniția procedura de despăgubire. Pentru claim-uri pe asigurarea CMR, este nevoie de declarație scrisă, fotografii, factura sau dovada valorii bunurilor și formular de reclamație standard. Echipa Curierul Perfect oferă asistență mediere în orice dispută între client și transportator pentru o rezolvare echitabilă și rapidă.

Serviciile speciale disponibile pentru colete merită menționate distinct. Pentru bunuri perisabile precum produse alimentare tradiționale românești trimise familiei din diaspora - brânzeturi artizanale, mezeluri, dulceață de casă, plăcinte congelate - oferim transport refrigerat sau izoterm care menține temperatura optimă pe parcursul întregii călătorii. Pentru obiecte fragile cu valoare sentimentală - albume foto vechi, tablouri pictate de membri ai familiei, obiecte religioase moștenite - aplicăm protocol de manipulare extremă cu ambalare profesională multi-strat și transport în compartimente separate, ferite de presiune. Pentru cadouri surpriză, putem coordona livrarea în momente specifice - de ziua de naștere a destinatarului, în ajunul sărbătorilor sau pentru ocazii deosebite. Pentru afaceri online cu volume regulate, putem integra platforma cu sistemul dumneavoastră prin API, automatizând întregul flux de la comandă până la livrare și tracking actualizat în timp real pentru clienții finali. Toate aceste opțiuni speciale fac din platforma Curierul Perfect alegerea preferată a celor care vor să trimită colete sigure, rapide și la prețuri corecte între România și restul Europei.`,
    insurance: [
      { title: 'Asigurare CMR obligatorie', description: 'Toți transportatorii au asigurare CMR valabilă care acoperă marfa în transport internațional conform convenției internaționale' },
      { title: 'Verificare documentație', description: 'Validăm periodic documentele de asigurare și licențele de transport pentru fiecare curier din platformă' },
      { title: 'Protecție până la 8.33 DST/kg', description: 'Asigurarea CMR standard oferă compensație de până la 8.33 DST (Drepturi Speciale de Tragere) per kilogram de marfă' },
      { title: 'Opțiune asigurare extinsă', description: 'Pentru bunuri de valoare, mulți transportatori oferă posibilitatea contractării unei asigurări suplimentare la valoarea declarată' },
    ],
    benefits: [
      'Livrare în 24-72 ore în majoritatea țărilor',
      'Tracking în timp real',
      'Asigurare inclusă',
      'Ridicare de la domiciliu',
      'Fără costuri ascunse',
    ],
    popularRoutes: ['România - UK', 'România - Germania', 'România - Italia', 'România - Spania'],
    faq: [
      { q: 'Cât durează livrarea unui colet?', a: 'În funcție de destinație, livrarea durează între 24-72 ore pentru țările europene.' },
      { q: 'Ce dimensiuni poate avea coletul?', a: 'Acceptăm colete de orice dimensiune, de la plicuri până la cutii voluminoase.' },
      { q: 'Este inclus tracking-ul?', a: 'Da, toate coletele au tracking în timp real inclus gratuit.' },
    ],
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'border-blue-500/30',
  },
  persoane: {
    title: 'Transport Persoane România - Europa',
    description: 'Transport persoane confortabil și sigur. Curse regulate România-Europa cu șoferi profesioniști.',
    longDescription: 'Călătorește confortabil între România și orice destinație europeană. Oferim transport cu microbuze și autocare moderne, cu șoferi experimentați.',
    article: `Transportul de persoane între România și țările europene este o necesitate pentru mii de români care călătoresc regulat pentru muncă, vizite familiale sau afaceri. Platforma Curierul Perfect reunește operatori de transport verificați, toți având licențe valabile de transport persoane și asigurări RCA și Casco complete pentru vehiculele utilizate.

Siguranța pasagerilor este prioritatea noastră absolută. Fiecare operator de transport din platformă trebuie să demonstreze că deține licență de transport persoane eliberată de Autoritatea Rutieră Română (ARR), asigurare RCA valabilă pentru transport internațional și, în majoritatea cazurilor, asigurare Casco pentru vehiculul utilizat. Șoferii trebuie să prezinte certificat de atestare profesională, cazier judiciar și să parcurgă periodic programe de pregătire și perfecționare.

Vehiculele utilizate pentru transport persoane sunt în mare parte microbuze și autocare moderne, fabricate după anul 2015, dotate cu sisteme de siguranță avansate precum ESP, ABS, airbag-uri multiple și centuri de siguranță pentru toți pasagerii. Majoritatea operatorilor investesc constant în întreținerea și modernizarea flotei pentru a oferi confort maxim și siguranță deplină pe distanțe lungi.

Pe lângă aspectele tehnice și legale, experiența operatorului joacă un rol crucial în asigurarea unei călătorii plăcute și sigure. Operatorii noștri au experiență de ani de zile pe rutele internaționale, cunosc perfect itinerariile, punctele de oprire optime și au relații bune cu autoritățile vamale pentru treceri rapide ale frontierelor. Pentru a înțelege mai bine <a href="/cum-functioneaza" class="text-emerald-400 hover:text-emerald-300 underline">cum funcționează platforma</a>, vizitați pagina dedicată.

Confortul pasagerilor este asigurat prin multiple facilități oferite în vehicule: aer condiționat pentru vară, încălzire eficientă pentru iarnă, scaune ergonomice rabatabile, WiFi gratuit în majoritatea vehiculelor, prize USB pentru încărcarea telefoanelor și tabletelor, și spațiu generos pentru bagaje. Unii operatori oferă chiar cafea, apă și gustări gratuite pe parcursul călătoriei.

Rutele sunt planificate atent pentru a evita drumurile aglomerate și pentru a include pauze regulate la fiecare 4-5 ore, conform regulamentelor europene privind timpul de conducere. Aceste pauze permit pasagerilor să se întindă, să servească o masă sau pur și simplu să se relaxeze înainte de continuarea călătoriei. Majoritatea operatorilor aleg stații de servicii moderne, cu facilități complete.

Programul de curse variază în funcție de sezon și cerere. Pe rutele foarte solicitate precum <a href="/transport/romania-uk" class="text-emerald-400 hover:text-emerald-300 underline">București-Londra</a> sau <a href="/transport/romania-germania" class="text-emerald-400 hover:text-emerald-300 underline">Cluj-München</a>, există curse zilnice sau chiar de două ori pe zi. Pentru destinații mai puțin frecventate, cursele pot fi săptămânale, dar operatorii sunt flexibili și pot organiza curse suplimentare dacă există suficiente rezervări. Flexibilitatea programului este un avantaj major față de transportul regulat de linie.

Tarifele pentru transport persoane variază în funcție de distanță, sezon și tip de vehicul, dar sunt în general competitive față de alte opțiuni de călătorie. Avantajul major este raportul calitate-preț: pentru un preț similar sau chiar mai mic decât un bilet de avion sau tren, beneficiați de serviciu ușă-la-ușă, fără stres cu transferuri, fără limitări stricte de bagaj și cu posibilitatea de a opri la solicitare pentru nevoile personale. Pentru mai multe detalii, <a href="/contact" class="text-emerald-400 hover:text-emerald-300 underline">contactați-ne</a> sau consultați <a href="/faq" class="text-emerald-400 hover:text-emerald-300 underline">întrebările frecvente</a>.

Procesul de rezervare prin platformă este simplu și transparent. Specificați data și ora dorită de plecare, punctul de îmbarcare (adresa exactă sau orașul cel mai apropiat), destinația finală în Europa, numărul de pasageri și eventualele cerințe speciale (transport copii mici, persoane cu mobilitate redusă, animale de companie care călătoresc împreună). Primiți rapid oferte de la operatori care au curse pe ruta respectivă, cu detalii despre vehicul, ora exactă de plecare, durata estimată, eventualele opriri intermediare și prețul total. Puteți citi recenzii de la alți pasageri și verifica reputația operatorului înainte de a confirma rezervarea.

Pregătirea pentru o călătorie lungă cu microbuzul sau autocarul include câteva aspecte practice care fac diferența. Documentele necesare sunt cartea de identitate sau pașaportul (obligatorii pentru călătorii în afara spațiului Schengen, recomandate oricum), un card de călătorie european de sănătate dacă mergeți în UE, asigurare medicală de călătorie pentru destinații extra-UE. Bagajul de mână ar trebui să conțină medicamente personale, încărcător telefon, gustări ușoare, o sticlă de apă și, eventual, o pernă cervicală pentru somn confortabil. Pentru călătoriile de noapte, recomandăm îmbrăcăminte confortabilă în straturi pentru adaptarea la variațiile de temperatură din vehicul.

Politica pentru bagaje este în general generoasă comparativ cu transportul aerian, dar variază între operatori. Standardul include 1 bagaj mare de cală (până la 30 kg) și 1 bagaj de mână (până la 7-10 kg) pentru fiecare pasager. Pentru bagaje suplimentare, majoritatea operatorilor percep o taxă rezonabilă pe kilogram, mult mai mică decât la avion. Obiectele cu dimensiuni speciale, cum ar fi biciclete, schiuri, instrumente muzicale sau cărucioare pentru copii, trebuie anunțate la rezervare pentru a asigura spațiul necesar. Obiectele de valoare, documentele importante și electronicele scumpe ar trebui păstrate întotdeauna în bagajul de mână, sub supravegherea personală pe parcursul călătoriei.

Destinațiile populare pentru românii din diaspora variază sezonier și în funcție de comunitățile mari. Marea Britanie rămâne destinație de vârf, cu Londra, Birmingham, Manchester și Edinburgh fiind cele mai cerute orașe datorită comunităților mari de români stabiliți pentru muncă în construcții, sectorul hotelier și îngrijirea vârstnicilor. Germania, cu orașele München, Berlin, Frankfurt și Stuttgart, este o destinație majoră pentru muncitori în industria auto, IT și sănătate. Italia atrage muncitori în agricultură, sectorul hotelier și îngrijirea persoanelor vârstnice, către orașe ca Roma, Milano, Torino și Bologna. Spania este populară pentru cei care lucrează în agricultură, turism și servicii. Țările nordice sunt destinații mai noi dar în creștere rapidă pentru profesioniști calificați în IT, inginerie și sănătate. În perioade de vârf precum vacanțele școlare și sărbătorile de Crăciun și Paște, recomandăm rezervarea cu cel puțin 3-4 săptămâni înainte pentru a vă asigura locul dorit la prețul cel mai bun. Călătoriți liniștit cu Curierul Perfect, alegeți operatorul potrivit din mai multe oferte primite în câteva ore și beneficiați de suport în limba română la fiecare pas al călătoriei, de la rezervare până la sosirea în siguranță la destinație.`,
    insurance: [
      { title: 'Licență transport persoane valabilă', description: 'Toți operatorii dețin licență ARR pentru transport rutier de persoane pe plan internațional, verificată și actualizată periodic' },
      { title: 'Asigurare RCA pentru transport internațional', description: 'Vehiculele au asigurare de răspundere civilă auto valabilă în toate țările europene, acoperind pasagerii în caz de accident' },
      { title: 'Asigurare Casco pentru vehicule', description: 'Majoritatea operatorilor au și asigurare Casco care protejează atât vehiculul cât și pasagerii împotriva unor riscuri suplimentare' },
      { title: 'Șoferi cu certificare profesională', description: 'Toți șoferii dețin certificat de atestare profesională și sunt supuși controalelor medicale periodice obligatorii' },
    ],
    benefits: [
      'Microbuze și autocare moderne, climatizate',
      'Șoferi profesioniști cu experiență',
      'Curse zilnice pe rutele populare',
      'WiFi și prize USB la bord',
      'Bagaj generos inclus',
    ],
    popularRoutes: ['București - Londra', 'Cluj - München', 'Iași - Roma', 'Timișoara - Madrid'],
    faq: [
      { q: 'Câte kg de bagaj pot lua?', a: 'Fiecare pasager are dreptul la 30kg bagaj inclus.' },
      { q: 'De unde se face îmbarcarea?', a: 'Ridicăm pasagerii de la adresa dorită în majoritatea orașelor.' },
      { q: 'Copiii plătesc bilet întreg?', a: 'Copiii sub 3 ani călătoresc gratuit, iar cei între 3-12 ani au reducere.' },
    ],
    color: 'from-rose-500/20 to-pink-500/20',
    borderColor: 'border-rose-500/30',
  },
  mobila: {
    title: 'Transport Mobilă și Mutări România - Europa',
    description: 'Mutări internaționale complete. Transport mobilă, electrocasnice și bunuri personale în toată Europa.',
    longDescription: 'Serviciu complet de mutări internaționale: ambalare profesională, transport sigur și dezambalare la destinație. Ideal pentru mutări complete sau transport piese mari de mobilier.',
    article: `Mutările internaționale sunt procese complexe care necesită mai mult decât simplu transport - necesită planificare meticuloasă, experiență în manipulare și protecție adecvată pentru bunurile dumneavoastră valoroase. Pentru un <a href="https://ofertemutare.ro" target="_blank" rel="noopener" class="text-emerald-400 hover:text-emerald-300 underline">ghid complet despre mutările internaționale</a>, recomandăm și resursele dedicate de pe portalul partener OferteMutare.ro. Platforma Curierul Perfect colaborează exclusiv cu firme specializate în mutări care dețin toate licențele necesare și asigurări complete pentru protecția bunurilor transportate.

Fiecare firmă de mutări din platforma noastră este verificată riguros și trebuie să demonstreze că posedă licență de transport marfă, asigurare CMR pentru marfa transportată, asigurare de răspundere civilă și, foarte important, experiență dovedită în mutări internaționale. Verificăm periodic valabilitatea acestor documente și monitorizăm feedback-ul clienților pentru a menține standarde înalte de calitate.

Protecția bunurilor dumneavoastră începe cu ambalarea profesională. Firmele noastre partenere utilizează materiale de cea mai bună calitate: cutii de carton ondulat cu pereți dubli pentru obiecte grele, folie cu bule de aer pentru protecție împotriva șocurilor, hârtie de împachetat neutră pentru obiecte delicate, pături speciale groase pentru mobilier și benzi de ambalare rezistente. Mobilierul este dezasamblat parțial sau complet după caz, fiecare componentă fiind etichetată pentru reasamblare ușoară la destinație.

Transportul propriu-zis se face cu camioane moderne dotate cu sisteme de suspensie care amortizează șocurile drumului, sisteme de fixare profesionale pentru prevenirea deplasării bunurilor în timpul transportului și, când este necesar, controlul climatului pentru protecția obiectelor sensibile la temperatură sau umiditate. Pentru mutări complete, majoritatea firmelor oferă camion dedicat, ceea ce înseamnă că bunurile dumneavoastră nu sunt mixate cu ale altor clienți și transportul este direct, fără opriri intermediare.

Asigurarea este un aspect crucial al oricărei mutări internaționale. Asigurarea CMR standard acoperă marfa la o valoare de până la 8.33 DST per kilogram, dar pentru mutări care implică bunuri valoroase - mobilier de designer, electronice scumpe, obiecte de artă - recomandăm insistent contractarea unei asigurări suplimentare la valoarea declarată. Firmele noastre pot facilita această asigurare extinsă printr-o primă suplimentară rezonabilă care vă oferă liniște deplină.

Procesul de mutare începe cu o evaluare detaliată, fie la fața locului, fie online prin fotografii și descrieri. Dacă vrei să compari rapid mai multe oferte înainte să te decizi, poți cere o <a href="https://ofertemutare.ro" target="_blank" rel="noopener" class="text-emerald-400 hover:text-emerald-300 underline">estimare gratuită pentru mutarea ta de mobilier</a> și pe portalul partener. Pe baza acestei evaluări, primiți o ofertă detaliată care include volumul estimat în metri cubi, costul transportului, costul materialelor de ambalare, costul forței de muncă și orice servicii suplimentare solicitate. Transparența costurilor este esențială - nu acceptăm în platformă firme care practică taxe ascunse sau modifică prețurile după începerea lucrărilor.

În ziua mutării, echipa sosește la ora stabilită cu toate materialele necesare. Procesul de ambalare durează în funcție de volumul bunurilor - de la câteva ore pentru un apartament mic până la o zi întreagă pentru o casă mare. Echipele noastre sunt instruite să protejeze și proprietatea din care se mută, folosind protecții pentru podele, pereți și uși pentru a preveni zgârieturile sau loviturile în timpul deplasării mobilierului voluminos.

Transportul poate dura de la 2-3 zile pentru destinații apropiate precum Austria sau Ungaria până la 5-7 zile pentru destinații îndepărtate precum Marea Britanie sau țările nordice. Timpul depinde de distanță, trafic, formalități vamale și numărul de șoferi (pentru distanțe mari se folosesc doi șoferi pentru respectarea timpilor de odihnă). Pe tot parcursul transportului, primiți actualizări despre locația încărcăturii.

La destinație, serviciul complet include descărcarea, urcarea bunurilor la etaj (inclusiv cu lift de mobilă pentru etajele superioare când nu există lift în clădire), despachetarea și reasamblarea mobilierului dezasamblat, aranjarea bunurilor în încăperile indicate și colectarea materialelor de ambalare folosite. Unele firme oferă chiar și servicii de curățenie post-mutare.

Partener recomandat: pentru calcule de preț, ghiduri și comparații suplimentare pentru mutările tale interne sau internaționale, vizitează <a href="https://ofertemutare.ro" target="_blank" rel="noopener" class="text-emerald-400 hover:text-emerald-300 underline font-semibold">OferteMutare.ro</a> - portal specializat în oferte de mutări de la firme verificate din România.

Serviciile de depozitare temporară sunt o componentă esențială a mutărilor internaționale moderne. Adesea apar situații în care data eliberării locuinței vechi nu coincide cu data disponibilității noii locuințe - poate că noul apartament este încă în renovare, închirierea începe peste două săptămâni sau așteptați finalizarea formalităților de cumpărare. Firmele noastre partenere oferă depozite securizate cu acces controlat, supraveghere video 24/7, control climatic pentru protecția mobilierului împotriva umidității și sisteme de protecție contra incendiilor. Perioadele de depozitare pot fi flexibile, de la câteva zile până la luni întregi, cu tarife competitive calculate per metru cub și lună.

Mutările parțiale sunt o alternativă populară pentru cei care nu doresc să mute întreaga casă, ci doar câteva piese specifice de mobilier sau bunuri esențiale. Acest serviciu este ideal pentru studenți care își mută bagajul de cazare, persoane care lucrează temporar în străinătate și au nevoie doar de obiecte personale, sau pentru cazurile când o parte din mobilier rămâne în România iar restul se mută. Pentru mutările parțiale folosim camioane mai mici sau servicii de grupaj, ceea ce reduce semnificativ costurile comparativ cu rezervarea unui camion complet. Calculul se face de obicei pe metru cub ocupat în camion.

La final, este important să discutăm despre planificarea optimă în timp. Pentru o mutare reușită, recomandăm începerea pregătirilor cu cel puțin 6-8 săptămâni înainte de data dorită, în special pentru perioade de vârf (mai-septembrie). Acest interval permite obținerea mai multor oferte comparative, planificarea logisticii vamale dacă este cazul, organizarea unui inventar detaliat al bunurilor și pregătirea documentelor pentru ambele țări. Pentru mutările urgente, putem organiza transport în 1-2 săptămâni, dar opțiunile sunt mai limitate și prețurile pot fi mai mari datorită disponibilității reduse. O comunicare deschisă și onestă despre nevoile și constrângerile dumneavoastră de la primul contact ne permite să găsim cea mai bună soluție pentru situația specifică.

După sosirea la destinație, oferim servicii complete de instalare și organizare pentru o tranziție cât mai facilă în noua locuință. Reasamblarea mobilierului dezasamblat este inclusă în serviciul standard de mutări complete, cu echipe specializate care reconstruiesc dulapurile, paturile și bibliotecile în locațiile dorite. Pentru sisteme audio-video complexe, parteneri specializați pot conecta televizoare, sisteme home cinema, console de gaming și echipamente IT, conform cerințelor specifice. Montăm și fixăm oglinzi, tablouri și decorațiuni pe perete, cu măsurare precisă și sistem de prindere adaptat tipului de perete. Pentru bunuri ambalate, oferim despachetare profesională și organizare în dulapuri și rafturi pe categorii și destinații. Materialele de ambalare folosite sunt colectate și reciclate corespunzător, lăsând noua dumneavoastră casă curată și pregătită pentru utilizare imediată.`,
    insurance: [
      { title: 'Asigurare CMR pentru marfă', description: 'Toate firmele de mutări au asigurare CMR valabilă care protejează bunurile transportate conform standardelor internaționale' },
      { title: 'Asigurare la valoare declarată', description: 'Pentru bunuri de valoare mare, oferim posibilitatea asigurării suplimentare la valoarea reală declarată de client' },
      { title: 'Asigurare manipulare și depozitare', description: 'Bunurile sunt asigurate nu doar pe durata transportului, ci și în timpul încărcării, descărcării și depozitării temporare' },
      { title: 'Echipe profesioniste instruite', description: 'Personal specializat în manipularea mobilierului și obiectelor fragile, cu echipament profesional de protecție și transport' },
    ],
    benefits: [
      'Ambalare profesională inclusă',
      'Echipe experimentate de mutări',
      'Asigurare completă pentru bunuri',
      'Camioane dedicate sau grupaj',
      'Dezambalare și montare la destinație',
    ],
    popularRoutes: ['România - UK', 'România - Germania', 'România - Italia', 'România - Franța'],
    faq: [
      { q: 'Oferiți servicii de ambalare?', a: 'Da, echipa noastră poate ambala toate bunurile profesional cu materiale de calitate.' },
      { q: 'Cât durează o mutare internațională?', a: 'În funcție de distanță și volum, între 2-7 zile lucrătoare.' },
      { q: 'Ce se întâmplă dacă se strică ceva?', a: 'Toate transporturile sunt asigurate. Despăgubirea se face în maxim 14 zile.' },
    ],
    color: 'from-emerald-500/20 to-teal-500/20',
    borderColor: 'border-emerald-500/30',
  },
  animale: {
    title: 'Transport Animale de Companie România - Europa',
    description: 'Transport specializat pentru animale de companie. Câini, pisici și alte animale călătoresc în siguranță.',
    longDescription: 'Transport autorizat pentru animale de companie în toată Europa. Vehicule special amenajate, cu climat controlat și îngrijire pe tot parcursul călătoriei.',
    article: `Transportul animalelor de companie peste granițe este o responsabilitate majoră care necesită nu doar vehicule adecvate, ci și cunoștințe specializate, autorizări specifice și o grijă deosebită pentru bunăstarea patrupedelor. Platforma Curierul Perfect colaborează exclusiv cu transportatori autorizați care dețin toate permisele necesare pentru transport animale vii și sunt instruiți în îngrijirea acestora pe parcursul călătoriilor lungi.

Toți transportatorii de animale din platforma noastră dețin autorizație specială pentru transport animale de companie eliberată de Autoritatea Națională Sanitară Veterinară și pentru Siguranța Alimentelor (ANSVSA), asigurare de răspundere civilă care acoperă și transportul animalelor, și cel puțin un însoțitor instruit în îngrijirea animalelor. Verificăm periodic aceste documente și monitorizăm strict respectarea regulamentelor de bunăstare a animalelor.

Vehiculele utilizate pentru transport animale sunt special amenajate cu cuști sau boxe sigure, ventilație adecvată, control al temperaturii (aer condiționat vara, încălzire iarna) și separare între compartimentele pentru animale diferite pentru a preveni stresul. Multe vehicule au și camere de supraveghere care permit monitorizarea constantă a animalelor și transmiterea de actualizări video proprietarilor pe durata călătoriei.

Înainte de orice transport internațional, animalul dumneavoastră trebuie să îndeplinească anumite cerințe legale: trebuie să fie identificat prin microcip conform standardului ISO, să aibă pașaport european pentru animale de companie emis de un veterinar autorizat, să fie vaccinat antirabic cu cel puțin 21 de zile înainte de călătorie (dar nu mai mult de perioada de valabilitate a vaccinului), și să fie tratat împotriva paraziților interni și externi, dacă destinația o cere.

Pentru Marea Britanie și Irlanda de Nord, după Brexit, există cerințe suplimentare: animalul trebuie să aibă titrare de anticorpi antirabici efectuată la minimum 30 de zile după vaccinare și cu minimum 3 luni înainte de călătorie, și declarație de sănătate completată de veterinar cu maxim 10 zile înainte de călătorie. Transportatorii noștri cunosc perfect aceste cerințe și vă pot ghida prin întregul proces de pregătire.

Pe durata transportului, bunăstarea animalului este prioritatea absolută. Se fac pauze regulate la fiecare 4-6 ore pentru plimbare, hrană și apă proaspătă. Animalele sunt menținute la temperatură confortabilă constant - nu prea cald vara, nu prea frig iarna. Pentru călătorii foarte lungi (peste 10 ore), se planifică opriri de noapte în locații sigure unde animalele pot fi plimbate mai mult timp și se pot odihni corespunzător.

Stresul călătoriei poate fi redus semnificativ prin pregătire adecvată. Recomandăm obișnuirea treptată a animalului cu cușca sau boxul în care va călători, cu câteva săptămâni înainte de transport. În ziua călătoriei, este bine ca animalul să fie plimbat și hrănit cu câteva ore înainte, dar nu imediat înainte de plecare pentru a preveni greața în mișcare. Unii proprietari optează pentru calmante prescrise de veterinar, dar acest lucru trebuie discutat în prealabil cu medicul veterinar.

Documentația necesară este verificată atent de transportator înainte de plecare și pregătită pentru controalele vamale. Pentru călătorii în UE, de obicei nu sunt controale foarte stricte, dar pentru UK și alte destinații extra-UE, documentele sunt verificate riguros. Transportatorii noștri experți cunosc procedurile și pot accelera trecerea prin vamă prin pregătirea corectă a documentației.

Costul transportului animalelor variază în funcție de mărimea animalului, distanța parcursă și serviciile suplimentare solicitate (de exemplu, îngrijire specială pentru animale în vârstă sau cu probleme de sănătate). În general, transportul este mai scump decât pentru o persoană din cauza cerințelor speciale și a responsabilității suplimentare, dar siguranța și confortul animalului dumneavoastră merită investiția.

Cerințele specifice variază semnificativ în funcție de specia transportată. Câinii necesită cuști aerisite suficient de mari pentru ca animalul să poată sta în picioare, să se întoarcă confortabil și să se întindă, iar rasele brahicefale (Bulldog, Mops, Boxer) au nevoie de atenție suplimentară din cauza problemelor respiratorii potențiale - climatizarea perfectă a vehiculului este esențială. Pisicile, deși mai mici, suferă deseori de stres mai pronunțat în călătorii lungi, motiv pentru care folosim cuști acoperite parțial cu pătură pentru senzație de siguranță. Pentru animale exotice precum păsări, reptile sau rozătoare, sunt necesare condiții speciale de temperatură și umiditate, plus documente veterinare specifice care atestă proveniența legală și starea de sănătate.

Pregătirea casei la destinație este la fel de importantă ca pregătirea pentru călătorie. Înainte de sosirea animalului, asigurați-vă că noua locuință este sigură: verificați să nu existe substanțe toxice accesibile, plante periculoase pentru animale, sau spații prin care animalul ar putea evada. Pregătiți un colț liniștit cu pătura și jucăriile familiare pentru ca animalul să se adapteze treptat la noul mediu. În primele zile, mențineți o rutină cât mai apropiată de cea anterioară pentru reducerea stresului de adaptare. Identificați un veterinar local de încredere și înregistrați animalul în baza de date locală dacă e necesar. Pentru câini, plimbările scurte și frecvente în noul cartier ajută la familiarizarea cu mirosurile și sunetele zonei.

Pentru proprietarii care călătoresc împreună cu animalul, oferim și opțiunea de transport combinat - pasageri plus animale în același vehicul. Această variantă este preferată de mulți proprietari pentru că oferă companie animalului pe tot parcursul călătoriei, reduce stresul și permite supraveghere directă. Vehiculele utilizate pentru transport combinat au separare clară între zona de pasageri și zona pentru animale, dar permit comunicare vizuală constantă. Prețurile sunt foarte avantajoase comparativ cu transportul separat al pasagerului și animalului, iar experiența este mult mai liniștitoare pentru ambele părți. Pentru zboruri lungi sau călătorii cu trenul, transportul rutier rămâne adesea cea mai blândă opțiune pentru animalele de companie.

Serviciul de îngrijire veterinară pe parcurs este disponibil pentru animalele cu nevoi medicale specifice. Pentru animale cu probleme cardiace, diabet sau alte afecțiuni cronice, putem organiza călătorii cu opriri programate la cabinete veterinare partenere pentru evaluare și administrare de medicație dacă e necesar. Pentru animale bătrâne sau în recuperare după intervenții chirurgicale, asigurăm călătorie cu opriri suplimentare și monitorizare atentă a stării generale. Toate medicamentele prescrise de medicul veterinar curant sunt administrate la orele exacte de către însoțitorii instruiți. Pentru animale anxioase sau cu istoric de stres major în călătorii, există opțiunea de sedare ușoară prescrisă de veterinar, doar după evaluare prealabilă și cu acordul explicit al proprietarului. Vehiculele noastre sunt dotate cu kit complet de prim ajutor pentru animale și avem numere de contact pentru veterinari de urgență de-a lungul întregii rute europene în caz de situații neprevăzute. Animalele dumneavoastră de companie merită cea mai bună îngrijire pe parcursul oricărei călătorii internaționale, iar transportatorii noștri specializați sunt aici pentru a vă oferi liniștea de care aveți nevoie.`,
    insurance: [
      { title: 'Autorizație ANSVSA pentru transport animale', description: 'Toți transportatorii dețin autorizație valabilă de la Autoritatea Sanitară Veterinară pentru transport animale vii' },
      { title: 'Asigurare pentru transport animale', description: 'Asigurare specială care acoperă animalele pe durata transportului împotriva accidentelor și bolilor' },
      { title: 'Personal instruit în îngrijirea animalelor', description: 'Însoțitorii au pregătire în îngrijirea animalelor, recunoașterea semnelor de stres și acordarea primului ajutor' },
      { title: 'Vehicule autorizate și echipate', description: 'Vehicule special amenajate cu control climatic, ventilație și separații pentru siguranța și confortul animalelor' },
    ],
    benefits: [
      'Vehicule special amenajate pentru animale',
      'Climat controlat (AC/încălzire)',
      'Pauze regulate pentru hrană și apă',
      'Personal instruit în îngrijirea animalelor',
      'Documentație completă pentru transport',
    ],
    popularRoutes: ['România - UK', 'România - Germania', 'România - Italia', 'România - Spania'],
    faq: [
      { q: 'Ce documente sunt necesare?', a: 'Pașaport european pentru animale, vaccinări la zi și microcip obligatoriu.' },
      { q: 'Pot călători și eu cu animalul?', a: 'Da, oferim și transport combinat pasageri + animale.' },
      { q: 'Cum este monitorizat animalul?', a: 'Primești actualizări foto și video pe tot parcursul călătoriei.' },
    ],
    color: 'from-pink-500/20 to-rose-500/20',
    borderColor: 'border-pink-500/30',
  },
  platforma: {
    title: 'Transport Auto pe Platformă România - Europa',
    description: 'Transport mașini și vehicule pe platformă. Siguranță maximă pentru autoturisme, motociclete și utilaje.',
    longDescription: 'Transport profesional de vehicule pe platformă în toată Europa. Ideal pentru mașini de lux, vehicule defecte sau utilaje care nu pot circula pe drumuri publice.',
    article: `Transportul auto pe platformă este soluția ideală când trebuie să mutați un vehicul peste distanțe lungi fără a adăuga kilometri la bord, când vehiculul este defect și nu poate circula, sau când doriți protecție maximă pentru o mașină de valoare. Platforma Curierul Perfect lucrează cu transportatori specializați care dețin platforme moderne și toate asigurările necesare pentru protecția completă a vehiculului dumneavoastră.

Fiecare transportator de vehicule din platforma noastră trebuie să demonstreze că posedă licență de transport marfă, platforme în stare tehnică perfectă, asigurare CMR pentru vehiculele transportate și asigurare Casco pentru platforma propriu-zisă. Verificăm periodic starea tehnică a platformelor și respectarea procedurilor de siguranță în fixarea vehiculelor. Siguranța mașinii dumneavoastră este garantată prin multiple straturi de protecție.

Există două tipuri principale de platforme: platforme deschise și platforme închise (carosate). Platformele deschise sunt mai economice și sunt ideale pentru vehicule standard care nu au nevoie de protecție suplimentară împotriva condițiilor meteorologice. Platformele închise oferă protecție completă împotriva ploii, zăpezii, prafului și privirilor curioase, fiind recomandate pentru mașini de lux, mașini istorice sau vehicule cu vopsea sensibilă.

Platformele moderne pot transporta de la un singur vehicul până la 8-10 autoturisme simultan, în funcție de mărimea platformei. Pentru transport individual, mașina dumneavoastră este încărcată și fixată singură pe platformă, beneficiind de atenție exclusivă și risc zero de contact cu alte vehicule. Pentru transport în grupaj, vehiculele sunt încărcate strategic pentru a maximiza spațiul și a preveni orice contact între ele.

Fixarea vehiculului pe platformă este un proces critic care necesită experiență și echipament profesional. Se folosesc chingi de transport certificate cu rezistență mare (minimum 2 tone putere de rupere per chingă), tensionate corespunzător pentru a preveni orice mișcare a vehiculului în timpul transportului, dar fără a pune presiune excesivă pe suspensie. Jantele de aluminiu și cele cromate sunt protejate cu materiale moi pentru a preveni zgârieturile. Vehiculele sportive joase sau mașinile modificate necesită atenție specială la încărcare pentru a nu deteriora spoilerele sau difuzoarele.

Înainte de încărcare, se face o inspecție detaliată a vehiculului împreună cu proprietarul sau reprezentantul acestuia. Se documentează fotografic orice zgârietură, lovitură sau defect existent, kilometrajul este notat, iar documentele vehiculului sunt verificate. Această inspecție inițială este crucială pentru a evita orice dispută ulterioară privind starea vehiculului. La livrare, se repetă inspecția pentru a confirma că vehiculul a fost livrat în aceeași stare în care a fost preluat.

Asigurarea este aspect esențial al transportului auto pe platformă. Asigurarea CMR standard acoperă vehiculul la o valoare de aproximativ 3-4 euro per kilogram, ceea ce pentru o mașină de 1500 kg înseamnă aproximativ 4500-6000 euro. Pentru vehicule de valoare mai mare - mașini de lux, mașini clasice, mașini sport - este absolut necesară contractarea unei asigurări suplimentare la valoarea de piață reală a vehiculului. Această asigurare extinsă se contractează ușor printr-o primă suplimentară calculată ca procent din valoarea declarată.

Transportul internațional de vehicule implică și aspecte vamale și de înmatriculare. Pentru vehicule second-hand transportate definitiv în altă țară, sunt necesare documente specifice: certificat de conformitate (COC), dovada plății taxelor în România, certificat de radiere din evidențele române (dacă e cazul). Transportatorii noștri experimentați vă pot ghida prin aceste formalități și pot asista la pregătirea documentației necesare.

Timpul de transport variază în funcție de distanță și de tipul serviciului ales. Pentru transport dedicat (platforma transportă doar vehiculul dumneavoastră), durata este minimă - de exemplu, 2-3 zile pentru Germania, 4-5 zile pentru UK, 3-4 zile pentru Italia. Pentru transport în grupaj (vehiculul este combinat cu alte vehicule pe aceeași rută), durata poate fi cu 1-2 zile mai mare din cauza încărcărilor și descărcărilor multiple, dar costul este semnificativ redus.

Gama de vehicule pe care le transportăm pe platformă este foarte variată. Autoturismele de toate categoriile, de la citycar-uri mici până la SUV-uri mari și limuzine de lux, constituie majoritatea transporturilor. Motocicletele - de la scutere urbane până la motociclete sport sau touring - necesită fixare specifică cu chingi adaptate la cadrul motocicletei și suport vertical pentru a preveni căderea. Quad-urile, ATV-urile și UTV-urile sunt transportate similar cu autoturismele dar cu atenție la dimensiunile lor mai compacte. Pentru utilaje agricole și industriale - tractoare, excavatoare mici, mașini de tuns iarba profesionale - dispunem de platforme cu capacități de încărcare extinse și echipament adecvat pentru manipulare.

Pregătirea vehiculului înainte de transport contribuie semnificativ la o experiență fără probleme. Nivelul de combustibil ideal este sub un sfert de rezervor - suficient pentru manevrele de încărcare și descărcare, dar nu excesiv (combustibilul în plus adaugă greutate și risc). Bateria trebuie să fie funcțională sau, pentru transporturi lungi, deconectată dacă vehiculul nu va fi folosit câteva săptămâni. Îndepărtați toate obiectele personale și valoroase din habitaclu, inclusiv accesoriile detașabile precum dispozitive GPS, fețele de scaun adaptate sau dotările aftermarket. Verificați și fotografiați starea exterioară pentru documentare comună cu transportatorul, închideți ferm geamurile și activați alarma dacă e cazul. Lăsați cheia de rezervă sau setul complet de chei la transportator dacă este necesar accesul în vehicul la destinație.

Un serviciu apreciat este transportul vehiculelor istorice și de colecție, care necesită expertiză specifică. Aceste mașini cu valoare patrimonială și uneori cu mecanică delicată trebuie tratate cu protocoale stricte: doar platforme închise pentru protecție împotriva intemperiilor, fixare cu chingi acoperite cu materiale moi pentru protecția cromărilor și vopselei originale, încărcare și descărcare cu rampe lungi pentru a evita zgârierea părții inferioare. Pentru aceste transporturi, asigurarea la valoarea declarată este absolut obligatorie și se contractează cu valori care pot ajunge la zeci sau sute de mii de euro. Transportatorii noștri specializați în mașini de colecție au experiență dovedită la transferul către expoziții auto, târguri internaționale sau între colecționari privați.

Pentru flotele auto comerciale și dealerii de mașini, oferim contracte logistice integrate pentru transport regulat al stocurilor între showroom-uri, depozite centrale și clienții finali. Volume mari (10-50 de vehicule pe lună) beneficiază de tarife preferențiale, slot-uri săptămânale rezervate pentru capacitate garantată, raportare detaliată cu KPI logistici (timp mediu de livrare, rate de daune, costuri per vehicul-kilometru). Pentru dealerii importatori, gestionăm și partea de formalități pentru înmatricularea vehiculelor noi - certificat de conformitate, vamă, înmatriculare provizorie. Pentru companiile de leasing, oferim repatrierea vehiculelor returnate din străinătate înapoi în România pentru remarketing, cu inspecție tehnică detaliată la preluare și fotografii complete documentate pentru evaluarea stării vehiculului. Această abordare integrată simplifică operațiunile logistice și reduce semnificativ costurile administrative ale clienților noștri corporativi. Indiferent dacă transportați o singură mașină personală sau zeci de vehicule pentru flotă, platforma Curierul Perfect vă pune în contact cu transportatori auto verificați, asigurați și experimentați pentru rute europene.`,
    insurance: [
      { title: 'Asigurare CMR pentru vehicule transportate', description: 'Toate vehiculele sunt acoperite de asigurare CMR pe durata transportului conform reglementărilor internaționale' },
      { title: 'Asigurare suplimentară la valoare declarată', description: 'Pentru vehicule de valoare mare, oferim asigurare completă la prețul de piață real declarat de proprietar' },
      { title: 'Platforme certificate și verificate', description: 'Toate platformele sunt în stare tehnică perfectă, cu ITP la zi și echipament de fixare certificat' },
      { title: 'Inspecție completă pre și post-transport', description: 'Documentare foto detaliată a stării vehiculului la preluare și livrare pentru protecția ambelor părți' },
    ],
    benefits: [
      'Platforme moderne, închise sau deschise',
      'Fixare profesională cu chingi certificate',
      'Asigurare completă inclusă',
      'Transport ușă-la-ușă',
      'Documentație vamală completă',
    ],
    popularRoutes: ['România - UK', 'România - Germania', 'România - Italia', 'România - Olanda'],
    faq: [
      { q: 'Transportați și mașini defecte?', a: 'Da, transportăm vehicule care nu pot circula, inclusiv accidentate.' },
      { q: 'Mașina este asigurată pe durata transportului?', a: 'Da, toate vehiculele sunt asigurate la valoarea declarată.' },
      { q: 'Cât durează transportul?', a: 'În funcție de destinație, între 2-5 zile pentru majoritatea țărilor europene.' },
    ],
    color: 'from-red-500/20 to-orange-500/20',
    borderColor: 'border-red-500/30',
  },
  tractari: {
    title: 'Tractări Auto și Asistență Rutieră Europa',
    description: 'Servicii de tractare auto și asistență rutieră în toată Europa. Disponibil 24/7 pentru urgențe.',
    longDescription: 'Asistență rutieră și tractări auto oriunde în Europa. Echipe disponibile non-stop pentru pană, accident sau orice problemă tehnică.',
    article: `Problemele tehnice ale vehiculelor nu respectă programul de lucru și pot apărea oricând, în cele mai neașteptate locații. Serviciul nostru de tractări auto și asistență rutieră în toată Europa este disponibil 24 de ore din 24, 7 zile din 7, inclusiv în weekend-uri și sărbători legale. Platforma Curierul Perfect colaborează cu operatori specializați în asistență rutieră care dețin toate autorizațiile necesare și echipamentul modern pentru intervenții rapide și sigure.

Toți operatorii de tractări din platforma noastră trebuie să demonstreze că posedă licență de transport mărfuri (necesară pentru tractări), platforme sau targi de tractare certificate tehnic, asigurare RCA și Casco pentru vehiculele de intervenție, și asigurare CMR care acoperă vehiculele tractate. Echipajele trebuie să fie instruite în tehnici de tractare sigură și să cunoască procedurile specifice pentru diferite tipuri de vehicule - de la mașini mici până la dube de 3.5 tone.

Echipamentul utilizat include platforme moderne cu sistem hidraulic de încărcare, targi cu braț telescopic pentru tractări simple, cricuri și elevația pneumatice pentru ridicarea vehiculelor avariate, și echipament de depanare pentru rezolvarea problemelor minore la fața locului. Multe echipaje sunt dotate și cu sisteme de diagnosticare electronică care permit identificarea rapidă a problemei și estimarea corectă a situației.

Timpii de intervenție depind de locație și trafic. În zonele urbane mari precum București, Cluj, Timișoara, sau în orașe europene importante, echipajul poate ajunge în 30-60 de minute de la apel. În zonele rurale sau pe autostrăzi în afara orelor de vârf, timpul poate crește la 1-2 ore. Pentru urgențe critice - accidente cu persoane blocate în vehicul - prioritizăm intervenția și colaborăm cu serviciile de urgență pentru asistență imediată.

Primul pas la sosirea echipajului este evaluarea situației. Mecanicul verifică vehiculul pentru a determina dacă problema poate fi rezolvată la fața locului sau este necesară tractarea la un service. Multe probleme comune - baterie descărcată, roată spartă, cheia blocată în contact, combustibil terminat - pot fi rezolvate rapid pe loc. Pentru baterie, avem jump-start și încărcătoare rapide. Pentru roți, înlocuim cu roata de rezervă dacă este funcțională. Pentru combustibil, unele echipaje au rezerve mici de motorină sau benzină.

Când tractarea este inevitabilă, procesul este executat profesional pentru a preveni orice daună suplimentară vehiculului. Mașinile cu tracțiune integrală sau cutie automată necesită atenție specială - ideally se tractează pe platformă pentru a evita deteriorarea transmisiei. Vehiculele sportive joase necesită folosirea unor plăci speciale de încărcare pentru a nu deteriora bara față sau difuzorul. Înainte de tractare, se documentează fotografic starea vehiculului și se notează kilometrajul.

Destinația tractării este la alegerea clientului: cel mai apropiat service autorizat pentru marca respectivă, service-ul personal de încredere, locuința sau orice altă adresă indicată. Pentru mașini sub garanție, recomandăm întotdeauna tractarea la service autorizat pentru a nu pierde garanția. În cazul accidentelor, tractarea se face de obicei la parcarea indicată de poliție sau compania de asigurări până la evaluarea daunelor.

Pentru români în deplasare în Europa, serviciul nostru acoperă toate țările europene importante. Avem parteneri în UK, Germania, Franța, Italia, Spania și alte destinații frecvente. Echipajele vorbesc de obicei limba locală, dar pot comunica și în română sau engleză pentru a facilita înțelegerea cu clienții români. Cunosc specificul local - ce documente sunt necesare, care sunt procedurile pentru accidente, unde sunt service-urile de încredere.

Costul serviciului variază în funcție de distanța tractării, tipul vehiculului și momentul intervenției (noapte și weekend-uri pot avea tarife majorate). Pe platforma noastră, prețurile sunt transparente - operatorul comunică tariful înainte de intervenție, fără surprize. Multe polițe de asigurare Casco includ asistență rutieră gratuită sau cu franșiză redusă - verificați condițiile poliței dumneavoastră înainte de a apela la servicii externe.

Tipurile de urgențe pe care le gestionăm acoperă întreg spectrul situațiilor neprevăzute pe drum. Pana de combustibil este una dintre cele mai frecvente solicitări - aducem suficient combustibil pentru a ajunge la prima benzinărie, cu o mică taxă pentru deservire. Bateria descărcată din cauza farurilor lăsate aprinse, temperaturilor scăzute sau vechimii bateriei se rezolvă prin jump-start sau înlocuire la fața locului cu baterie nouă din stocul echipajului. Roata spartă sau pana de cauciuc se rezolvă prin schimbare cu roata de rezervă (dacă există și e funcțională) sau prin tractare la primul service. Probleme mai serioase - supraîncălzire motor, defecțiuni la transmisie, defecțiuni electrice majore - necesită evaluare la fața locului și de obicei tractare la service specializat pentru diagnostic complet.

În așteptarea echipajului de intervenție, există câteva acțiuni esențiale pentru siguranța dumneavoastră și a celorlalți participanți la trafic. Activați imediat semnalizarea de avarie indiferent de locația opririi. Plasați triunghiul reflectorizant la distanța corespunzătoare în spatele vehiculului - 50 de metri pe șosele extraurbane normale, 100 de metri pe autostrăzi. Îmbrăcați vestă reflectorizantă obligatoriu înainte de a coborî din vehicul, în special pe timpul nopții sau în condiții de vizibilitate redusă. Dacă opriți pe autostradă, evacuați pasagerii pe partea opusă circulației, în spatele parapetului de protecție, niciodată pe banda de urgență sau în vehicul. Pentru opriri în zone izolate pe timp de noapte, încuiați ușile și păstrați telefonul mobil la îndemână pentru comunicare cu echipajul.

Pentru companiile care operează flote de vehicule, oferim contracte de asistență rutieră dedicate cu tarife preferențiale, prioritate la intervenție și manager dedicat de cont. Aceste contracte includ acoperire pentru toate vehiculele flotei pe teritoriul Europei, intervenție garantată în maximum 90 de minute în zonele urbane majore, raportare lunară a intervențiilor pentru analiza costurilor și identificarea pattern-urilor de defecțiuni recurente la anumite vehicule. Pentru transportatori profesioniști de marfă sau persoane, această asistență dedicată poate reduce semnificativ timpul de oprire a vehiculelor și impactul financiar al defecțiunilor neașteptate. Discutați cu echipa noastră pentru a obține o ofertă personalizată în funcție de mărimea și specificul flotei.

Aspecte juridice și de asigurare merită clarificate înainte de orice intervenție. Pentru accidente cu daune materiale importante sau cu vătămări corporale, primul apel trebuie făcut la 112 (în UE) sau la numerele de urgență locale, nu la serviciul de tractare. Poliția trebuie să întocmească constatarea oficială înainte ca vehiculul să fie mutat de la locul accidentului - documentul poliției este esențial pentru claim-urile de asigurare ulterioare. După constatare, dacă vehiculul nu poate circula, atunci se contactează tractarea pentru evacuare la parcarea indicată de autorități. Pentru pene mecanice fără implicarea altor părți, situația este mai simplă - se contactează direct serviciul de tractare. Pentru rezidenții români care călătoresc cu mașina personală în străinătate, recomandăm verificarea atentă a poliței RCA și Casco pentru acoperirea internațională, plus contractarea unei cartonașe verzi (Green Card) valabilă pentru toate țările tranzitate. Astfel, în caz de incident, costurile sunt acoperite și procesul de despăgubire este simplificat.`,
    insurance: [
      { title: 'Licență de transport și asistență rutieră', description: 'Toți operatorii dețin licențele necesare pentru prestarea serviciilor de tractare și asistență rutieră autorizată' },
      { title: 'Asigurare pentru vehicule tractate', description: 'Asigurare CMR care acoperă vehiculul tractat împotriva daunelor care pot apărea în timpul tractării' },
      { title: 'Echipament certificat și verificat', description: 'Platforme și targi cu ITP la zi, verificate tehnic și echipate corespunzător pentru siguranță maximă' },
      { title: 'Personal instruit în tehnici de tractare', description: 'Echipaje cu experiență în tractarea diferitelor tipuri de vehicule, de la citycar-uri până la dube de 3.5t' },
    ],
    benefits: [
      'Disponibil 24/7, inclusiv sărbători',
      'Intervenție rapidă (sub 60 min în zone urbane)',
      'Platforme și utilaje pentru orice vehicul',
      'Depanare la fața locului când e posibil',
      'Acoperire în toată Europa',
    ],
    popularRoutes: ['Oriunde în UK', 'Oriunde în Germania', 'Oriunde în Italia', 'Oriunde în România'],
    faq: [
      { q: 'Cât durează până ajunge echipa?', a: 'În zone urbane, sub 60 de minute. În zone rurale, sub 2 ore.' },
      { q: 'Tractați și vehicule grele?', a: 'Da, avem echipamente pentru autoturisme, dube și vehicule până la 3.5t.' },
      { q: 'Ce se întâmplă dacă nu poate fi reparat?', a: 'Transportăm vehiculul la cel mai apropiat service sau la destinația dorită.' },
    ],
    color: 'from-orange-500/20 to-amber-500/20',
    borderColor: 'border-orange-500/30',
  },
  electronice: {
    title: 'Transport Electronice și Electrocasnice Europa',
    description: 'Transport sigur pentru TV, electrocasnice și echipamente electronice fragile.',
    longDescription: 'Serviciu specializat pentru transport echipamente electronice și electrocasnice. Ambalare profesională și manipulare cu grijă pentru a preveni deteriorarea.',
    article: `Echipamentele electronice și electrocasnicele sunt printre cele mai sensibile bunuri la transport, necesitând atenție deosebită la ambalare, manipulare și asigurarea condițiilor optime pe durata călătoriei. Platforma Curierul Perfect colaborează cu transportatori experimentați în manipularea electronicelor care înțeleg vulnerabilitatea acestor produse și aplică protocoale stricte de protecție.

Toți transportatorii specializați în electronice din platforma noastră dețin licență de transport marfă, asigurare CMR cu acoperire adecvată pentru bunuri fragile și de valoare, experiență dovedită în transportul electronicelor (confirmată prin recenzii pozitive), și în multe cazuri, vehicule echipate cu suspensie pneumatică sau alte sisteme de amortizare superioară pentru reducerea vibrațiilor. Verificăm regulat feedback-ul clienților și menținem în platformă doar transportatorii cu rate de livrare intactă de minimum 98%.

Ambalarea corectă este absolut esențială pentru protecția electronicelor. Ideal, echipamentele ar trebui ambalate în cutiile originale care au fost proiectate specific pentru protecția acelui produs. Dacă cutia originală nu mai este disponibilă, transportatorii noștri folosesc cutii de carton ondulat cu pereți dubli sau tripli, spumă de polietilenă expandată tăiată pe măsură pentru fiecare produs, folie cu bule de aer de 20-30mm pentru protecție suplimentară, și chips-uri de polistiren pentru umplerea spațiilor goale.

Pentru televizoare și monitoare, protecția ecranului este critică. Se folosesc panouri de carton rigid sau spumă densă care acoperă complet suprafața ecranului, apoi întregul aparat este învelit în folie cu bule și așezat vertical în cutie (niciodată culcat pentru a evita presiunea pe ecran). Pentru televizoare mari de peste 50 inch, se recomandă folosirea lăzilor din lemn custom-făcute care oferă protecție maximă. Colțurile sunt întărite suplimentar cu bucăți de spumă densă sau profile de protecție din carton.

Echipamentele cu componente mobile - imprimante, console de gaming, laptopuri - necesită pregătire suplimentară. Părțile mobile trebuie fixate sau blocate în poziție de transport dacă există această opțiune. Cartușele de cerneală sau toner trebuie scoase din imprimante pentru a preveni scurgerile. Hard disk-urile externe și alte dispozitive de stocare sensibile trebuie ambalate separat în materiale antistatic pentru protecție împotriva electricității statice și șocurilor mecanice.

Frigiderele și congelatoarele necesită pregătire specială înainte de transport. Trebuie decongelate complet și uscate minimum 24 de ore înainte de transport pentru a preveni formarea mucegaiului. Se transportă vertical sau cu o înclinare maximă de 30 de grade pentru a proteja circuitul frigorific. După transport, trebuie lăsate să stea vertical minimum 4-6 ore înainte de a fi repornite pentru ca fluidul frigorific să revină în poziția corectă.

Mașinile de spălat și uscătoarele trebuie să aibă tamburul blocat cu șuruburile de transport (dacă au fost păstrate) sau cu perne groase pentru a preveni mișcarea în timpul transportului, care poate deteriora suspensiile și rulmenții. Furtunurile trebuie deconectate și golite de apă. Ușa trebuie fie închisă cu bandă adezivă puternică, fie deschisă și fixată pentru a preveni închiderea bruscă care ar putea deteriora balamalele.

Transportul propriu-zis se face în vehicule cu suspensie adecvată, preferabil climatizate pentru a evita condensul (variațiile mari de temperatură pot deteriora electronicele). Bunurile sunt fixate solid pentru a preveni deplasarea în timpul frânării sau la viraje. Se evită suprapunerea obiectelor grele peste electronice. Pentru transport pe distanțe lungi, se preferă rutele cu drumuri bune, evitându-se pe cât posibil drumurile de țară neasfaltate care produc vibrații excesive.

Asigurarea este extrem de importantă pentru electronicele de valoare. Asigurarea CMR standard acoperă la aproximativ 3-4 euro per kilogram, ceea ce pentru un televizor OLED de 20kg înseamnă doar 60-80 euro - mult sub valoarea reală. Pentru echipamente scumpe - televizoare 4K/8K, sisteme audio high-end, echipamente IT profesionale - recomandăm insistent asigurare suplimentară la valoarea reală de piață. Această asigurare extinsă se contractează printr-o primă mică (de obicei 1-2% din valoarea asigurată) și vă oferă liniște deplină.

La livrare, este esențial să inspectați ambalajul înainte de semnarea documentelor de recepție. Dacă cutia prezintă deteriorări vizibile - strivire, găuri, pete de umiditate - notați aceste daune pe documentul de livrare și fotografiați. Despachetați echipamentul în prezența curierului dacă este posibil. Testați funcționarea de bază chiar dacă totul pare intact exterior - porniți televizorul, verificați ecranul pentru pixeli morți sau crăpături, testați porturile. Dacă descoperiți defecte, refuzați recepția sau notați-le clar pe documentul de livrare pentru a putea face claim de asigurare.

Categoriile speciale de echipamente electronice necesită protocoale dedicate de manipulare. Serverele și echipamentele IT profesionale - rack-uri, switch-uri de rețea, sisteme storage - au cerințe stricte: poziție verticală obligatorie pentru hard drive-uri, protecție anti-statică pentru componente, transport în vehicule cu suspensie pneumatică pentru minimizarea vibrațiilor care pot afecta discurile mecanice. Imprimantele 3D și echipamentele de fabricație digitală au axe de mișcare precise care necesită blocare specifică înainte de transport pentru a preveni dezalinierea care ar afecta calitatea printurilor ulterioare. Instrumentele medicale și echipamentele de laborator - microscoape, centrifuge, dispozitive de diagnostic - sunt extrem de calibrate și deseori necesită transport cu temperatură controlată plus documente de origine pentru reinstalare și recalibrare la destinație.

Asigurarea specifică pentru bunuri high-tech merită o discuție separată. Pentru echipamente individuale cu valoare peste 5000 euro, recomandăm asigurare all-risk extinsă care acoperă nu doar daunele mecanice din transport, ci și pierderea totală în caz de furt sau accident grav, daunele cauzate de variații climatice (umiditate, condens) și chiar pierderile financiare indirecte cauzate de întârzieri (de exemplu, pentru echipamente de producție care opresc activitatea unei firme). Costul acestei asigurări extinse este de obicei 0.5-2% din valoarea declarată și se contractează ușor împreună cu transportul, oferind liniște deplină pentru bunuri de valoare semnificativă.

Un aspect important este și managementul deșeurilor electronice rezultate din mutare sau reorganizare. Multe firme partenere oferă servicii combinate de transport plus colectare a echipamentelor vechi pentru reciclare conform Directivei DEEE. Aceasta este o soluție eficientă pentru companiile care înlocuiesc parcul IT sau pentru persoanele fizice care își mută echipamentele noi și doresc să scape responsabil de cele vechi. Documentele de predare către o firmă autorizată de reciclare sunt importante pentru conformitatea legală și pentru certificarea că datele de pe vechile dispozitive de stocare au fost distruse corespunzător - aspect critic pentru protecția datelor personale și a informațiilor confidențiale corporative.

Pentru companii și instituții care relocă birouri întregi cu echipamente IT complexe, oferim servicii integrate de planificare și execuție a relocării IT. Echipa noastră de specialiști IT colaborează cu departamentul vostru tehnic pentru un audit complet al echipamentelor de mutat, etichetarea individuală a fiecărui dispozitiv pentru tracking, deconectarea ordonată cu documentarea cablajelor și conexiunilor pentru reconfigurarea identică la destinație. Transportul se face în vehicule cu suspensie pneumatică pentru protecția maximă a serverelor și echipamentelor sensibile. La destinație, reinstalarea include conectarea cablajelor exact ca înainte, testarea funcționării fiecărui echipament, conectarea la rețea și verificarea performanței. Pentru sisteme critice care nu pot fi opririte mai mult de câteva ore, planificăm migrarea în weekend sau pe timp de noapte, cu echipe extinse care lucrează în ture pentru a minimiza downtime-ul operațional. Pentru clienții care doresc backup complet înainte de mutare, oferim și servicii de imaging al sistemelor și stocare temporară în cloud sau pe suporturi externe sigure. Cu Curierul Perfect, electronica și echipamentele IT ajung la destinație în siguranță deplină, gata de utilizare, fără surprize neplăcute și cu garanția unui serviciu profesionist de la preluare până la livrare.`,
    insurance: [
      { title: 'Asigurare CMR pentru bunuri fragile', description: 'Transport acoperit de asigurare CMR cu atenție specială pentru bunuri electronice fragile și valoroase' },
      { title: 'Asigurare extinsă disponibilă', description: 'Pentru echipamente scumpe, oferim asigurare suplimentară la valoarea de piață reală declarată' },
      { title: 'Manipulare specializată', description: 'Personal instruit specific în manipularea corectă a electronicelor și tehnici de ambalare profesională' },
      { title: 'Vehicule cu suspensie adecvată', description: 'Transport în vehicule cu suspensie modernă care minimizează vibrațiile și șocurile pe drum' },
    ],
    benefits: [
      'Ambalare specială pentru electronice',
      'Manipulare cu grijă extremă',
      'Asigurare completă',
      'Transport climatizat',
      'Verificare la livrare',
    ],
    popularRoutes: ['România - UK', 'România - Germania', 'România - Italia', 'România - Spania'],
    faq: [
      { q: 'Cum sunt ambalate electronicele?', a: 'Folosim spumă antișoc, folie cu bule și cutii rigide speciale.' },
      { q: 'Ce se întâmplă dacă ajunge stricat?', a: 'Asigurarea acoperă valoarea declarată, despăgubire în maxim 7 zile.' },
      { q: 'Transportați și electronice second-hand?', a: 'Da, transportăm orice echipament electronic, nou sau folosit.' },
    ],
    color: 'from-purple-500/20 to-violet-500/20',
    borderColor: 'border-purple-500/30',
  },
  plicuri: {
    title: 'Transport Plicuri și Documente Europa',
    description: 'Curierat rapid pentru documente importante. Livrare expresă în 24-48 ore în toată Europa.',
    longDescription: 'Serviciu de curierat expres pentru documente și plicuri. Ideal pentru acte importante, contracte sau documente care necesită semnătură.',
    article: `Documentele importante - contracte, acte notariale, documente legale, certificate, pașapoarte - necesită un serviciu de curierat rapid, sigur și de încredere. Platforma Curierul Perfect colaborează cu curieri profesioniști specializați în transport documente care înțeleg importanța confidențialității, rapidității și respectării termenelor strânse pentru livrare.

Toți curierii de documente din platforma noastră dețin licență de curierat rapid, asigurare de răspundere civilă care acoperă și pierderea sau deteriorarea documentelor, cazier judiciar curat (verificat periodic pentru siguranța clienților), și experiență în manipularea corespondenței confidențiale. Pentru documente cu valoare declarată mare sau de importanță critică, mulți curieri oferă și asigurare suplimentară specifică pentru documente valoroase.

Serviciul de curierat expres se diferențiază fundamental de poșta tradițională prin viteză, siguranță și responsabilitate personală. În timp ce un plic trimis prin poștă poate dura 5-7 zile și trece prin multiple puncte de sortare cu risc de pierdere, curierul nostru preia plicul personal de la dumneavoastră și îl livrează direct destinatarului, în 24-48 ore pentru majoritatea destinațiilor europene. Fiecare plic este tracked individual și știți exact unde se află în fiecare moment.

Timpul de livrare depinde de distanță și serviciul ales. Pentru serviciul express premium, livrarea în 24 ore este posibilă pentru majoritatea capitalelor europene - București către Londra, Viena, Berlin, Budapesta. Pentru serviciul standard express, livrarea în 48 ore acoperă practic întreaga Europă, inclusiv destinații mai îndepărtate precum Lisabona, Madrid, Helsinki sau Atena. Pentru urgențe absolute, unii curieri oferă serviciu same-day pentru curse în aceeași țară sau la distanțe scurte.

Confidențialitatea este garantată prin multiple măsuri de securitate. Plicurile sunt sigilate în prezența clientului și orice semn de deschidere ar fi imediat vizibil. Curierii sunt instruiți să nu dezvăluie conținutul și să nu deschidă plicurile în nicio circumstanță. Pentru documente extrem de sensibile - contracte importante, acte care conțin date personale conform GDPR - mulți curieri folosesc plicuri securizate speciale cu mai multe straturi de protecție și sigilii evidente.

Procesul de ridicare este flexibil și adaptat nevoilor clientului. Puteți programa ridicarea pentru un moment specific - dimineață, după-amiază, seară - sau puteți solicita ridicare imediată pentru urgențe (de obicei în 1-2 ore în zonele urbane). Curierul vine la adresa indicată, preia plicul, verifică adresa de livrare și datele de contact ale destinatarului, și vă furnizează un număr de tracking unic pentru monitorizare.

Tracking-ul în timp real vă permite să urmăriți progresul livrării pas cu pas. Vedeți când plicul a fost preluat, când a fost preluat de curierul internațional (dacă e cazul), când a trecut frontiera, când a ajuns în orașul de destinație și când a fost livrat final. La livrare, primiți notificare instant prin SMS și email, inclusiv semnătura digitalizată a destinatarului sau fotografia confirmării de recepție.

Pentru documente care necesită semnătură la primire sau proof of delivery, curierii oferă serviciu cu confirmare obligatorie. Destinatarul trebuie să semneze personal și să prezinte un act de identitate pentru confirmare. În cazul lipsei destinatarului, se fac de obicei 2-3 încercări de livrare la intervale diferite, sau se livrează la vecinul de încredere indicat de client, sau se păstrează la sediul curierului pentru ridicare personală.

Documentele importante trebuie ambalate corect chiar dacă par rezistente. Recomandăm folosirea plicurilor cu bule pentru protecție suplimentară, învelirea în folie plastic dacă există risc de umezeală, și folosirea plicurilor rigide pentru documente care nu trebuie îndoite (certificate originale, diplome). Pentru volume mari de documente sau dosare, se folosesc cutii rigide de dimensiuni adecvate cu materiale de protecție.

Costul serviciului de curierat expres variază în funcție de greutate, distanță și viteza de livrare dorită. Un plic standard sub 500g către o capitală europeană costă de obicei între 25-50 euro pentru livrare în 48h și 50-80 euro pentru express 24h. Deși pare scump comparativ cu poșta, valoarea documentelor transportate și importanța termenelor justifică investiția. Pentru firme care trimit frecvent documente, mulți curieri oferă tarife preferențiale sau contracte corporative cu reduceri substanțiale.

Serviciile dedicate pentru firme reprezintă un segment important al activității noastre. Avocații și notarii folosesc frecvent platforma pentru trimiterea contractelor originale către clienți internaționali, acte de proprietate pentru tranzacții imobiliare transfrontaliere sau dosare juridice care trebuie depuse la termene stricte la instanțe din alte țări. Companiile de import-export trimit regulat documente vamale, certificate de origine și facturi originale care însoțesc transporturile de marfă. Firmele financiare și bancare expediază contracte semnate, ordine de transfer originale sau documente conforme cu cerințele de reglementare. Pentru toate aceste cazuri, oferim contracte cadru cu tarife reduse pentru volume mari, facturare lunară consolidată, prioritate la programare și manager dedicat de cont care înțelege specificul activității dumneavoastră.

Reglementările pentru documentele specifice trebuie cunoscute pentru a evita probleme legale sau întârzieri. Actele notariale apostilate sau supralegalizate au cerințe stricte privind integritatea sigiliului și a documentului - orice deteriorare poate invalida documentul, motiv pentru care folosim plicuri rigide speciale și protocol fără îndoiri. Documentele cu semnătură digitală au de obicei și versiune fizică care trebuie să ajungă intactă pentru anumite proceduri legale. Pentru documente conținând date personale - copii după acte de identitate, dosare medicale, fișe de personal - aplicăm protocoale GDPR stricte: confirmare obligatorie a destinatarului prin act de identitate, înregistrarea livrării într-un registru securizat și opțiunea de retragere a documentelor în caz de nelivrare în 48h.

Pentru documente cu valoare excepțional de mare sau importanță critică, oferim serviciul de curierat personal dedicat. În această variantă, un curier specializat preia documentul și călătorește cu el ca bagaj de mână cu avionul către destinație, fără a îl preda altor curieri intermediari. Acest serviciu este folosit pentru documente extrem de sensibile cum ar fi contracte de fuziuni și achiziții cu valori de milioane de euro, manuscrise originale, opere de artă pe hârtie sau documente diplomatice. Costul este semnificativ mai mare (de obicei câteva sute până la mii de euro) dar oferă siguranță maximă, livrare în câteva ore în loc de zile și control total al lanțului de custodie. Pentru acest tip de servicii speciale, contactați-ne direct pentru o ofertă personalizată.

Tracking-ul avansat și transparența completă reprezintă fundamentul încrederii în serviciile noastre de curierat. Fiecare plic primește un cod unic de tracking la momentul preluării, accesibil 24/7 prin link securizat trimis pe email și SMS atât expeditorului cât și destinatarului. Sistemul afișează în timp real fiecare scanare a coletului - preluare de la origine, sortare în centrul logistic, încărcare pe vehicul, trecere prin punct de control vamal (dacă e cazul), livrare la destinație, plus semnătura digitalizată la primire. Pentru clienții corporativi, oferim dashboard centralizat pentru monitorizarea tuturor expedierilor active, cu statistici lunare, KPI-uri de performanță (rate de livrare la timp, daune, timp mediu de tranzit per rută), și alertare automată pentru anomalii. Departamentul nostru de customer service este disponibil în limba română pentru orice clarificare sau intervenție urgentă, cu timp de răspuns sub 15 minute în orele de program. Această combinație de tehnologie modernă și serviciu personalizat în limba română face din platforma noastră alegerea preferată pentru profesioniștii și companiile care nu acceptă compromisuri privind livrarea documentelor critice. Trimite plicul sau documentele tale importante prin Curierul Perfect și beneficiază de viteză, siguranță, tracking complet și prețuri transparente, totul printr-o platformă intuitivă care îți pune la dispoziție mai multe oferte în doar câteva minute.`,
    insurance: [
      { title: 'Licență de curierat rapid valabilă', description: 'Toți curierii dețin licență de curierat rapid autorizată pentru transport documente și colete mici' },
      { title: 'Asigurare pentru documente', description: 'Asigurare de răspundere care acoperă pierderea sau deteriorarea documentelor transportate' },
      { title: 'Confidențialitate garantată', description: 'Curieri cu cazier curat, instruiți în manipularea confidențială a documentelor sensibile' },
      { title: 'Tracking și confirmare livrare', description: 'Sistem de tracking în timp real și confirmare de primire cu semnătură digitală la livrare' },
    ],
    benefits: [
      'Livrare expresă în 24-48 ore',
      'Tracking în timp real',
      'Confirmare de primire',
      'Manipulare confidențială',
      'Ridicare de la adresă',
    ],
    popularRoutes: ['România - UK', 'România - Germania', 'România - Italia', 'România - Spania'],
    faq: [
      { q: 'Cât de repede ajunge un plic?', a: 'Livrare expresă în 24-48 ore pentru majoritatea destinațiilor europene.' },
      { q: 'Primesc confirmare de livrare?', a: 'Da, primești notificare instant când documentul a fost livrat.' },
      { q: 'Este confidențial conținutul?', a: 'Absolut. Nu deschidem și nu inspectăm conținutul plicurilor.' },
    ],
    color: 'from-yellow-500/20 to-amber-500/20',
    borderColor: 'border-yellow-500/30',
  },
  paleti: {
    title: 'Transport Paleți și Marfă Paletizată Europa',
    description: 'Transport marfă paletizată în toată Europa. Soluții flexibile pentru afaceri și particulari.',
    longDescription: 'Serviciu profesional de transport paleți pentru business și persoane fizice. De la un singur palet până la camioane complete.',
    article: `Transportul de marfă paletizată reprezintă coloana vertebrală a comerțului european, oferind o metodă standardizată, eficientă și sigură de a muta cantități mari de produse între țări. Platforma Curierul Perfect conectează afaceri și particulari cu transportatori profesioniști care oferă soluții flexibile de la un singur palet până la camioane complete de marfă.

Toți transportatorii de paleți din platforma noastră dețin licență de transport marfă internațional, asigurare CMR valabilă pentru întreaga Europă, camioane moderne echipate cu sisteme de fixare profesionale (chingi, bare de fixare, plase de protecție), și experiență în manipularea diferitelor tipuri de marfă - de la produse alimentare care necesită temperatură controlată până la bunuri fragile care cer atenție specială.

Paletul european standard (EUR-palet sau EPAL) are dimensiunile de 120cm x 80cm și poate suporta în mod sigur până la 1500kg de greutate statică sau 1000kg în timpul transportului. Înălțimea maximă recomandată a mărfii pe palet este de 120-150cm, astfel încât paletul complet să nu depășească 180cm înălțime totală. Această standardizare permite utilizarea eficientă a spațiului în camioane și facilitează manipularea cu stivuitoare și transpalete în depozite și puncte de livrare.

Pentru afaceri care expediază regulat, înțelegerea capacității unui camion este esențială pentru optimizarea costurilor. Un camion standard tip curtain-side (cu prelată laterală) poate încărca 33 de paleți EUR pe un nivel sau până la 66 de paleți dacă se folosește încărcare pe două niveluri (pentru marfă ușoară care permite suprapunerea). Un camion frigorific are capacitate ușor redusă din cauza izolației - aproximativ 30 de paleți. Mega-trailere (cu înălțime mărită) pot încărca 100 de paleți sau mai mult.

Serviciul de grupaj (LTL - Less Than Truckload) este ideal când aveți doar câțiva paleți și nu justifică costul unui camion complet. Palețiiau dumneavoastră sunt combinați cu ai altor clienți pe aceeași rută, reducând semnificativ costul per palet. Dezavantajul este timpul ușor mai lung de livrare din cauza opririlor multiple pentru încărcări și descărcări. De obicei, grupajul adaugă 1-2 zile față de transportul dedicat, dar costă cu 40-60% mai puțin.

Transportul dedicat (FTL - Full Truckload) este recomandat când aveți cel puțin 15-20 de paleți sau când viteza și siguranța sunt prioritare. Camionul este rezervat exclusiv pentru marfa dumneavoastră, nu face opriri intermediate, și ajunge mai rapid la destinație. Pentru marfă sensibilă, valoroasă sau care necesită condiții speciale (temperatură, umiditate), transportul dedicat este singura opțiune recomandată.

Ambalarea și paletizarea corectă sunt esențiale pentru protecția mărfii în timpul transportului. Cutiile trebuie aranjate stable pe palet, preferabil în straturi uniforme care se leagă între ele. Folosiți folie stretch pentru a ține cutiile unite și a preveni deplasarea. Pentru paleți care vor fi suprapuși, puneți un top-cap (placă de carton groasă) deasupra ultimului strat de cutii pentru distribuirea uniformă a greutății. Colțurile paletului trebuie protejate cu profile din carton sau plastic pentru a preveni deteriorarea de către chingile de fixare.

Mărfurile care necesită temperatură controlată - produse alimentare, medicamente, produse chimice sensibile - trebuie transportate în camioane frigorifice sau izoterme. Transportatorii noștri specializați în cargo refrigerat mențin temperatura constantă între -25°C și +25°C, cu monitorizare continuă și alarme în caz de abateri. Pentru produse farmaceutice, se furnizează rapoarte de temperatură validate GDP (Good Distribution Practice) pentru conformitatea regulatorie.

Documentația pentru transport internațional de paleți include: factură comercială sau pro-forma (pentru vamă), packing list detaliat cu conținutul fiecărui palet, CMR (document de transport internațional), și certificat de origine dacă este necesar. Pentru produse alimentare se adaugă certificate sanitare-veterinare, pentru produse reglementate pot fi necesare licențe speciale. Transportatorii experimentați vă pot asista la pregătirea tuturor documentelor necesare pentru trecerea rapidă prin vamă.

Livrarea la destinație poate fi făcută la rampă (dock delivery) sau la sol (kerbside delivery). Livrarea la rampă presupune că destinatarul are rampă de încărcare și stivuitor pentru descărcare. Livrarea la sol înseamnă că camionul descarcă palețiiîn stradă folosind lift hidraulic (tail-lift), dar destinatarul trebuie să aibă transpalet pentru deplasarea paletțiilor. Dacă destinatarul nu are echipament, unii transportatori oferă serviciu de descărcare manuală cu cost suplimentar.

Costurile pentru transport paleți variază în funcție de număr de paleți, greutate totală, distanță, tip de marfă și servicii suplimentare. În mod orientativ, un palet în grupaj către Germania costă 80-120 euro, către UK 150-200 euro, către Spania/Italia 120-180 euro. Un camion complet (33 paleți) către Germania costă 1200-1800 euro, către UK 2000-2800 euro. Aceste prețuri sunt estimate și depind de sezon, prețul combustibilului și cerere.

Tipurile de paleți utilizate în transport diferă substanțial în funcție de aplicație și industrie. Paletul EUR standard de 120x80 cm este cel mai răspândit în Europa și este folosit pentru aproximativ 80% din transporturile paletizate. Paletul industrial de 120x100 cm este preferat pentru export către piețele americane sau britanice unde este standardul local. Paleții jumbo de dimensiuni mari (160x120 cm sau mai mult) sunt folosiți pentru transport de utilaje sau marfă voluminoasă. Paleții CP (Chemical Pallet) sunt standardul industriei chimice, cu tratamente speciale pentru rezistență la contaminanți. Paleții din lemn tratat termic conform standardului ISPM-15 sunt obligatorii pentru transportul internațional în afara UE, având marcaj specific care atestă tratamentul fitosanitar contra dăunătorilor.

Serviciile complementare oferite alături de transport adaugă valoare semnificativă pentru afaceri. Serviciile de depozitare oferă spațiu securizat în depozite logistic strategice de-a lungul rutelor principale europene, ideale pentru companii care doresc o prezență de stoc în piețe externe fără investiția în propriile depozite. Cross-docking-ul permite redistribuirea rapidă a mărfurilor primite în loturi mari către destinații multiple - util pentru e-commerce sau distribuție regională. Pickin and packing-ul (selecția și împachetarea individuală a comenzilor din stocul depozitat) transformă transportul paletizat tradițional în servicii complete de fulfillment pentru retaileri online. Etichetarea, sortarea și consolidarea pe rute sunt servicii adăugate care simplifică operațiunile clientului final.

Pentru afaceri care expediază regulat marfă paletizată, oferim soluții logistice integrate cu beneficii substanțiale: contracte anuale cu prețuri blocate care protejează împotriva fluctuațiilor pieței, slot-uri săptămânale rezervate pentru capacitate garantată chiar în perioade de vârf, manager logistic dedicat care optimizează continuu rutele și grupajele pentru reducere de costuri, raportare detaliată lunară cu analiză KPI (rate de livrare la timp, daune, costuri per tonă-kilometru) pentru optimizarea continuă a lanțului de aprovizionare. Pentru companii cu volume mari de export sau import, această abordare colaborativă pe termen lung produce economii care pot ajunge la 15-25% comparativ cu cumpărarea spot a transporturilor individuale. Discutați cu echipa noastră pentru o analiză gratuită a nevoilor și o ofertă personalizată.

Tehnologia digitală transformă semnificativ modul în care gestionăm transporturile paletizate moderne. Platforma noastră oferă tracking GPS în timp real pentru fiecare camion, vizibil atât pentru expeditor cât și pentru destinatar, cu actualizări automate ale ETA (Estimated Time of Arrival) în funcție de trafic și condiții meteo. Pentru cargo cu temperatură controlată, transmitem date continue de la senzorii de temperatură și umiditate din camion, cu istoric complet salvat pentru conformitate regulatorie - esențial pentru produse farmaceutice și alimentare. Documentele electronice (e-CMR, e-AWB) reduc semnificativ timpul de procesare la încărcare și descărcare, eliminând semnăturile pe hârtie în favoarea confirmărilor digitale instant. Integrarea cu sistemele ERP/WMS ale clienților prin API permite automatizarea completă a fluxului de comandă - de la generarea comenzii de transport până la actualizarea automată a stocurilor și facturarea automată. Pentru afaceri care vând online, această integrare oferă clienților finali tracking transparent și estimări precise de livrare, îmbunătățind semnificativ experiența și încrederea cumpărătorului.`,
    insurance: [
      { title: 'Asigurare CMR pentru marfă paletizată', description: 'Toată marfa transportată este acoperită de asigurare CMR conform convențiilor internaționale de transport' },
      { title: 'Asigurare extinsă pentru marfă valoroasă', description: 'Pentru paleți cu produse de valoare mare, oferim asigurare suplimentară la valoarea declarată completă' },
      { title: 'Licențe transport internațional valabile', description: 'Toți transportatorii dețin licențe CEMT sau cabotaj pentru operare legală în toate țările europene' },
      { title: 'Camioane echipate profesional', description: 'Vehicule moderne cu sisteme de fixare certificate, GPS tracking și opțional control temperatură pentru cargo sensibil' },
    ],
    benefits: [
      'Transport de la 1 palet',
      'Camioane complete disponibile',
      'Grupaj economic',
      'Documentație completă',
      'Livrare la rampă sau la sol',
    ],
    popularRoutes: ['România - UK', 'România - Germania', 'România - Italia', 'România - Franța'],
    faq: [
      { q: 'Ce dimensiuni are un palet standard?', a: 'Palet EURO: 120x80cm, max 120cm înălțime, max 500kg.' },
      { q: 'Oferiți și ambalare?', a: 'Da, putem paletiză și ambala marfa dacă nu este pregătită.' },
      { q: 'Aveți transport refrigerat?', a: 'Da, pentru mărfuri perisabile avem camioane frigorifice.' },
    ],
    color: 'from-slate-500/20 to-gray-500/20',
    borderColor: 'border-slate-500/30',
  },
};

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { serviciu } = await params;
  const data = servicesData[serviciu];

  if (!data) {
    return {
      title: 'Serviciu negăsit',
    };
  }

  // Service-specific keywords
  const serviceKeywords: Record<string, string[]> = {
    colete: [
      'transport colete România Europa',
      'curier colete România',
      'trimite colete Europa',
      'transport colete internațional',
      'curierat internațional România',
      'livrare colete Europa',
      'transport pachete România Germania',
      'transport pachete România UK',
      'transport pachete România Italia',
      'trimite colete în străinătate',
      'curier România Europa',
      'transport colete rapid',
      'livrare colete internațional',
    ],
    persoane: [
      'transport persoane România Europa',
      'transport România Germania persoane',
      'transport România UK persoane',
      'transport România Italia persoane',
      'curse România Europa',
      'microbuz România Germania',
      'transport pasageri internațional',
      'călătorie România Europa',
      'transport persoane internațional',
      'microbuz România Italia',
      'autocar România Europa',
    ],
    mobila: [
      'transport mobilă România Europa',
      'mutare mobilă România Germania',
      'mutare mobilă România UK',
      'transport mobilă internațional',
      'mutări internaționale România',
      'relocare mobilă Europa',
      'transport mobilier România Italia',
      'mutare apartament România Europa',
      'transport mobilă casa României Germania',
      'mutări mobilă străinătate',
    ],
    animale: [
      'transport animale România Europa',
      'transport câini România Germania',
      'transport pisici România UK',
      'transport animale companie internațional',
      'relocare animale Europa',
      'transport pet România Italia',
      'transport câini România Italia',
      'transport animale autorizat',
      'călătorie animale Europa',
      'transport câini străinătate',
    ],
    platforma: [
      'transport auto pe platformă România',
      'platformă auto România Europa',
      'transport mașini România Germania',
      'transport vehicule platformă',
      'transport auto internațional',
      'platformă auto România UK',
      'transport mașini România Italia',
      'transport autoturisme Europa',
      'platformă transport auto',
    ],
    tractari: [
      'tractări auto România Europa',
      'tractări internaționale România',
      'asistență rutieră Europa',
      'tractare auto România Germania',
      'transport mașini defecte Europa',
      'service rutier internațional',
      'tractări România UK',
      'tractări România Italia',
      'recuperare auto Europa',
    ],
    electronice: [
      'transport electronice România Europa',
      'transport fragile internațional',
      'transport echipamente IT Europa',
      'livrare electronice România Germania',
      'transport laptop România UK',
      'transport echipamente sensibile',
      'livrare electronice sigură Europa',
      'transport aparatură electronică',
    ],
    plicuri: [
      'curier plicuri România Europa',
      'transport plicuri internațional',
      'curier documente România Germania',
      'livrare plicuri România UK',
      'curier plicuri România Italia',
      'transport documente Europa',
      'curier expres internațional',
      'livrare plicuri rapidă Europa',
      'transport corespondență internațională',
    ],
    paleti: [
      'transport paleți România Europa',
      'transport marfă paleți',
      'grupaj România Europa',
      'transport FTL România Germania',
      'transport LTL România Europa',
      'transport paleți internațional',
      'transport marfă voluminoasă Europa',
      'transport paleți România UK',
      'transport paleți România Italia',
      'grupaj internațional România',
    ],
  };

  const title = `${data.title} | Curierul Perfect`;
  const description = `${data.description} Transportatori verificați cu asigurare. Plasează comandă gratuită și primește oferte personalizate în 24 ore.`;
  const keywords = serviceKeywords[serviciu] || [];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `https://curierulperfect.com/servicii/${serviciu}`,
    },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'ro_RO',
      url: `https://curierulperfect.com/servicii/${serviciu}`,
      siteName: 'Curierul Perfect',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

// Generate static params for all services
export function generateStaticParams() {
  return Object.keys(servicesData).map((serviciu) => ({
    serviciu,
  }));
}

export default async function ServiciuPage({ params }: { params: Promise<Params> }) {
  const { serviciu } = await params;
  const data = servicesData[serviciu];

  if (!data) {
    notFound();
  }

  // Structured data schemas for SEO
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.title,
    description: data.description,
    provider: {
      '@type': 'Organization',
      name: 'Curierul Perfect',
      url: 'https://curierulperfect.com',
      logo: 'https://curierulperfect.com/logo.png',
    },
    serviceType: data.title,
    areaServed: {
      '@type': 'Place',
      name: 'Europa',
    },
    availableChannel: {
      '@type': 'ServiceChannel',
      serviceUrl: `https://curierulperfect.com/servicii/${serviciu}`,
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Servicii ${data.title}`,
      itemListElement: data.benefits.map((benefit) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: benefit,
        },
      })),
    },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: data.faq.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Acasă',
        item: 'https://curierulperfect.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Servicii',
        item: 'https://curierulperfect.com/#servicii',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: data.title,
        item: `https://curierulperfect.com/servicii/${serviciu}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="min-h-screen bg-slate-900">
        {/* Hero Section */}
        <section className={`relative py-12 sm:py-16 lg:py-24 px-4 overflow-hidden`}>
          {/* Background effects */}
          <div className="absolute inset-0 bg-linear-to-br from-slate-900 via-slate-800/50 to-slate-900"></div>
          <div className={`absolute inset-0 bg-linear-to-br ${data.color} opacity-30`}></div>
          <div className="absolute inset-0">
            <div className="absolute top-1/4 right-1/4 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-linear-to-br from-orange-500/10 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-1/4 left-1/4 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-linear-to-br from-blue-500/10 to-transparent rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-6xl mx-auto relative z-10">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm mb-6 sm:mb-8 flex-wrap">
              <Link href="/" className="text-gray-400 hover:text-white transition-colors">Acasă</Link>
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <Link href="/servicii" className="text-gray-400 hover:text-white transition-colors">Servicii</Link>
              <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-white font-medium truncate max-w-30 sm:max-w-none">{data.title.split(' - ')[0]}</span>
            </nav>

            <div className="flex flex-col lg:flex-row items-start gap-6 sm:gap-8">
              {/* Icon and title */}
              <div className="flex-1 w-full">
                <div className="flex items-start gap-3 sm:gap-4 lg:gap-6 mb-4 sm:mb-6">
                  <div className={`w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 xl:w-20 xl:h-20 rounded-lg sm:rounded-xl lg:rounded-2xl bg-slate-800/80 backdrop-blur-sm border-2 ${data.borderColor} flex items-center justify-center shadow-2xl shrink-0`}>
                    <ServiceIcon service={serviciu} className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 xl:w-10 xl:h-10" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-emerald-400 text-xs sm:text-sm font-medium mb-1 sm:mb-2 flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      <svg className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Serviciu verificat
                    </p>
                    <h1 className="text-lg sm:text-xl lg:text-3xl xl:text-4xl 2xl:text-5xl font-bold leading-tight wrap-break-word relative group">
                      {/* Subtle glow effect */}
                      <div className="absolute -inset-2 bg-linear-to-r from-orange-500/10 via-pink-500/10 to-purple-500/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      <span className="relative bg-linear-to-r from-white via-orange-100 to-white bg-clip-text text-transparent drop-shadow-lg">
                        {data.title}
                      </span>
                    </h1>
                  </div>
                </div>
                <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-300 leading-relaxed mb-5 sm:mb-6 lg:mb-8 max-w-2xl">{data.longDescription}</p>
                
                {/* CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link 
                    href={`/comanda?serviciu=${serviciu}`} 
                    className="group/btn relative inline-flex items-center justify-center gap-2 px-5 sm:px-6 lg:px-8 py-3 sm:py-3.5 lg:py-4 text-white text-sm sm:text-base font-semibold rounded-lg sm:rounded-xl transition-all hover:scale-105 active:scale-95 min-h-12 overflow-hidden"
                  >
                    {/* Animated gradient background */}
                    <div className="absolute inset-0 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 transition-transform group-hover/btn:scale-110"></div>
                    
                    {/* Shine effect */}
                    <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity">
                      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000"></div>
                    </div>
                    
                    {/* Glow effect */}
                    <div className="absolute -inset-1 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 rounded-lg sm:rounded-xl blur-lg opacity-50 group-hover/btn:opacity-75 transition-opacity"></div>
                    
                    <span className="relative z-10">Solicită ofertă gratuită</span>
                    <svg className="relative z-10 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                  <Link
                    href="/cum-functioneaza"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 lg:px-8 py-3 sm:py-3.5 lg:py-4 bg-slate-800/80 backdrop-blur-sm hover:bg-slate-700 text-white text-sm sm:text-base font-medium rounded-lg sm:rounded-xl border border-white/10 transition-all min-h-12"
                  >
                    <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Cum funcționează
                  </Link>
                </div>
              </div>

              {/* Stats card */}
              <div className="lg:w-80 w-full">
                <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 shadow-2xl">
                  <h3 className="text-white text-sm sm:text-base font-semibold mb-3 sm:mb-4 flex items-center gap-2">
                    <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
                    </svg>
                    De ce să alegi acest serviciu?
                  </h3>
                  <div className="space-y-2.5 sm:space-y-3">
                    <div className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-300">Transportatori verificați</span>
                    </div>
                    <div className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                          <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
                        </svg>
                      </div>
                      <span className="text-gray-300">Asigurare completă inclusă</span>
                    </div>
                    <div className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-purple-500/20 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-300">Răspuns rapid în 24h</span>
                    </div>
                    <div className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
                      <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-orange-500/20 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-gray-300">Prețuri transparente</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Section - Detailed Content */}
        <section className="py-8 sm:py-12 lg:py-16 xl:py-20 px-4 bg-linear-to-b from-slate-900 to-slate-800/50 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 left-0 w-full h-full opacity-30">
            <div className="absolute top-20 right-10 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 left-10 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-4xl mx-auto relative z-10">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-10 lg:mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-white/10 text-emerald-400 text-sm font-medium mb-4">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                Ghid Complet
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-3 sm:mb-4">
                Tot Ce Trebuie Să Știi
              </h2>
              <p className="text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
                Informații detaliate despre serviciu, proces și recomandări pentru o experiență perfectă
              </p>
            </div>

            {/* Content */}
            <div className="space-y-6 sm:space-y-8">
              {data.article.split('\n\n').map((paragraph, idx) => {
                // Check if paragraph contains links - style them as highlight boxes
                const hasLinks = paragraph.includes('<a href=');
                const isFirstParagraph = idx === 0;
                const paragraphLower = paragraph.toLowerCase();
                
                // Detect paragraph type for contextual icons and styling
                const isVerification = paragraphLower.includes('verificare') || paragraphLower.includes('verificați') || paragraphLower.includes('validare');
                const isProcess = paragraphLower.includes('proces') || paragraphLower.includes('începe cu') || paragraphLower.includes('platforma');
                const isTransport = paragraphLower.includes('transport') || paragraphLower.includes('livrare') || paragraphLower.includes('ridicare');
                const isDocumentation = paragraphLower.includes('documente') || paragraphLower.includes('vamale') || paragraphLower.includes('declarații');
                const isTime = paragraphLower.includes('timp') || paragraphLower.includes('durată') || paragraphLower.includes('zile');
                const isInsurance = paragraphLower.includes('asigur') || paragraphLower.includes('cmr') || paragraphLower.includes('protec');
                
                // First paragraph - Hero style
                if (isFirstParagraph) {
                  return (
                    <div key={idx} className="relative bg-linear-to-br from-emerald-500/10 via-slate-800/80 to-blue-500/10 backdrop-blur-sm border-2 border-emerald-500/20 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden group">
                      {/* Decorative corner */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-linear-to-br from-emerald-500/20 to-transparent rounded-bl-full opacity-50"></div>
                      
                      <div className="flex items-start gap-4 relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-emerald-500/30 to-emerald-500/10 border-2 border-emerald-500/40 flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                          <svg className="w-7 h-7 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                        </div>
                        <div className="flex-1">
                          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-semibold mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                            Introducere
                          </div>
                          <p 
                            className="text-gray-100 text-base sm:text-lg leading-relaxed font-light"
                            dangerouslySetInnerHTML={{ __html: paragraph }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                }

                // Paragraphs with links - Call to action style
                if (hasLinks) {
                  return (
                    <div key={idx} className="relative bg-linear-to-br from-blue-500/5 to-slate-800/40 backdrop-blur-sm border border-blue-500/20 rounded-xl p-5 sm:p-6 hover:border-blue-500/40 hover:shadow-xl transition-all group">
                      {/* Left accent bar */}
                      <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-linear-to-b from-blue-500 to-emerald-500 rounded-r-full"></div>
                      
                      <div className="flex items-start gap-3 ml-2">
                        <div className="w-8 h-8 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shrink-0 mt-1 group-hover:scale-110 transition-transform">
                          <svg className="w-4 h-4 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </div>
                        <p 
                          className="text-gray-300 text-sm sm:text-base leading-relaxed flex-1"
                          dangerouslySetInnerHTML={{ __html: paragraph }}
                        />
                      </div>
                    </div>
                  );
                }

                // Verification/Safety paragraphs
                if (isVerification) {
                  return (
                    <div key={idx} className="relative bg-slate-800/30 backdrop-blur-sm border border-emerald-500/10 rounded-xl p-5 sm:p-6 hover:border-emerald-500/30 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                          <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <p 
                          className="text-gray-300 text-sm sm:text-base leading-relaxed flex-1"
                          dangerouslySetInnerHTML={{ __html: paragraph }}
                        />
                      </div>
                    </div>
                  );
                }

                // Process/Platform paragraphs
                if (isProcess) {
                  return (
                    <div key={idx} className="relative bg-slate-800/30 backdrop-blur-sm border border-purple-500/10 rounded-xl p-5 sm:p-6 hover:border-purple-500/30 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                          <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                          </svg>
                        </div>
                        <p 
                          className="text-gray-300 text-sm sm:text-base leading-relaxed flex-1"
                          dangerouslySetInnerHTML={{ __html: paragraph }}
                        />
                      </div>
                    </div>
                  );
                }

                // Transport/Delivery paragraphs
                if (isTransport) {
                  return (
                    <div key={idx} className="relative bg-slate-800/30 backdrop-blur-sm border border-orange-500/10 rounded-xl p-5 sm:p-6 hover:border-orange-500/30 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                          <svg className="w-5 h-5 text-orange-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                          </svg>
                        </div>
                        <p 
                          className="text-gray-300 text-sm sm:text-base leading-relaxed flex-1"
                          dangerouslySetInnerHTML={{ __html: paragraph }}
                        />
                      </div>
                    </div>
                  );
                }

                // Time/Duration paragraphs
                if (isTime) {
                  return (
                    <div key={idx} className="relative bg-slate-800/30 backdrop-blur-sm border border-cyan-500/10 rounded-xl p-5 sm:p-6 hover:border-cyan-500/30 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                          <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <p 
                          className="text-gray-300 text-sm sm:text-base leading-relaxed flex-1"
                          dangerouslySetInnerHTML={{ __html: paragraph }}
                        />
                      </div>
                    </div>
                  );
                }

                // Documentation paragraphs
                if (isDocumentation) {
                  return (
                    <div key={idx} className="relative bg-slate-800/30 backdrop-blur-sm border border-amber-500/10 rounded-xl p-5 sm:p-6 hover:border-amber-500/30 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
                          <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <p 
                          className="text-gray-300 text-sm sm:text-base leading-relaxed flex-1"
                          dangerouslySetInnerHTML={{ __html: paragraph }}
                        />
                      </div>
                    </div>
                  );
                }

                // Insurance/Protection paragraphs
                if (isInsurance) {
                  return (
                    <div key={idx} className="relative bg-slate-800/30 backdrop-blur-sm border border-emerald-500/10 rounded-xl p-5 sm:p-6 hover:border-emerald-500/30 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                          <svg className="w-5 h-5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                        </div>
                        <p 
                          className="text-gray-300 text-sm sm:text-base leading-relaxed flex-1"
                          dangerouslySetInnerHTML={{ __html: paragraph }}
                        />
                      </div>
                    </div>
                  );
                }

                // Default paragraph style
                return (
                  <div key={idx} className="relative bg-slate-800/20 backdrop-blur-sm border border-white/5 rounded-xl p-5 sm:p-6 hover:border-white/10 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-gray-500 mt-2 shrink-0"></div>
                      <p 
                        className="text-gray-300 text-sm sm:text-base leading-relaxed flex-1"
                        dangerouslySetInnerHTML={{ __html: paragraph }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Call to Action */}
            <div className="mt-10 sm:mt-12">
              {/* Separator */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex-1 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800/50 border border-white/10">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-gray-400 text-sm font-medium">Pasul următor</span>
                </div>
                <div className="flex-1 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"></div>
              </div>

              {/* CTA Card */}
              <div className="relative group">
                {/* Glow effect */}
                <div className="absolute -inset-0.5 bg-linear-to-r from-emerald-500 to-blue-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity"></div>
                
                <div className="relative bg-linear-to-br from-emerald-500/10 via-slate-800/90 to-blue-500/10 backdrop-blur-xl border-2 border-emerald-500/20 rounded-2xl p-6 sm:p-8 overflow-hidden">
                  {/* Background pattern */}
                  <div className="absolute top-0 right-0 w-64 h-64 opacity-5">
                    <svg className="w-full h-full" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                      <path fill="currentColor" d="M45.7,-57.8C58.9,-45.5,69.3,-30.9,73.1,-14.8C76.9,1.3,74.1,18.9,65.8,33.6C57.5,48.3,43.7,60.1,27.9,66.4C12.1,72.7,-5.7,73.5,-22.3,68.9C-38.9,64.3,-54.3,54.3,-64.1,40.1C-73.9,25.9,-78.1,7.5,-75.8,-10.1C-73.5,-27.7,-64.7,-44.5,-51.8,-56.6C-38.9,-68.7,-22,-76.1,-4.8,-70.4C12.4,-64.7,32.5,-70.1,45.7,-57.8Z" transform="translate(100 100)" />
                    </svg>
                  </div>

                  <div className="relative z-10 flex flex-col lg:flex-row items-center gap-6">
                    {/* Left side - Icon and text */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="relative">
                        <div className="absolute inset-0 bg-emerald-500/30 rounded-2xl blur-xl"></div>
                        <div className="relative w-16 h-16 rounded-2xl bg-linear-to-br from-emerald-500/30 to-emerald-500/10 border-2 border-emerald-500/40 flex items-center justify-center shadow-lg">
                          <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                      
                      <div className="flex-1 text-center lg:text-left">
                        <h3 className="text-white font-bold text-xl sm:text-2xl mb-2">
                          Gata să începi?
                        </h3>
                        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                          Postează cererea acum și primește oferte personalizate de la transportatori verificați în câteva ore
                        </p>
                        
                        {/* Features list */}
                        <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-4">
                          <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>100% gratuit</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <svg className="w-4 h-4 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>Fără obligație</span>
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-gray-400">
                            <svg className="w-4 h-4 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>Răspuns rapid</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right side - CTA Button */}
                    <div className="flex flex-col gap-3">
                      <a 
                        href="/comanda" 
                        className="relative group/btn inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base overflow-hidden transition-all hover:scale-105 active:scale-95"
                      >
                        {/* Animated gradient background */}
                        <div className="absolute inset-0 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 transition-transform group-hover/btn:scale-110"></div>
                        
                        {/* Shine effect */}
                        <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity">
                          <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000"></div>
                        </div>
                        
                        {/* Glow effect */}
                        <div className="absolute -inset-1 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 rounded-xl blur-lg opacity-50 group-hover/btn:opacity-75 transition-opacity"></div>
                        
                        {/* Content */}
                        <span className="relative z-10 text-white">Solicită Transport</span>
                        <svg className="relative z-10 w-5 h-5 text-white group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </a>
                      
                      <p className="text-center text-xs text-gray-500">
                        ⚡ Completare în 2 minute
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Trust indicators */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Transportatori verificați</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                  <span>Transparență totală</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                  </svg>
                  <span>Suport dedicat</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Insurance & Verification Section */}
        <section className="py-8 sm:py-12 lg:py-16 px-4 bg-linear-to-br from-emerald-500/10 to-blue-500/10">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 sm:mb-8 lg:mb-12">
              <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-medium mb-3 sm:mb-4">
                <svg className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                Transportatori Verificați și Asigurați
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-3 sm:mb-4 px-2">
                Siguranța Ta Este Prioritatea Noastră
              </h2>
              <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-300 max-w-3xl mx-auto px-4 leading-relaxed">
                Toți transportatorii din platforma noastră sunt verificați riguros și dețin asigurările necesare pentru protecția completă a bunurilor tale.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 lg:gap-6">
              {data.insurance.map((item, idx) => (
                <div key={idx} className="bg-slate-800/50 border border-emerald-500/20 rounded-xl sm:rounded-2xl p-4 sm:p-5 lg:p-6 hover:border-emerald-500/40 transition-all group active:scale-[0.98]">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-white mb-1.5 sm:mb-2 group-hover:text-emerald-400 transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 text-center">
              <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 bg-slate-800/50 border border-white/10 rounded-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-300">
                    <span className="font-semibold text-white">100% verificați</span> - Licențe și asigurări validate periodic
                  </p>
                </div>
                <div className="hidden sm:block w-px h-10 bg-white/10"></div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
                      <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <p className="text-gray-300">
                    <span className="font-semibold text-white">Recenzii reale</span> - Transparență completă în evaluări
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-8 sm:py-12 lg:py-16 xl:py-20 px-4 bg-slate-900">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 sm:mb-8 lg:mb-12">
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-3 sm:mb-4 px-2">De ce să alegi Curierul Perfect?</h2>
              <p className="text-gray-400 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-4 leading-relaxed">Servicii complete cu toate avantajele de care ai nevoie pentru un transport sigur și eficient</p>
            </div>
            
            {/* Benefits list - cleaner design */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {data.benefits.map((benefit, idx) => {
                // Function to select appropriate icon based on benefit text
                const getIconForBenefit = (text: string) => {
                  const lowerText = text.toLowerCase();
                  
                  // Time/Speed related
                  if (lowerText.includes('24') || lowerText.includes('48') || lowerText.includes('rapid') || lowerText.includes('expresă') || lowerText.includes('livrare') || lowerText.includes('ore')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
                  }
                  // Tracking/GPS
                  if (lowerText.includes('tracking') || lowerText.includes('timp real') || lowerText.includes('monitorizare') || lowerText.includes('gps')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
                  }
                  // Insurance/Protection
                  if (lowerText.includes('asigurare') || lowerText.includes('protecție') || lowerText.includes('siguranță') || lowerText.includes('acoperit')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>;
                  }
                  // Home pickup/delivery
                  if (lowerText.includes('domiciliu') || lowerText.includes('ridicare') || lowerText.includes('adresa') || lowerText.includes('ușă')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
                  }
                  // Money/Pricing
                  if (lowerText.includes('cost') || lowerText.includes('preț') || lowerText.includes('tarif') || lowerText.includes('fără') || lowerText.includes('transparent')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
                  }
                  // Packing/Wrapping
                  if (lowerText.includes('ambalare') || lowerText.includes('împachetat') || lowerText.includes('cutii') || lowerText.includes('materiale')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>;
                  }
                  // Vehicles/Modern equipment
                  if (lowerText.includes('modern') || lowerText.includes('vehicul') || lowerText.includes('camion') || lowerText.includes('microbuz') || lowerText.includes('autocar') || lowerText.includes('platformă')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>;
                  }
                  // Climate control/Comfort
                  if (lowerText.includes('climat') || lowerText.includes('confort') || lowerText.includes('temperatură') || lowerText.includes('ac') || lowerText.includes('încălzire') || lowerText.includes('wifi')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>;
                  }
                  // Documents/Papers
                  if (lowerText.includes('document') || lowerText.includes('vamă') || lowerText.includes('licență') || lowerText.includes('certificat') || lowerText.includes('permis')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>;
                  }
                  // Professional/Experienced (soferi)
                  if (lowerText.includes('profesionist') || lowerText.includes('experien') || lowerText.includes('instruit') || lowerText.includes('calificat') || lowerText.includes('pregătit') || lowerText.includes('șoferi')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
                  }
                  // Assistance/Support
                  if (lowerText.includes('asistență') || lowerText.includes('suport') || lowerText.includes('ajutor') || lowerText.includes('service') || lowerText.includes('disponibil') || lowerText.includes('24/7')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
                  }
                  // Baggage/Space
                  if (lowerText.includes('bagaj') || lowerText.includes('spațiu') || lowerText.includes('generos') || lowerText.includes('încăpător')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>;
                  }
                  // Daily/Regular routes (zilnice, curse)
                  if (lowerText.includes('zilnic') || lowerText.includes('curse') || lowerText.includes('regular') || lowerText.includes('rute')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;
                  }
                  // Fixation/Securing
                  if (lowerText.includes('fixare') || lowerText.includes('securiz') || lowerText.includes('ching') || lowerText.includes('prinde')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>;
                  }
                  // Food/Water (for animals)
                  if (lowerText.includes('hrană') || lowerText.includes('apă') || lowerText.includes('pauze') || lowerText.includes('plimbare')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>;
                  }
                  // Animals
                  if (lowerText.includes('animal') || lowerText.includes('câin') || lowerText.includes('pisic') || lowerText.includes('pet')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
                  }
                  // Intervention/Emergency
                  if (lowerText.includes('intervenție') || lowerText.includes('rapid') || lowerText.includes('urgență') || lowerText.includes('minut')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>;
                  }
                  // Unpacking/Mounting
                  if (lowerText.includes('dezambalare') || lowerText.includes('montare') || lowerText.includes('asamblare') || lowerText.includes('instalare')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
                  }
                  // Confidential/Privacy
                  if (lowerText.includes('confidențial') || lowerText.includes('sigil') || lowerText.includes('privat') || lowerText.includes('securitate')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>;
                  }
                  // Confirmation/Signature
                  if (lowerText.includes('confirmare') || lowerText.includes('semnătură') || lowerText.includes('primire') || lowerText.includes('notificare')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>;
                  }
                  // Pallets/Cargo
                  if (lowerText.includes('palet') || lowerText.includes('grupaj') || lowerText.includes('camion') || lowerText.includes('dedicat') || lowerText.includes('marfă')) {
                    return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>;
                  }
                  
                  // Default checkmark icon
                  return <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>;
                };

                const icon = getIconForBenefit(benefit);
                const colors = ['text-emerald-400', 'text-blue-400', 'text-purple-400', 'text-orange-400', 'text-amber-400', 'text-cyan-400'];
                const bgColors = ['bg-emerald-500/20', 'bg-blue-500/20', 'bg-purple-500/20', 'bg-orange-500/20', 'bg-amber-500/20', 'bg-cyan-500/20'];
                
                return (
                  <div key={idx} className="flex items-start gap-3 sm:gap-4 p-4 sm:p-5 rounded-xl bg-slate-800/40 border border-white/5 hover:border-white/10 transition-all active:scale-[0.98]">
                    <div className={`w-10 h-10 sm:w-11 sm:h-11 ${bgColors[idx % bgColors.length]} rounded-lg sm:rounded-xl flex items-center justify-center shrink-0`}>
                      <span className={colors[idx % colors.length]}>{icon}</span>
                    </div>
                    <p className="text-sm sm:text-base text-gray-200 leading-relaxed pt-1.5 sm:pt-2">{benefit}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Popular Routes Section */}
        <section className="py-8 sm:py-12 lg:py-16 xl:py-20 px-4 bg-linear-to-b from-slate-800/50 to-slate-900">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 sm:mb-8 lg:mb-12">
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-3 sm:mb-4 px-2">Rute populare</h2>
              <p className="text-gray-400 text-sm sm:text-base lg:text-lg px-4">Operăm pe cele mai solicitate trasee din Europa</p>
            </div>
            <div className="grid grid-cols-1 min-[400px]:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 lg:gap-4">
              {data.popularRoutes.map((route, idx) => (
                <div key={idx} className={`group relative bg-slate-800/50 backdrop-blur-sm border ${data.borderColor} hover:border-opacity-60 rounded-lg sm:rounded-xl p-3 sm:p-4 lg:p-6 transition-all hover:scale-105 hover:shadow-xl overflow-hidden active:scale-100 min-h-14 sm:min-h-16`}>
                  <div className={`absolute inset-0 bg-linear-to-br ${data.color} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                  <div className="relative flex items-center justify-between">
                    <div className="text-xs sm:text-sm lg:text-lg font-semibold text-white group-hover:scale-105 transition-transform">{route}</div>
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-8 sm:py-12 lg:py-16 xl:py-20 px-4 bg-slate-900">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-6 sm:mb-8 lg:mb-12">
              <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold text-white mb-3 sm:mb-4 px-2">Întrebări frecvente</h2>
              <p className="text-gray-400 text-sm sm:text-base lg:text-lg px-4 leading-relaxed">Răspunsuri la cele mai comune întrebări despre acest serviciu</p>
            </div>
            <div className="space-y-3 sm:space-y-4">
              {data.faq.map((item, idx) => (
                <details key={idx} className="group bg-slate-800/50 backdrop-blur-sm border border-white/10 hover:border-white/20 rounded-xl sm:rounded-2xl overflow-hidden transition-all">
                  <summary className="flex items-center justify-between p-4 sm:p-5 lg:p-6 cursor-pointer list-none hover:bg-slate-800/70 transition-colors active:bg-slate-800/80 min-h-14 sm:min-h-16">
                    <h3 className="text-sm sm:text-base lg:text-lg font-semibold text-white pr-3 sm:pr-4 leading-snug">{item.q}</h3>
                    <svg className="w-5 h-5 sm:w-6 sm:h-6 text-orange-400 group-open:rotate-180 transition-transform shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <div className="px-4 sm:px-5 lg:px-6 pb-4 sm:pb-5 lg:pb-6 border-t border-white/5">
                    <p className="text-xs sm:text-sm lg:text-base text-gray-400 leading-relaxed pt-3 sm:pt-4">{item.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-8 sm:py-12 lg:py-16 xl:py-20 px-4 relative overflow-hidden">
          {/* Background effects */}
          <div className="absolute inset-0 bg-linear-to-br from-orange-500/20 via-red-500/20 to-orange-500/20"></div>
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-orange-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-48 sm:w-72 lg:w-96 h-48 sm:h-72 lg:h-96 bg-red-500/20 rounded-full blur-3xl"></div>
          </div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className="bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl lg:rounded-3xl p-5 sm:p-6 lg:p-8 xl:p-12 shadow-2xl">
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 bg-linear-to-br from-orange-500 to-red-500 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg shadow-orange-500/30">
                <svg className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl 2xl:text-4xl font-bold text-white mb-3 sm:mb-4 px-2">Gata să plasezi o comandă?</h2>
              <p className="text-sm sm:text-base lg:text-lg xl:text-xl text-gray-300 mb-5 sm:mb-6 lg:mb-8 max-w-2xl mx-auto px-2 sm:px-4 leading-relaxed">Primești oferte personalizate de la curieri verificați în câteva minute. 100% gratuit, fără obligații.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Link 
                  href={`/comanda?serviciu=${serviciu}`} 
                  className="group/btn relative inline-flex items-center justify-center gap-2 px-5 sm:px-6 lg:px-8 xl:px-10 py-3 sm:py-3.5 lg:py-4 xl:py-5 text-white text-sm sm:text-base lg:text-lg font-bold rounded-xl transition-all hover:scale-105 active:scale-95 w-full sm:w-auto min-h-12 sm:min-h-13 overflow-hidden"
                >
                  {/* Animated gradient background */}
                  <div className="absolute inset-0 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 transition-transform group-hover/btn:scale-110"></div>
                  
                  {/* Shine effect */}
                  <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity">
                    <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000"></div>
                  </div>
                  
                  {/* Glow effect */}
                  <div className="absolute -inset-1 bg-linear-to-r from-purple-600 via-pink-500 to-orange-500 rounded-xl blur-lg opacity-50 group-hover/btn:opacity-75 transition-opacity"></div>
                  
                  <span className="relative z-10">Plasează comandă acum</span>
                  <svg className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 lg:px-8 xl:px-10 py-3 sm:py-3.5 lg:py-4 xl:py-5 bg-slate-700/50 backdrop-blur-sm hover:bg-slate-700 text-white text-sm sm:text-base lg:text-lg font-semibold rounded-xl border border-white/10 transition-all w-full sm:w-auto min-h-12 sm:min-h-13"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  Contactează-ne
                </Link>
              </div>
              <div className="mt-5 sm:mt-6 lg:mt-8 flex flex-col min-[500px]:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 lg:gap-6 text-xs sm:text-sm text-gray-400 px-2">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Gratuit și fără obligații</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Răspuns în 24 ore</span>
                </div>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Curieri verificați</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}