import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ServiceIcon } from '@/components/icons/ServiceIcons';
import type { Metadata } from 'next';

// Route data for SEO pages
const routesData: Record<string, {
  country: string;
  flag: string;
  title: string;
  metaDescription: string;
  heroTitle: string;
  heroSubtitle: string;
  intro: string;
  extraContent?: string;
  services: { name: string; description: string; icon: string }[];
  benefits: string[];
  cities: { ro: string; eu: string }[];
  faq: { q: string; a: string }[];
}> = {
  'romania-germania': {
    country: 'Germania',
    flag: 'de',
    title: 'Transport România - Germania | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori verificați pentru colete, mobilă sau călătorii între România și Germania. Platformă gratuită de conectare.',
    heroTitle: 'Transport România - Germania',
    heroSubtitle: 'Conectăm clienți cu transportatori pe ruta România - Germania',
    intro: 'Germania este una dintre cele mai populare destinații pentru transportul din România, găzduind peste 800.000 de români. Platforma Curierul Perfect te ajută să găsești transportatori verificați care operează pe această rută frecventă. Fie că trebuie să trimiți colete personale către familie și prieteni, să muți mobila pentru o relocare în orașe precum Berlin, München sau Frankfurt, sau să găsești transport persoane pentru călătorii regulate, platforma noastră conectează gratuit clienți cu transportatori profesioniști. Germania oferă oportunități excelente de muncă și studii, iar nevoile de transport între cele două țări cresc constant. Transportatorii din platforma noastră acoperă toate marile orașe germane: Berlin, München, Frankfurt, Hamburg, Köln, Stuttgart, Dortmund, Düsseldorf și Bremen. Procesul este simplu și transparent: postezi cererea ta gratuit, primești oferte personalizate de la transportatori cu experiență, compari prețurile și serviciile, apoi alegi oferta care ți se potrivește cel mai bine. Comunicarea se face direct cu transportatorul, fără intermediari, ceea ce asigură flexibilitate maximă și costuri reduse. Transportatorii din rețeaua noastră sunt verificați și au recenzii reale de la clienți anteriori, oferindu-ți siguranța că bunurile tale vor fi transportate în condiții optime.',
    extraContent: 'Germania este o piață uriașă pentru români, cu peste 800.000 de cetățeni români stabiliți pe termen lung și sute de mii care fac naveta sezonieră pentru muncă. Orașe ca Berlin atrag tineri cu profile creative și IT, München și Stuttgart concentrează industria auto (BMW, Mercedes, Porsche, Audi) cu mii de români angajați în producție și inginerie, Frankfurt este centrul financiar și logistic al Europei centrale, iar Hamburg găzduiește unul dintre cele mai mari porturi maritime din Europa cu activitate logistică intensă. Pentru regiunile mai puțin centrale, transportatorii noștri ajung și în Köln, Düsseldorf, Bremen, Hannover, Leipzig, Dresden, Nürnberg, Essen sau Dortmund. Comunitățile românești organizate au biserici, școli de weekend și magazine cu produse tradiționale, iar nevoia de transport regulat între România și Germania crește constant odată cu aceste comunități.\n\nServiciile oferite pe ruta România-Germania acoperă toate scenariile posibile. Pentru colete personale între familii (cadouri, produse alimentare tradiționale, haine, obiecte casnice), oferim livrare door-to-door cu ridicare de la domiciliu în România și livrare directă în orașele germane în 2-4 zile lucrătoare. Pentru mutări complete sau parțiale, transportatorii cu experiență oferă ambalare profesională, dezasamblare și reasamblare mobilier, transport în camioane special amenajate cu sistem de fixare anti-zguduire și asigurare CMR la valoarea declarată. Pentru transport persoane, microbuzele moderne pleacă săptămânal din toate marile orașe românești spre Germania, cu opriri la cerere în localități mai mici și posibilitate de transfer la aeroporturile germane. Transportul auto pe platformă este popular pentru cei care își aduc mașina cumpărată în Germania înapoi în România sau invers, cu asigurare full pe perioada tranzitului.\n\nPlanificarea unui transport eficient spre Germania necesită câțiva pași simpli. Recomandăm postarea cererii cu cel puțin 7-10 zile înainte de data dorită de plecare pentru a primi cele mai bune oferte și a alege fără presiune. În cerere, includeți detalii precise: dimensiuni și greutate (pentru colete și mobilă), număr de pasageri și data exactă (pentru transport persoane), an de fabricație și kilometraj (pentru auto). Documentele necesare diferă în funcție de tipul transportului. Pentru colete personale între cetățeni UE nu sunt necesare documente speciale, doar o factură proforma cu valoarea estimată pentru asigurare. Pentru transport comercial, trebuie facturi, CMR și posibil certificate de origine. Pentru persoane, cartea de identitate românească (valabilă ca document de călătorie în spațiul Schengen) este suficientă. Pentru transport auto, talonul vehiculului și o procură notarială dacă proprietarul nu călătorește cu mașina.\n\nDe ce să alegi platforma Curierul Perfect pentru transport spre Germania? Suntem unicul punct de întâlnire între sute de transportatori verificați și mii de clienți care au nevoie de servicii de transport. Procesul transparent îți permite să vezi recenzii reale de la clienți anteriori, să compari prețuri în mod direct și să comunici fără intermediari cu transportatorul ales. Costurile sunt cu 20-40% mai mici decât la companiile internaționale de curierat tradițional, iar flexibilitatea programului este mult mai mare. Pentru clienți recurenți (familii care trimit colete lunar către apropiați în Germania), majoritatea transportatorilor oferă tarife preferențiale și se obișnuiesc cu rutele specifice de ridicare și livrare. Postează acum cererea ta gratuit și descoperă cât de simplu este să găsești transportatorul ideal pentru ruta România-Germania.',
    services: [
      { name: 'Colete & Pachete', description: 'Găsește transportatori pentru colete de orice dimensiune', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Conectare cu transportatori pentru mutări și mobilier', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Găsește curse cu microbuze spre Germania', icon: 'persoane' },
      { name: 'Mașini & Auto', description: 'Transport autoturisme pe platformă', icon: 'masini' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Transportatori verificați cu recenzii reale',
      'Comunicare directă cu transportatorul',
      'Postezi cererea în 2 minute',
      'Primești oferte de la mai mulți curieri',
      'Tu alegi oferta potrivită',
    ],
    cities: [
      { ro: 'București', eu: 'Berlin' },
      { ro: 'Cluj-Napoca', eu: 'München' },
      { ro: 'Timișoara', eu: 'Frankfurt' },
      { ro: 'Iași', eu: 'Hamburg' },
      { ro: 'Brașov', eu: 'Köln' },
      { ro: 'Constanța', eu: 'Stuttgart' },
    ],
    faq: [
      { q: 'Cum funcționează platforma?', a: 'Postezi gratuit cererea ta, transportatorii verificați îți trimit oferte, iar tu alegi oferta potrivită și stabilești detaliile direct cu transportatorul.' },
      { q: 'Ce documente sunt necesare?', a: 'Pentru colete personale nu sunt necesare documente speciale. Pentru transport comercial, discută cu transportatorul despre eventuale cerințe.' },
      { q: 'Pot găsi transportatori pentru mobilă?', a: 'Da, mulți transportatori din platforma noastră sunt specializați în mutări și transport mobilă.' },
      { q: 'Cum aleg transportatorul potrivit?', a: 'Poți vedea recenziile și rating-ul fiecărui transportator înainte să alegi. Comunici direct cu ei pentru detalii.' },
    ],
  },
  'romania-italia': {
    country: 'Italia',
    flag: 'it',
    title: 'Transport România - Italia | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Italia. Colete, mobilă, persoane. Platformă gratuită de conectare.',
    heroTitle: 'Transport România - Italia',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Italia',
    intro: 'Italia găzduiește una dintre cele mai mari comunități românești din Europa, cu peste 1,2 milioane de români stabiliți în orașe precum Roma, Milano, Torino și Bologna. Platforma Curierul Perfect facilitează conectarea cu transportatori verificați pentru această rută extrem de solicitată. Fie că trebuie să trimiți colete către familie în Italia, să muți mobila pentru o relocare permanentă sau să găsești transport persoane pentru călătorii regulate, avem soluții pentru toate nevoile tale. Transportatorii din rețeaua noastră acoperă întreg teritoriul italian, de la orașele din nord precum Milano și Torino, până la sudul Italiei cu Napoli, Bari și chiar insulele Sicilia și Sardinia. Procesul este simplu: postezi gratuit cererea ta detaliată, primești oferte personalizate de la transportatori cu experiență pe ruta România-Italia, compari serviciile și prețurile, apoi comunici direct cu transportatorul ales pentru a stabili toate detaliile. Nu există comisioane ascunse sau taxe de intermediere - platforma este complet gratuită pentru clienți. Transportatorii noștri efectuează curse regulate săptămânale pe această rută, asigurând flexibilitate maximă și timpi de livrare rapizi.',
    extraContent: 'Italia rămâne destinația numărul unu pentru comunitatea românească din străinătate, cu peste 1,2 milioane de români stabiliți și sute de mii care fac naveta sezonieră. Nordul Italiei (Lombardia cu Milano, Piemont cu Torino, Veneto cu Verona și Padova, Emilia-Romagna cu Bologna și Modena) concentrează industria și serviciile, cu români angajați în construcții, sector hotelier, îngrijire vârstnici și logistică. Centrul (Lazio cu Roma și Frosinone, Toscana cu Firenze, Marche cu Ancona) atrage românii pentru servicii publice și private, iar sudul (Campania cu Napoli, Puglia cu Bari, Calabria, Sicilia cu Palermo și Catania) este zona unde mulți români lucrează în agricultură sezonieră și sectorul turistic. Insulele Sardinia și Sicilia sunt acoperite prin conexiuni cu ferry-uri din porturile italiene continentale, transportatorii noștri organizează curse până la destinațiile finale.\n\nGama de servicii disponibile pe ruta România-Italia este extinsă. Coletele personale (alimentare, cadouri, haine, medicamente) ajung în 2-3 zile pentru nordul Italiei și 3-5 zile pentru sud, cu livrare door-to-door și tracking complet. Pentru mutările definitive (foarte populare după pensionare, când multe familii decid să revină în România cu toate bunurile acumulate în anii de muncă), oferim transport complet cu echipă de ambalare și descărcare la destinație. Transportul de persoane este foarte solicitat - microbuzele pleacă de mai multe ori pe săptămână din toate centrele urbane românești spre Italia, cu opriri în satele și orașele intermediare unde au familie pasagerii. Pentru animalele de companie (multe familii vor să-și aducă patrupezii când se relochează), avem transportatori autorizați cu echipament adecvat. Marfa comercială paletizată circulă regulat pentru afaceri românești care exportă produse alimentare, vinuri sau produse artizanale către comunitatea românească din Italia.\n\nAspecte practice de luat în considerare pentru transport spre Italia: ambalarea coletelor trebuie făcută riguros datorită distanțelor lungi (2000-2500 km) și manipulării multiple. Pentru produse alimentare perisabile (brânzeturi, mezeluri, prăjituri de casă), folosiți pungi vacuum și pungi cu gheață uscată sau alegeți transportatori cu vehicule refrigerate. Pentru lichide (vin, țuică, ulei), ambalaj suplimentar și marcaj „fragil” sunt esențiale. Italia aplică TVA-ul standard de 22% pentru bunuri comerciale, dar coletele personale sub anumite valori sunt exceptate. Pentru transport persoane în Italia, asigurați-vă că aveți cartea de identitate validă (paspoartele și buletinele expirate nu sunt acceptate la trecerea frontierelor). Pentru transport mobilier sau bunuri voluminoase, verificați accesul vehiculului la adresa de livrare în Italia - multe orașe vechi italiene au străzi înguste cu restricții pentru camioane mari.\n\nPlatforma Curierul Perfect facilitează această ruta extrem de populară prin conectarea directă cu transportatori specializați care cunosc Italia bine și au relații consolidate cu autoritățile vamale, hoteluri pentru pauzele de odihnă obligatorii și parteneri locali pentru livrare în zone greu accesibile. Prețurile competitive (de obicei 30-50% mai mici decât companiile internaționale tradiționale), flexibilitatea în programarea ridicării și livrării, precum și posibilitatea de a comunica în română cu șoferul fac din platforma noastră alegerea preferată pentru mii de români. Postează cererea ta acum gratuit și primește în câteva ore oferte personalizate de la transportatori cu experiență dovedită pe ruta România-Italia, plus recenzii verificate care îți dau încredere în alegerea ta.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete de toate dimensiunile', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Curse cu microbuze', icon: 'persoane' },
      { name: 'Animale de Companie', description: 'Transport animale cu acte în regulă', icon: 'animale' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Acoperire completă Italia',
      'Comunicare directă cu transportatorul',
      'Recenzii reale de la clienți',
      'Postare cerere în 2 minute',
      'Compari oferte și alegi',
    ],
    cities: [
      { ro: 'București', eu: 'Roma' },
      { ro: 'Cluj-Napoca', eu: 'Milano' },
      { ro: 'Timișoara', eu: 'Torino' },
      { ro: 'Iași', eu: 'Bologna' },
      { ro: 'Craiova', eu: 'Napoli' },
      { ro: 'Sibiu', eu: 'Firenze' },
    ],
    faq: [
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, primești oferte de la transportatori, alegi oferta potrivită și stabilești detaliile direct cu transportatorul.' },
      { q: 'Există transportatori spre sudul Italiei?', a: 'Da, avem transportatori care acoperă toată Italia, inclusiv Napoli, Bari, Sicilia și Sardinia.' },
      { q: 'Pot trimite alimente?', a: 'Da, poți trimite produse alimentare ambalate. Discută cu transportatorul pentru detalii.' },
    ],
  },
  'romania-spania': {
    country: 'Spania',
    flag: 'es',
    title: 'Transport România - Spania | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Spania. Madrid, Barcelona, Valencia. Platformă gratuită de conectare.',
    heroTitle: 'Transport România - Spania',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Spania',
    intro: 'Spania este o destinație din ce în ce mai populară pentru românii care caută oportunități în Europa de Vest, cu peste 600.000 de români stabiliti permanent în orașe precum Madrid, Barcelona, Valencia și Sevilla. Platforma Curierul Perfect te conectează cu transportatori profesioniști care operează pe ruta România-Spania, oferind servicii complete pentru colete, mobilă, persoane și autoturisme. Distanța mare între cele două țări face ca alegerea transportatorului potrivit să fie esențială pentru un transport sigur și eficient. Transportatorii din platforma noastră au experiență vastă pe rute lungi și cunosc toate procedurile necesare pentru un transport fără probleme. Acoperim toate regiunile Spaniei: de la Catalonia cu Barcelona și Tarragona, la Comunitatea Madrid, Valencia, Andaluzia cu Sevilla și Malaga, Țara Bascilor, Galicia și chiar insulele Canare și Baleare. Procesul este transparent: postezi cererea gratuit cu toate detaliile despre transportul tău, primești oferte de la transportatori specializați pe ruta spre Spania, alegi oferta care îți convine după preț, recenzii și servicii oferite, apoi stabilești direct cu transportatorul detaliile finale despre ridicare și livrare.',
    extraContent: 'Spania a devenit destinație majoră pentru români în ultimii ani, cu o comunitate de peste 600.000 de persoane oficial înregistrate și estimări de circa 1 milion incluzând rezidenți temporari și sezonieri. Madrid și Barcelona concentrează cele mai mari comunități, cu cartiere unde se vorbește curent româna și magazine specializate cu produse tradiționale. Valencia, Alicante și Murcia atrag români pentru sectorul agricol și serviciile turistice, în special pe Costa Blanca. Andaluzia (Sevilla, Malaga, Granada, Cordoba) este populară pentru construcții, sectorul hotelier și agricultură. Țara Bascilor (Bilbao, San Sebastian) și Galicia (A Coruña, Vigo) au comunități mai mici dar bine integrate, cu oportunități în industrie și pescuit. Insulele Baleare (Mallorca, Ibiza, Menorca) și Insulele Canare (Tenerife, Gran Canaria) atrag mii de români sezonier pentru sectorul turistic - transportatorii noștri organizează transport până la porturile peninsulare cu ferry inclus.\n\nDistanța mare între România și Spania (2500-3000 km în funcție de destinație) face ca alegerea transportatorului potrivit să fie esențială. Coletele personale ajung în 3-5 zile lucrătoare, cu tracking complet și posibilitatea de oprire intermediară pentru ridicări sau livrări suplimentare. Pentru mutări complete, multe familii românești au procesul în două etape - prima mutare la sosirea în Spania, apoi mutare consolidată după câțiva ani când s-au stabilit. Transportatorii oferă servicii complete inclusiv ambalare, dezasamblare mobilă voluminoasă, transport cu suspensie pneumatică pentru protecția bunurilor fragile, descărcare și reasamblare la destinație. Transportul de persoane este organizat în curse regulate săptămânale, cu microbuze moderne dotate cu aer condiționat, WiFi, scaune confortabile cu rezemătoare ajustabile. Pentru distanțele lungi, opririle planificate la fiecare 4-5 ore conform reglementărilor europene asigură confortul pasagerilor.\n\nPregătirea unui transport spre Spania necesită atenție la câteva detalii specifice. Pentru transportul de mâncare tradițională, verificați lista de produse permise - majoritatea sunt acceptate dar carnea proaspătă și unele lactate au restricții vamale. Pentru produse precum brânza de burduf, telemeaua sau caș, ambalarea vacuum este esențială. Vinul și țuica de casă sunt permise în cantități rezonabile pentru consum personal. Pentru mobilă antică sau cu valoare deosebită, asigurarea suplimentară este recomandată. Spania aplică standarde stricte de protecție vamală pentru bunurile cu valoare comercială, dar coletele personale între familii sunt procesate rapid. Pentru transport auto, asigurați-vă că aveți toate documentele vehiculului (talon, asigurare RCA verde, ITP valid) și verificați dacă vehiculul îndeplinește cerințele de emisii pentru zonele de joasă emisie (ZBE) implementate în Madrid, Barcelona și alte orașe mari spaniole.\n\nPlatforma Curierul Perfect oferă acces la cei mai buni transportatori specializați pe ruta România-Spania, cu prețuri transparente, recenzii verificate și comunicare directă în limba română. Procesul simplu - postezi cererea, primești oferte, compari și alegi - economisește timp și bani comparativ cu metodele tradiționale de a căuta individual transportatori. Pentru familii care trimit colete regulat (lunar sau bilunar), recomandăm să stabiliți o relație de lungă durată cu un transportator de încredere, ceea ce duce la prețuri preferențiale și rute optimizate. Transportatorii noștri verificați au asigurare CMR valabilă, vehicule modernă, experiență dovedită pe rutele spaniole și recenzii excelente de la clienți români anteriori. Postează acum cererea ta gratuit și descoperă oferte personalizate adaptate exact nevoilor tale de transport spre Spania.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete în toată Spania', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Curse spre Spania', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare autoturisme pe platformă', icon: 'masini' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Acoperire: Madrid, Barcelona, Valencia',
      'Transportatori cu experiență pe rută',
      'Suport în limba română',
      'Postare rapidă a cererii',
      'Tu alegi transportatorul',
    ],
    cities: [
      { ro: 'București', eu: 'Madrid' },
      { ro: 'Cluj-Napoca', eu: 'Barcelona' },
      { ro: 'Timișoara', eu: 'Valencia' },
      { ro: 'Iași', eu: 'Sevilla' },
      { ro: 'Brașov', eu: 'Malaga' },
      { ro: 'Oradea', eu: 'Zaragoza' },
    ],
    faq: [
      { q: 'Cum folosesc platforma?', a: 'Postezi cererea gratuit, transportatorii îți trimit oferte, tu alegi și stabilești detaliile direct cu transportatorul ales.' },
      { q: 'Pot transporta mașina în Spania?', a: 'Da, avem transportatori specializați în livrare autoturisme. Postează cererea și vei primi oferte.' },
      { q: 'Este transport spre Canare?', a: 'Transportul spre Canare este disponibil. Postează cererea pentru a vedea disponibilitatea.' },
    ],
  },
  'romania-uk': {
    country: 'Marea Britanie',
    flag: 'gb',
    title: 'Transport România - UK | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - UK. Londra, Manchester, Birmingham. Platformă gratuită de conectare.',
    heroTitle: 'Transport România - Marea Britanie',
    heroSubtitle: 'Găsește transportatori pentru ruta România - UK',
    intro: 'Marea Britanie găzduiește una dintre cele mai mari comunități românești din Europa, cu peste 500.000 de români stabiliți în orașe precum Londra, Manchester, Birmingham, Leeds și Edinburgh. Post-Brexit, transportul între România și UK necesită transportatori cu experiență în procedurile vamale și documentația necesară. Platforma Curierul Perfect te conectează cu profesioniști care înțeleg noile reglementări și pot asigura un transport fără probleme. Transportatorii noștri acoperă întreaga Marea Britanie: Anglia (Londra, Manchester, Birmingham, Leeds, Liverpool, Bristol), Scoția (Edinburgh, Glasgow), Țara Galilor (Cardiff, Swansea) și Irlanda de Nord (Belfast). Serviciile disponibile includ: transport colete de toate dimensiunile cu tracking complet, mutări rezidențiale complete cu manipulare profesională a mobilei, călătorii regulate cu microbuze moderne și confortabile, transport autoturisme cu asigurare completă. Procesul este simplu și transparent: postezi gratuit cererea ta cu toate detaliile necesare, transportatorii cu experiență post-Brexit îți trimit oferte personalizate, compari prețurile, serviciile și recenziile altor clienți, apoi comunici direct pentru a stabili programul de ridicare și livrare.',
    extraContent: 'Marea Britanie găzduiește una dintre cele mai mari comunități românești din afara țării, cu peste 600.000 de români oficial înregistrați și estimări care depășesc 1 milion. Londra rămâne destinația principală, în special cartierele Newham, Haringey, Edmonton, Wood Green și Burnt Oak unde comunitatea românească are biserici, magazine, restaurante și școli duminicale active. Birmingham (a doua mare comunitate românească din UK), Manchester (cu sectorul tech și industrial în creștere), Leeds, Sheffield, Bristol, Coventry, Leicester și Nottingham au comunități în continuă creștere. Liverpool și zonele industriale din nord-vestul Angliei atrag români pentru sectorul logistic și producție. Pentru cei care lucrează în sectorul agricol sezonier, regiunile Kent, Lincolnshire, East Anglia și Hereford concentrează oportunități pentru cules de fructe și legume.\n\nServiciile pe ruta România-UK sunt extrem de diversificate datorită mărimii comunității. Coletele personale (cadouri, produse alimentare tradiționale, documente importante, obiecte casnice) ajung în 3-5 zile cu transportatori care fac curse săptămânale regulate. Pentru mutări, oferim soluții complete adaptate complicațiilor post-Brexit, inclusiv documentația vamală corectă și taxele aplicabile (TVA 20% pentru bunuri comerciale, exceptări pentru bunuri personale folosite). Transportul de persoane este foarte solicitat - microbuzele moderne pleacă zilnic din diverse orașe românești spre UK, cu trecere prin tunelul Eurotunnel sau cu ferry-ul din Calais către Dover. Călătoria durează aproximativ 36-42 ore cu opriri programate, vehiculele fiind dotate cu toate facilitățile pentru confort maxim. Pentru marfă comercială, transportatorii cu autorizații post-Brexit gestionează corect formalitățile vamale, T1 documents și certificare ENS.\n\nAspecte critice pentru transport spre UK post-Brexit: după ieșirea Marii Britanii din Uniunea Europeană, controalele vamale au devenit stricte, iar documentația trebuie pregătită cu atenție. Pentru cetățenii români care se mută în UK, status de pre-settled sau settled sub EU Settlement Scheme este esențial, fără el intrarea ar putea fi refuzată sau permisă doar pentru vizită până la 6 luni. Pentru transportul de bunuri personale, valoarea totală trebuie declarată corect, iar lista detaliată a obiectelor este obligatorie. Produsele alimentare au restricții - carnea proaspătă, lactatele și unele plante nu sunt permise. Pentru transport auto, certificatul de înmatriculare temporară britanică (V5C) trebuie obținut în 14 zile de la sosire, iar vehiculul trebuie să treacă MOT și să fie asigurat la o companie britanică. Transportatorii noștri pot oferi consiliere completă pentru toate aceste aspecte birocratice complicate.\n\nPlatforma Curierul Perfect facilitează ruta România-UK prin conectarea ta cu transportatori cu experiență dovedită în era post-Brexit. Comunicarea în limba română elimină barierele lingvistice, prețurile transparente îți permit să planifici bugetul corect, iar recenziile verificate de la sute de clienți români anteriori îți dau încrederea în alegerea făcută. Pentru transporturi recurente (familii care trimit colete lunar către apropiați în Marea Britanie), tarifele preferențiale și rutele optimizate fac diferența semnificativă în costuri pe termen lung. Pentru afaceri românești care exportă în UK (produse alimentare tradiționale, vinuri, articole artizanale), avem transportatori cu experiență în formalitățile B2B post-Brexit, inclusiv certificate de origine, EUR.1 forms și declarații vamale CDS. Postează cererea ta gratuit acum și primește în câteva ore oferte de la transportatori experimentați pe ruta România-Marea Britanie.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete toate dimensiunile', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii cu microbuze', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare mașini pe platformă', icon: 'masini' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Transportatori cu experiență post-Brexit',
      'Acoperire completă UK',
      'Recenzii reale de la clienți',
      'Comunicare directă cu transportatorul',
      'Tu alegi oferta potrivită',
    ],
    cities: [
      { ro: 'București', eu: 'Londra' },
      { ro: 'Cluj-Napoca', eu: 'Manchester' },
      { ro: 'Timișoara', eu: 'Birmingham' },
      { ro: 'Iași', eu: 'Leeds' },
      { ro: 'Brașov', eu: 'Edinburgh' },
      { ro: 'Constanța', eu: 'Glasgow' },
    ],
    faq: [
      { q: 'Se aplică taxe vamale după Brexit?', a: 'Depinde de tipul și valoarea transportului. Transportatorii te pot consilia când discutați detaliile.' },
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, transportatorii îți trimit oferte. Tu alegi și stabilești detaliile direct cu transportatorul.' },
      { q: 'Pot transporta bunuri personale?', a: 'Da, poți transporta bunuri personale. Discută cu transportatorul pentru detalii despre documente necesare.' },
    ],
  },
  'romania-franta': {
    country: 'Franța',
    flag: 'fr',
    title: 'Transport România - Franța | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Franța. Paris, Lyon, Marseille. Platformă gratuită.',
    heroTitle: 'Transport România - Franța',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Franța',
    intro: 'Franța atrage tot mai mulți români pentru oportunități de muncă, studii universitare și stil de viață, cu o comunitate în creștere rapidă în orașe precum Paris, Lyon, Marseille, Toulouse și Nice. Platforma Curierul Perfect simplifică procesul de găsire a transportatorilor pentru ruta România-Franța, conectând gratuit clienți cu profesioniști verificați. Fie că relocezi pentru studii la universitățile prestigioase din Paris sau Lyon, începi un nou loc de muncă în sectorul tech din Toulouse sau pur și simplu trimiți colete către prieteni și familie, avem transportatori pentru toate nevoile. Rețeaua noastră acoperă întreaga Franță: Île-de-France cu Paris și zonele înconjurătoare, regiunea Auvergne-Rhône-Alpes cu Lyon și Grenoble, sudul cu Marseille, Nice și Montpellier, vestul cu Bordeaux și Nantes, și estul cu Strasbourg și Mulhouse. Transportatorii din platforma noastră oferă servicii complete: colete de toate dimensiunile, transport mobilă pentru mutări complete, călătorii confortabile cu microbuze moderne și transport documente importante cu livrare rapidă. Postezi cererea gratuit, primești oferte personalizate bazate pe detaliile tale specifice, compari transparent prețurile și recenziile, apoi comunici direct cu transportatorul pentru finalizarea aranjamentelor.',
    extraContent: 'Franța găzduiește o comunitate românească semnificativă, cu peste 150.000 de cetățeni români stabiliți permanent și mulți alții care fac naveta sezonieră pentru muncă. Parisul și regiunea Île-de-France concentrează majoritatea, în special în sectorul construcțiilor, hotelăriei și serviciilor casnice. Lyon și regiunea Auvergne-Rhône-Alpes atrag români pentru industrie și logistică. Marsilia și regiunea Provence-Alpes-Côte d Azur sunt populare pentru sectorul turistic și portuar. Toulouse este un hub aerospațial unde mulți români lucrează în inginerie pentru Airbus și companii satelit. Nice, Cannes și Riviera Franceză atrag personal pentru sectorul lux și hotelăresc. Bordeaux, Nantes, Strasbourg și Lille completează lista marilor centre urbane unde transportatorii noștri ajung regulat. Pentru cei care lucrează în agricultură sezonieră, regiunile rurale din sudul Franței (Provence, Languedoc-Roussillon) angajează mii de români la cules de struguri, lavandă, fructe și legume.\n\nServiciile oferite pe ruta România-Franța sunt complete și adaptate diverselor nevoi. Coletele personale ajung în 3-5 zile lucrătoare, cu tracking complet și livrare la adresa exactă a destinatarului. Pentru mutări, fie că este vorba de relocare definitivă, mutare temporară pentru studii (universitățile franceze sunt populare pentru români, în special Sorbona, Sciences Po și școlile de business) sau mutare la pensionare înapoi în România, transportatorii noștri oferă pachete complete inclusiv ambalare profesională, demontare mobilier, transport cu vehicule moderne și instalare la destinație. Transportul de persoane se face cu microbuze confortabile care pleacă regulat din mai multe orașe românești spre Paris, Lyon, Marsilia și alte destinații, cu posibilitatea de opriri intermediare pentru îmbarcare și debarcare. Călătoria durează aproximativ 30-36 ore cu pauzele obligatorii prevăzute de reglementările europene.\n\nAspecte practice pentru transport spre Franța: Franța aplică reguli vamale standard UE, deci pentru cetățeni români nu există restricții specifice la coletele personale între familii. Pentru transport comercial, TVA-ul francez (20%) și formalitățile pentru afaceri sunt similare cu cele din alte țări UE. Pentru produse alimentare tradiționale (brânzeturi, mezeluri, vin de casă, fructe conservate), nu există restricții pentru consum personal în cantități rezonabile. Pentru mutări complete, recomandăm inventar detaliat al obiectelor și fotografierea acestora înainte de ambalare, este util pentru asigurare și pentru organizarea descărcării. Multe orașe franceze, în special Paris, au restricții stricte pentru vehicule cu emisii mari în zonele centrale (Crit Air), deci transportatorii trebuie să aibă vehicule conforme sau să planifice livrările în zona suburbană cu transfer ulterior la adresa centrală.\n\nPlatforma Curierul Perfect oferă acces la transportatori specializați pe ruta România-Franța cu experiență dovedită și recenzii verificate. Beneficiile platformei sunt clare: prețuri transparente cu economii de 25-40% față de companii internaționale tradiționale, comunicare directă în limba română cu transportatorul ales (fără intermediari), flexibilitate în programarea ridicării și livrării, posibilitatea de a compara mai multe oferte înainte de decizie, recenzii verificate de la clienți români anteriori. Pentru familii care trimit colete regulat sau pentru afaceri cu nevoi recurente de transport spre Franța, recomandăm stabilirea unei relații de lungă durată cu un transportator de încredere, acest lucru aduce tarife preferențiale, rute optimizate și încredere reciprocă. Postează cererea ta gratuit pe platformă acum și primește oferte personalizate în câteva ore de la transportatori cu experiență pe ruta România-Franța, gata să îți ofere serviciu profesionist și prețuri corecte.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii cu microbuze', icon: 'persoane' },
      { name: 'Documente & Plicuri', description: 'Transport documente', icon: 'documente' },
    ],
    benefits: [
      'Platformă gratuită - postezi gratuit',
      'Transportatori spre principalele orașe',
      'Recenzii reale de la clienți',
      'Curieri vorbitori de română',
      'Comunicare directă',
      'Compari oferte gratuit',
    ],
    cities: [
      { ro: 'București', eu: 'Paris' },
      { ro: 'Cluj-Napoca', eu: 'Lyon' },
      { ro: 'Timișoara', eu: 'Marseille' },
      { ro: 'Iași', eu: 'Toulouse' },
      { ro: 'Constanța', eu: 'Nice' },
      { ro: 'Brașov', eu: 'Strasbourg' },
    ],
    faq: [
      { q: 'Cum funcționează?', a: 'Postezi cererea gratuit, primești oferte, alegi transportatorul potrivit și stabilești detaliile direct cu el.' },
      { q: 'Pot trimite documente oficiale?', a: 'Da, mulți transportatori oferă servicii pentru documente importante. Discută detaliile când primești oferte.' },
    ],
  },
  'romania-anglia': {
    country: 'Anglia',
    flag: 'gb',
    title: 'Transport România - Anglia | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Anglia. Londra, Manchester, Birmingham. Platformă gratuită.',
    heroTitle: 'Transport România - Anglia',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Anglia',
    intro: 'Anglia rămâne cea mai populară destinație din Regatul Unit pentru românii din diaspora, cu peste 350.000 de români stabiliți în Londra, Manchester, Birmingham și alte orașe engleze. Post-Brexit, transportul între România și Anglia necesită transportatori cu experiență în procedurile vamale și documentația necesară. Platforma Curierul Perfect te conectează cu profesioniști care înțeleg noile reglementări și pot asigura un transport fără probleme. Transportatorii noștri acoperă întreaga Anglie: Londra și zonele din jur (Greater London, Essex, Kent, Surrey), orașe majore precum Manchester, Birmingham, Leeds, Liverpool, Bristol, Newcastle, Sheffield și Nottingham, plus regiunile de sud (Southampton, Brighton), vest (Bristol, Plymouth), est (Norwich, Cambridge) și nord (Newcastle, Sunderland). Serviciile disponibile includ: transport colete de toate dimensiunile cu tracking complet, mutări rezidențiale complete cu manipulare profesională a mobilei, călătorii regulate cu microbuze moderne și confortabile, transport autoturisme cu asigurare completă. Procesul este simplu și transparent: postezi gratuit cererea ta cu toate detaliile necesare, transportatorii cu experiență post-Brexit îți trimit oferte personalizate, compari prețurile, serviciile și recenziile altor clienți, apoi comunici direct pentru a stabili programul de ridicare și livrare.',
    extraContent: 'Anglia este destinația principală pentru românii din Marea Britanie, cu Londra găzduind cea mai mare comunitate. Cartiere precum Newham (cu peste 30.000 de români), Haringey, Wood Green, Edmonton, Burnt Oak și Walthamstow sunt centre vibrante ale diasporei, cu magazine românești, biserici ortodoxe, școli duminicale și restaurante cu specific tradițional. În afara Londrei, Birmingham (a doua mare comunitate românească), Manchester (sectorul tech și financiar în expansiune), Leeds (sector medical și industrial), Sheffield, Liverpool, Bristol și Coventry găzduiesc comunități în continuă creștere. Pentru români angajați în sectorul agricol sezonier, regiunile rurale Kent, Lincolnshire, East Anglia și Hereford concentrează oportunități pentru cules de fructe și legume primăvara și vara. Universitățile britanice (Oxford, Cambridge, Imperial College, UCL, LSE, King College London, University of Manchester) atrag mii de studenți români la programe de licență, master și doctorat.\n\nServiciile pe ruta România-Anglia acoperă toate scenariile posibile. Coletele personale (cadouri, produse alimentare tradiționale, haine, documente, obiecte casnice) ajung în 3-5 zile lucrătoare cu transportatori care fac curse săptămânale regulate prin Eurotunnel sau cu ferry-ul Dover. Pentru mutări complete, oferim soluții adaptate complicațiilor post-Brexit, inclusiv documentația vamală corectă, lista detaliată a bunurilor (inventory), declarații vamale CDS și taxele aplicabile pe categorii de produse. Transportul de persoane se face cu microbuze moderne dotate cu aer condiționat, WiFi, scaune ergonomice rabatabile și prize USB pentru încărcare dispozitive. Călătoria România-Anglia durează aproximativ 38-44 ore cu opriri programate conform reglementărilor europene privind timpul de conducere. Pentru transport auto pe platformă, ofertăm asigurare full pentru perioada tranzitului.\n\nAspecte esențiale post-Brexit pentru transport spre Anglia: după ieșirea Marii Britanii din UE, controalele vamale au devenit stricte, iar românii care se mută în Anglia trebuie să aibă status valid sub EU Settlement Scheme (pre-settled sau settled). Fără acest status, intrarea este permisă doar pentru vizită de maxim 6 luni, fără drept de muncă sau rezidență. Pentru transportul de bunuri personale folosite, valoarea totală trebuie declarată corect și lista detaliată a obiectelor (inventory cu fotografii) este obligatorie - acestea sunt scutite de TVA și taxe vamale dacă sunt clasificate ca personal belongings de o persoană care își schimbă rezidența. Pentru produsele alimentare, există restricții severe la carne proaspătă, lactate, fructe și legume neambalate, plus restricții la cantitatea de băuturi alcoolice. Pentru transport auto importat în UK, conform regulilor curente, vehiculul trebuie înregistrat (V5C) în maxim 14 zile, trebuie să treacă MOT și să fie asigurat la o companie britanică.\n\nPlatforma Curierul Perfect este liderul în conectarea românilor cu transportatori specializați pe ruta România-Anglia, cu mii de transporturi reușite efectuate de partenerii noștri. Beneficiile platformei pentru ruta Anglia sunt clare: comunicare directă în română cu transportatorul, prețuri transparente cu economii substanțiale față de companiile internaționale tradiționale, flexibilitate în programare (multe curse pleacă la weekend pentru a ajunge la jumătatea săptămânii următoare), recenzii verificate de la sute de clienți români anteriori, posibilitatea de a compara mai multe oferte simultan. Pentru familii care trimit colete regulat sau pentru afaceri cu nevoi recurente, relațiile pe termen lung cu un transportator de încredere aduc tarife preferențiale și rute optimizate. Postează cererea ta gratuit pe Curierul Perfect acum și primește în câteva ore oferte personalizate de la transportatori experimentați pe ruta România-Anglia, pregătiți să îți ofere servicii profesioniste la prețuri corecte.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete toate dimensiunile', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii cu microbuze', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare mașini pe platformă', icon: 'masini' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Transportatori cu experiență post-Brexit',
      'Acoperire completă Anglia',
      'Recenzii reale',
      'Comunicare directă',
      'Tu alegi transportatorul',
    ],
    cities: [
      { ro: 'București', eu: 'Londra' },
      { ro: 'Cluj-Napoca', eu: 'Manchester' },
      { ro: 'Timișoara', eu: 'Birmingham' },
      { ro: 'Iași', eu: 'Leeds' },
      { ro: 'Brașov', eu: 'Liverpool' },
      { ro: 'Constanța', eu: 'Bristol' },
    ],
    faq: [
      { q: 'Se aplică taxe vamale după Brexit?', a: 'Depinde de tipul și valoarea transportului. Transportatorii te pot consilia când discutați detaliile.' },
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, transportatorii îți trimit oferte. Tu alegi și stabilești detaliile direct cu transportatorul.' },
    ],
  },
  'romania-austria': {
    country: 'Austria',
    flag: 'at',
    title: 'Transport România - Austria | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Austria. Viena, Graz, Salzburg. Platformă gratuită.',
    heroTitle: 'Transport România - Austria',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Austria',
    intro: 'Austria, cu Viena la doar câteva ore de România, este una dintre cele mai accesibile destinații din Vest. Proximitatea geografică face ca transportul să fie rapid și eficient, cu mulți transportatori efectuând curse regulate chiar și de mai multe ori pe săptămână. Platforma Curierul Perfect te conectează cu profesioniști care operează constant pe ruta România-Austria. Comunitatea românească din Austria este în creștere, concentrată în special în Viena, Graz, Salzburg, Linz și Innsbruck, iar nevoile de transport reflectă acest trend. De la transportul de colete personale și cadouri pentru familie, la mutări complete pentru cei care se mută permanent în Austria pentru job-uri sau studii, platforma noastră oferă soluții complete. Distanța relativ scurtă permite transportatori să ofere prețuri competitive și timpi de livrare rapizi, adesea în 1-2 zile. Transportatorii verificați din rețeaua noastră oferă servicii diverse: colete express pentru livrare rapidă, transport mobilă cu împachetare profesională, transport de marfă comercială pentru business-uri mici și mijlocii, călătorii regulate pentru persoane. Procesul este simplu: postezi cererea gratuit, descrii ce trebuie transportat și când, primești oferte rapid de la transportatori cu recenzii excelente, alegi în funcție de preț, disponibilitate și rating, apoi comunici direct pentru detalii finale.',
    extraContent: 'Austria atrage tot mai mulți români datorită standardului ridicat de viață, salariilor competitive și apropierii geografice. Comunitatea românească din Austria depășește 130.000 de persoane, concentrate în Viena (peste 70.000), Linz, Graz, Salzburg și Innsbruck. Sectoarele care angajează cei mai mulți români sunt construcțiile, sănătatea (mai ales îngrijirea vârstnicilor), hotelăria, IT-ul și industria auto. Austria este parte integrantă a spațiului Schengen, iar transportul este simplu fără controale la frontieră. Distanța relativ redusă (1200-1500 km) face ca livrările să ajungă rapid, în 2-3 zile lucrătoare pentru colete și 1-2 zile pentru transport persoane.\n\nServiciile pe ruta România-Austria includ transport colete cu tracking complet, mutări complete cu echipe specializate, transport persoane cu microbuze moderne care pleacă regulat din toate centrele urbane românești, plus transport autoturisme cu asigurare full. Pentru românii din zona Transilvaniei (Cluj, Sibiu, Brașov, Timișoara), călătoria spre Austria este foarte rapidă, multe curse putând fi efectuate într-o singură zi. Pentru produsele alimentare tradiționale trimise familiei, Austria nu aplică restricții speciale pentru consum personal în cantități rezonabile.\n\nDe ce să alegi Curierul Perfect pentru ruta România-Austria: prețuri transparente cu economii substanțiale, comunicare directă în limba română cu transportatorul, recenzii verificate de la sute de clienți români anteriori, flexibilitate maximă în programare. Postează cererea ta gratuit acum și primește oferte personalizate în câteva ore de la transportatori cu experiență pe ruta România-Austria, pregătiți să îți ofere servicii profesioniste.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii frecvente', icon: 'persoane' },
      { name: 'Transport Marfă', description: 'Marfă comercială', icon: 'paleti' },
    ],
    benefits: [
      'Platformă gratuită',
      'Distanță scurtă - mulți transportatori',
      'Recenzii reale',
      'Comunicare directă',
      'Acoperire completă Austria',
      'Tu alegi oferta potrivită',
    ],
    cities: [
      { ro: 'București', eu: 'Viena' },
      { ro: 'Timișoara', eu: 'Graz' },
      { ro: 'Cluj-Napoca', eu: 'Salzburg' },
      { ro: 'Oradea', eu: 'Linz' },
      { ro: 'Arad', eu: 'Innsbruck' },
      { ro: 'Sibiu', eu: 'Klagenfurt' },
    ],
    faq: [
      { q: 'Cum funcționează?', a: 'Postezi gratuit cererea, primești oferte de la transportatori, alegi și stabilești detaliile direct cu transportatorul ales.' },
      { q: 'Pot trimite colete voluminoase?', a: 'Da, postează cererea cu detalii și vei primi oferte de la transportatori care pot prelua.' },
    ],
  },
  'romania-belgia': {
    country: 'Belgia',
    flag: 'be',
    title: 'Transport România - Belgia | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Belgia. Bruxelles, Antwerp, Gent. Platformă gratuită.',
    heroTitle: 'Transport România - Belgia',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Belgia',
    intro: 'Belgia, cu comunitatea românească în creștere și oportunități excelente în sectoare diverse, devine o destinație tot mai solicitată. Situată în inima Europei, Belgia oferă acces facil către toată Europa de Vest, iar transportul din România este bine dezvoltat datorită conexiunilor rutiere excelente. Platforma Curierul Perfect facilitează conectarea cu transportatori profesioniști pentru ruta România-Belgia. Cele trei regiuni ale Belgiei - Flandra, Valonia și Bruxelles-Capital - sunt acoperite complet de transportatorii noștri. Fie că trimiti colete în Bruxelles (capitala EU și sediul multor instituții internaționale), Antwerp (portul major și centru economic), Gent (oraș universitar), Liège (centru industrial), sau Bruges (destinație turistică), avem transportatori disponibili. Serviciile acoperă o gamă largă: colete și pachete de orice dimensiune, transport mobilă pentru relocari complete, călătorii regulate cu microbuze confortabile, transport documente importante cu tracking. Multe dintre transportatorii noștri vorbesc româna, facilitand comunicarea și înțelegerea nevoilor tale specifice. Postezi cererea gratuit, specifiți exact ce ai nevoie transportat, primești oferte competitive de la transportatori cu experiență, compari prețurile și recenziile, apoi alegi și comunici direct pentru finalizare.',
    extraContent: 'Belgia găzduiește o comunitate românească semnificativă de peste 90.000 de persoane, concentrate în Bruxelles (capitala Uniunii Europene cu mii de români angajați în instituții europene și sector privat), Antwerp (centru portuar și logistic), Liege, Gent, Charleroi și Bruges. Belgia oferă oportunități variate: instituții UE pentru cei cu studii superioare și cunoștințe lingvistice, industrie diamantară în Antwerp, sector hotelier și retail în toate marile orașe, construcții și sănătate. Distanța România-Belgia este aproximativ 2000 km, cu transport care durează 2-4 zile pentru colete și 28-32 ore pentru persoane.\n\nServiciile oferite pe ruta România-Belgia includ transport colete door-to-door cu tracking, mutări complete cu ambalare și instalare la destinație, transport persoane cu microbuze moderne care pleacă regulat din mai multe orașe românești, plus transport marfă comercială pentru afaceri. Belgia este parte din spațiul Schengen, iar transportul se face fără controale la frontieră. Pentru cei care lucrează în instituții UE și se relochează frecvent între România și Bruxelles, oferim contracte preferențiale pentru transport recurent.\n\nDe ce Curierul Perfect pentru România-Belgia: transportatori cu experiență dovedită pe ruta belgiană, prețuri competitive cu economii de 25-35% față de companii internaționale, comunicare directă în română, recenzii verificate, flexibilitate în programare. Postează cererea ta gratuit acum și primește în câteva ore oferte personalizate de la transportatori experimentați pe ruta România-Belgia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii confortabile', icon: 'persoane' },
      { name: 'Documente', description: 'Transport documente', icon: 'documente' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Acoperire: Bruxelles, Antwerp, Gent',
      'Comunicare în română',
      'Recenzii reale',
      'Postare rapidă a cererii',
      'Tu alegi transportatorul',
    ],
    cities: [
      { ro: 'București', eu: 'Bruxelles' },
      { ro: 'Cluj-Napoca', eu: 'Antwerp' },
      { ro: 'Timișoara', eu: 'Gent' },
      { ro: 'Iași', eu: 'Liège' },
      { ro: 'Brașov', eu: 'Bruges' },
      { ro: 'Constanța', eu: 'Charleroi' },
    ],
    faq: [
      { q: 'Există transport spre partea flamandă?', a: 'Da, transportatorii noștri acoperă atât Belgia flamandă cât și valonă, inclusiv Bruxelles.' },
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, primești oferte, alegi transportatorul și stabilești detaliile direct cu el.' },
    ],
  },
  'romania-olanda': {
    country: 'Olanda',
    flag: 'nl',
    title: 'Transport România - Olanda | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Olanda. Amsterdam, Rotterdam, Haga. Platformă gratuită.',
    heroTitle: 'Transport România - Olanda',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Olanda',
    intro: 'Olanda atrage tot mai mulți români datorită oportunităților economice excelente, sistemului social avansat și calității vieții ridicate. Cu peste 100.000 de români stabiliți în orașe precum Amsterdam, Rotterdam, Haga, Utrecht și Eindhoven, transportul între România și Olanda este în continuă creștere. Platforma Curierul Perfect simplifică procesul de găsire a transportatorilor profesioniști care operează pe această rută importantă. Olanda este cunoscută pentru economia deschisă și locuri de muncă în agricultură, logistică, IT și servicii, atrăgând români pentru muncă sezonieră sau permanentă. Transportatorii din rețeaua noastră acoperă toate provinciile: Noord-Holland cu Amsterdam, Zuid-Holland cu Rotterdam și Haga, Utrecht, Noord-Brabant cu Eindhoven, Limburg cu Maastricht, Gelderland cu Arnhem și restul țării. Serviciile disponibile includ: colete personale și comerciale cu tracking complet, transport mobilă pentru relocari rezidențiale, călătorii regulate cu plecare din mai multe orașe românești, transport marfă pentru afaceri care exportă sau importă. Mulți transportatori oferă și servicii de împachetare profesională și asigurare pentru bunuri valoroase. Procesul: postezi cererea gratuit cu toate detaliile, transportatorii experimențati pe ruta România-Olanda îți trimit oferte, compari prețuri și servicii, alegi și comunici direct pentru programare.',
    extraContent: 'Olanda găzduiește o comunitate românească activă de peste 80.000 de persoane, concentrate în Amsterdam (centru financiar și creativ), Rotterdam (cel mai mare port european), Haga (capitala administrativă cu organizații internaționale), Utrecht și Eindhoven (hub tech). Olanda atrage români în sectoarele agricol (sere uriașe de roșii, ardei, flori), logistic (porturi și distribuție), tech (sectorul IT din Eindhoven), construcții și servicii. Distanța România-Olanda este aproximativ 2000 km, cu timp de transport 2-4 zile pentru colete și 28-34 ore pentru persoane.\n\nServiciile pe ruta România-Olanda includ transport colete cu tracking complet, mutări complete adaptate stilului olandez (mobilă modulară, biciclete, plante), transport persoane cu microbuze confortabile, plus marfă comercială. Olanda este parte din Schengen, iar transportul se face fără controale la frontieră. Pentru românii care lucrează în sere agricole sezonier, transportatorii noștri organizează curse grupate pentru economii suplimentare. Olanda are restricții stricte privind importul anumitor produse alimentare și plante - transportatorii oferă consiliere completă.\n\nDe ce Curierul Perfect pentru ruta România-Olanda: transportatori specializați cu experiență olandeză, prețuri transparente și competitive, comunicare directă în limba română, recenzii verificate de la clienți români anteriori, flexibilitate în programarea ridicării și livrării. Postează cererea ta gratuit acum și primește în câteva ore oferte personalizate pentru ruta România-Olanda.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii regulate', icon: 'persoane' },
      { name: 'Marfă Comercială', description: 'Transport business', icon: 'paleti' },
    ],
    benefits: [
      'Platformă gratuită',
      'Amsterdam, Rotterdam, Haga, Utrecht',
      'Transportatori experimentați',
      'Suport în română',
      'Recenzii reale',
      'Compari oferte gratuit',
    ],
    cities: [
      { ro: 'București', eu: 'Amsterdam' },
      { ro: 'Cluj-Napoca', eu: 'Rotterdam' },
      { ro: 'Timișoara', eu: 'Haga' },
      { ro: 'Iași', eu: 'Utrecht' },
      { ro: 'Brașov', eu: 'Eindhoven' },
      { ro: 'Oradea', eu: 'Groningen' },
    ],
    faq: [
      { q: 'Cum funcționează?', a: 'Postezi gratuit cererea ta, transportatorii îți trimit oferte, tu alegi și stabilești detaliile direct cu transportatorul ales.' },
      { q: 'Există restricții pentru produse?', a: 'Respectăm regulamentele UE. Produse interzise: substanțe periculoase, arme, droguri.' },
    ],
  },
  'romania-scotia': {
    country: 'Scoția',
    flag: 'sc',
    title: 'Transport România - Scoția | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Scoția. Edinburgh, Glasgow, Aberdeen. Platformă gratuită.',
    heroTitle: 'Transport România - Scoția',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Scoția',
    intro: 'Scoția, cu peisaje spectaculoase, universități prestigioase și oportunități în sectoare diverse, are o comunitate românească în creștere constantă. De la Edinburgh (capitala culturală și financiară) la Glasgow (cel mai mare city), Aberdeen (centrul industriei petroliere), și Dundee (city of design), românii găsesc oportunități excelente. Platforma Curierul Perfect te conectează cu transportatori specializati pe ruta România-Scoția care înțeleg procedurile post-Brexit. Transportul spre Scoția necesită transportatori cu experiență în trecerea graniqueței și documentația vamală necesară după ieșirea UK din UE. Transportatorii noștri sunt la zi cu toate reglementările și pot asigura un transport fără întârzieri sau probleme birocratice. Acoperim toate zonele Scoției: Lowlands cu Edinburgh și Glasgow, Highlands cu Inverness, nord-estul cu Aberdeen și Dundee, plus insulele Orkney și Shetland prin conexiuni cu ferry. Serviciile includ: colete de toate dimensiunile, transport mobilă pentru relocari complete, călătorii confortabile cu microbuze moderne, transport autoturisme cu asigurare full. Mulți români se mută în Scoția pentru studii (universitățile din Edinburgh, Glasgow, St Andrews sunt top-ranked) sau pentru joburi în IT, healthcare, hospitality. Postezi cererea gratuit, primești oferte de la transportatori cu experiență post-Brexit, compari și alegi based on recenzii și prețuri.',
    extraContent: 'Scoția găzduiește o comunitate românească în creștere rapidă, estimată la peste 30.000 de persoane, concentrate în Edinburgh (capitala cu sector financiar și tech puternic), Glasgow (cel mai mare oraș, industrial și cultural), Aberdeen (centrul industriei petroliere), Dundee (city of design) și Inverness. Scoția atrage români în domenii precum sănătate (NHS Scotland angajează activ), IT (Edinburgh este hub tech major), industrie petrolieră (Aberdeen), hotelărie, turism și universitatea (Edinburgh, Glasgow, St Andrews sunt top-ranked internațional). Distanța România-Scoția este aproximativ 3000 km, cu transport 4-6 zile pentru colete și 42-48 ore pentru persoane.\n\nServiciile pe ruta România-Scoția includ transport colete adaptat post-Brexit cu documentație vamală corectă, mutări complete cu consiliere pentru EU Settlement Scheme, transport persoane cu microbuze moderne care fac trecere prin Eurotunnel sau Dover-Calais ferry, plus transport auto cu asigurare full. Scoția fiind parte din UK aplică reguli vamale post-Brexit similare cu restul Marii Britanii - controale stricte, documentație detaliată, restricții la anumite alimente.\n\nDe ce Curierul Perfect pentru ruta România-Scoția: transportatori cu experiență dovedită post-Brexit, prețuri transparente cu economii față de companii internaționale, comunicare directă în română, recenzii verificate de la clienți români din Scoția, consiliere completă pentru documentație vamală. Postează cererea ta gratuit acum și primește oferte personalizate de la transportatori experimentați pe ruta România-Scoția.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii confortabile', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare autoturisme', icon: 'masini' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Acoperire Edinburgh, Glasgow, Aberdeen',
      'Transportatori cu experiență post-Brexit',
      'Recenzii reale de la clienți',
      'Comunicare în română',
      'Tu alegi oferta potrivită',
    ],
    cities: [
      { ro: 'București', eu: 'Edinburgh' },
      { ro: 'Cluj-Napoca', eu: 'Glasgow' },
      { ro: 'Timișoara', eu: 'Aberdeen' },
      { ro: 'Iași', eu: 'Dundee' },
      { ro: 'Brașov', eu: 'Inverness' },
      { ro: 'Sibiu', eu: 'Perth' },
    ],
    faq: [
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, primești oferte de la transportatori verificați, alegi oferta potrivită și stabilești detaliile direct cu transportatorul.' },
      { q: 'Se aplică taxe vamale după Brexit?', a: 'Depinde de tipul și valoarea transportului. Transportatorii te pot consilia când discutați detaliile.' },
      { q: 'Pot transporta bunuri personale?', a: 'Da, poți transporta bunuri personale. Discută cu transportatorul pentru detalii despre documente.' },
    ],
  },
  'romania-tara-galilor': {
    country: 'Țara Galilor',
    flag: 'wls',
    title: 'Transport România - Țara Galilor | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Țara Galilor. Cardiff, Swansea, Newport. Platformă gratuită.',
    heroTitle: 'Transport România - Țara Galilor',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Țara Galilor',
    intro: 'Țara Galilor oferă oportunități excelente pentru români în domenii variate - de la agricultură și manufacturing la sănătate și IT. Cu orașe dinamice precum Cardiff (capitala și centrul economic), Swansea (al doilea oraș ca mărime), Newport (centru industrial) și Bangor (oraș universitar), Țara Galilor atrage tot mai mulți români. Platforma Curierul Perfect te ajută să găsești transportatori verificați pentru ruta România-Țara Galilor, care înțeleg procedurile post-Brexit specifice. Deși parte din UK, Țara Galilor are identitate distinctă și comunitate primitoră. Transportatorii din rețeaua noastră acoperă toate județele galeze: de la sudul industrializat (Cardiff, Newport, Swansea, Valleys) la vestul scenic (Pembrokeshire, Carmarthenshire), nordul (Gwynedd, Anglesey) și centrul rural (Powys, Ceredigion). Fie că te muți pentru loc de muncă în sectorul medical (NHS Wales angajează activ români), studii la universități din Cardiff sau Bangor, sau muncă în agricultură și fermele din Carmarthenshire, avem transportatori pentru toate nevoile. Serviciile disponibile: colete de orice dimensiune, transport mobilă pentru relocari complete, călătorii regulate cu microbuze, transport documente importante. Procesul este transparent: postezi gratuit cererea, primești oferte de la transportatori cu experiență pe rute britanice, compari prețurile și recenziile, alegi și stabilești detaliile direct cu transportatorul.',
    extraContent: 'Țara Galilor (Wales) găzduiește o comunitate românească în dezvoltare, estimată la peste 15.000 de persoane, concentrate în Cardiff (capitala, centru administrativ și cultural), Swansea (al doilea oraș, port industrial), Newport, Wrexham și Bangor. Românii din Wales lucrează predominant în sectoarele sănătate (NHS Wales), industrie prelucrătoare, agricultură, hotelărie și retail. Cardiff atrage tinerii prin universitatea sa de prestigiu și sectorul media (BBC Wales). Distanța România-Țara Galilor este aproximativ 2900 km, cu transport 4-6 zile pentru colete și 42-46 ore pentru persoane.\n\nServiciile pe ruta România-Țara Galilor includ transport colete cu documentație vamală post-Brexit completă, mutări complete cu consiliere pentru EU Settlement Scheme și relocare în zone rurale galeze, transport persoane cu microbuze moderne care fac trecere prin Eurotunnel sau ferries, plus transport auto. Țara Galilor fiind parte din UK aplică reguli vamale similare cu restul Marii Britanii post-Brexit - documentație detaliată, controale stricte la frontiera UK, restricții la anumite categorii de produse.\n\nDe ce Curierul Perfect pentru ruta România-Țara Galilor: transportatori cu experiență dovedită post-Brexit pe rutele galeze, prețuri competitive cu economii substanțiale față de companii internaționale, comunicare directă în română, recenzii verificate de la clienți români din Cardiff, Swansea și alte orașe galeze, consiliere completă pentru documentație vamală și formalități. Postează cererea ta gratuit și primește în câteva ore oferte personalizate pentru ruta România-Țara Galilor.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete toate dimensiunile', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii cu microbuze', icon: 'persoane' },
      { name: 'Documente', description: 'Transport documente importante', icon: 'documente' },
    ],
    benefits: [
      'Platformă gratuită',
      'Cardiff, Swansea, Newport, Bangor',
      'Comunicare directă cu transportatorul',
      'Transportatori cu experiență',
      'Recenzii reale',
      'Compari oferte gratuit',
    ],
    cities: [
      { ro: 'București', eu: 'Cardiff' },
      { ro: 'Cluj-Napoca', eu: 'Swansea' },
      { ro: 'Timișoara', eu: 'Newport' },
      { ro: 'Iași', eu: 'Wrexham' },
      { ro: 'Brașov', eu: 'Bangor' },
      { ro: 'Constanța', eu: 'Aberystwyth' },
    ],
    faq: [
      { q: 'Cum funcționează?', a: 'Postezi cererea gratuit, transportatorii îți trimit oferte, tu alegi și stabilești detaliile direct cu transportatorul ales.' },
      { q: 'Există restricții post-Brexit?', a: 'Da, conform regulamentelor post-Brexit. Transportatorii pot oferi detalii specifice.' },
    ],
  },
  'romania-irlanda-de-nord': {
    country: 'Irlanda de Nord',
    flag: 'nir',
    title: 'Transport România - Irlanda de Nord | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Irlanda de Nord. Belfast, Derry, Newry. Platformă gratuită.',
    heroTitle: 'Transport România - Irlanda de Nord',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Irlanda de Nord',
    intro: 'Irlanda de Nord, parte din Regatul Unit cu statut special post-Brexit datorită Protocolului Irlandei de Nord, este o destinație în creștere pentru români. Cu Belfast (capitala vibrantă și centrul economic), Derry/Londonderry (al doilea oraș), Newry, Lisburn, Armagh și Bangor, Irlanda de Nord oferă locuri de muncă în IT, sănătate, producție și servicii. Platforma Curierul Perfect te conectează cu transportatori care înțeleg regulile specifice aplicate Irlandei de Nord, diferite față de restul UK. Protocolul Irlandei de Nord înseamnă că există reguli vamale speciale între Marea Britanie și Irlanda de Nord, iar transportatorii noștri sunt familiarizați cu aceste proceduri pentru a asigura un transport fără probleme. Acoperim întreg teritoriul nord-irlandez: zona Belfast Metropolitan cu Belfast, Lisburn, Newtownabbey, regiunea de nord-vest cu Derry și Coleraine, nordul cu Ballymena și Antrim, estul cu Bangor și Downpatrick, sudul cu Newry, Armagh și Enniskillen. Serviciile disponibile: colete și pachete, transport mobilă pentru relocari, călătorii regulate, marfă comercială. Belfast este în dezvoltare rapidă cu sectorul tech în creștere, atrăgând români cu competențe IT. Postezi cererea gratuit, primești oferte de la transportatori cu cunoștințe despre reglementările specifice, compari și alegi oferta potrivită.',
    extraContent: 'Irlanda de Nord (Northern Ireland) găzduiește o comunitate românească de peste 12.000 de persoane, concentrate în Belfast (capitala, centru administrativ, financiar și cultural), Derry/Londonderry (al doilea oraș), Lisburn, Newry și Bangor. Românii din Irlanda de Nord lucrează în sectoarele sănătate, industrie alimentară, construcții, hotelărie și agricultură. Belfast atrage tinerii prin sectorul tech în dezvoltare rapidă și prin universitatea Queens. Distanța România-Irlanda de Nord este aproximativ 3100 km, cu transport care necesită planificare specială: 5-7 zile pentru colete și 50-56 ore pentru persoane, incluzând traversare maritimă.\n\nServiciile pe ruta România-Irlanda de Nord includ transport colete cu documentație vamală conform protocolului post-Brexit (situație specială Irlanda de Nord), mutări complete cu consiliere pentru EU Settlement Scheme, transport persoane cu microbuze moderne care fac trecere prin Eurotunnel și ferry către Belfast, plus transport auto. Irlanda de Nord are statut special post-Brexit: parte din UK pentru cele mai multe aspecte, dar cu acces preferențial la piața UE pentru anumite categorii de bunuri, conform Protocolului Irlandez.\n\nDe ce Curierul Perfect pentru ruta România-Irlanda de Nord: transportatori cu cunoștințe specializate despre reglementările unice post-Brexit aplicabile Irlandei de Nord, prețuri competitive cu economii față de companii internaționale, comunicare directă în română, recenzii verificate de la clienți români din Belfast și alte orașe, consiliere completă pentru documentație vamală complexă. Postează cererea ta gratuit acum și primește oferte personalizate pentru ruta România-Irlanda de Nord.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii confortabile', icon: 'persoane' },
      { name: 'Marfă Comercială', description: 'Transport business', icon: 'paleti' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Belfast, Derry, Newry, Lisburn',
      'Transportatori verificați',
      'Suport în limba română',
      'Recenzii reale de la clienți',
      'Compari și alegi oferta potrivită',
    ],
    cities: [
      { ro: 'București', eu: 'Belfast' },
      { ro: 'Cluj-Napoca', eu: 'Derry' },
      { ro: 'Timișoara', eu: 'Newry' },
      { ro: 'Iași', eu: 'Lisburn' },
      { ro: 'Brașov', eu: 'Armagh' },
      { ro: 'Craiova', eu: 'Bangor' },
    ],
    faq: [
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, primești oferte de la transportatori, alegi oferta potrivită și stabilești detaliile direct cu transportatorul ales.' },
      { q: 'Există particularități pentru Irlanda de Nord?', a: 'Da, datorită Protocolului Irlandei de Nord există reguli specifice. Transportatorii pot oferi detalii.' },
    ],
  },
  'romania-moldova': {
    country: 'Moldova',
    flag: 'md',
    title: 'Transport România - Moldova | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Moldova. Chișinău, Bălți, Cahul. Platformă gratuită.',
    heroTitle: 'Transport România - Moldova',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Moldova',
    intro: 'Moldova, țara vecină cu legături istorice, culturale și lingvistice puternice cu România, beneficiază de o rețea extinsă de transport cu curse extrem de frecvente. Distanța scurtă și lipsa barierelor lingvistice fac ca transportul să fie simplu și rapid. Platforma Curierul Perfect te conectează cu transportatori care efectuează curse zilnice între România și Moldova. Principalele rute includ: București-Chișinău (cea mai frecventată), Iași-Chișinău sau Bălți (extrem de scurtă, sub 2 ore), Galați-Cahul, Suceava-Edineț, Bacău-Soroca. Transportatorii acoperă întreaga Republikă Moldova: Chișinău (capitala și cel mai mare oraș), Bălți (nordul țării), Cahul și Cantemir (sudul Moldovei), Soroca și Edineț (nord-estul), Ungheni (granița cu România), Orhei, Hâncești, Comrat (Găgăuzia). Traficul între cele două țări este intens datorită familiilor cu membri în ambele țări, studenților moldoveni care studiază în România și schimburilor comerciale. Serviciile includ: colete personale frecvente (mulți trimit pachete săptămânal), transport mobilă, călătorii zilnice cu microbuze, produse alimentare proaspete (fructe, legume, specialități locale). Procedurile vamale sunt simplificate pentru cetățenii români și moldoveni. Postezi cererea, primești oferte rapid (adesea în câteva ore), alegi transportatorul.',
    extraContent: 'Republica Moldova este vecinul cel mai apropiat cultural și lingvistic al României, iar transportul între cele două țări este intens datorită legăturilor familiale puternice, comerțului bilateral semnificativ și mobilității crescute. Comunitatea de moldoveni cu cetățenie română este de sute de mii de persoane, iar transferurile între București, Iași, Cluj și Chișinău, Bălți, Cahul, Tiraspol sunt zilnice. Distanța Iași-Chișinău este doar 130 km, iar București-Chișinău aproximativ 450 km, cu timp de transport 6-10 ore pentru colete și 8-12 ore pentru persoane.\n\nServiciile pe ruta România-Moldova includ transport colete cu livrare rapidă (24-48 ore), mutări complete pentru relocarea familiilor, transport persoane cu microbuze regulate care pleacă din mai multe orașe românești spre Chișinău și alte destinații moldovenești, plus transport marfă comercială. Moldova nu este în UE, deci toate transporturile necesită vămuire la granița Albița-Leușeni, Sculeni-Sculeni, Giurgiulești-Reni sau Stanca-Costești. Documentația vamală trebuie întocmită corect: factură pro forma, listă detaliată conținut, document identitate.\n\nDe ce Curierul Perfect pentru ruta România-Moldova: transportatori cu experiență vastă pe trecerile vamale moldovenești, prețuri foarte competitive datorită distanței reduse, comunicare directă în română (limba comună), recenzii verificate de la mii de clienți, flexibilitate maximă în programare (curse aproape zilnice). Postează cererea ta gratuit și primește în doar câteva ore oferte personalizate pentru ruta România-Moldova.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete frecvent', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii zilnice', icon: 'persoane' },
      { name: 'Produse Alimentare', description: 'Transport produse proaspete', icon: 'perisabile' },
    ],
    benefits: [
      'Platformă gratuită',
      'Curse foarte frecvente',
      'Limbă comună - fără bariere',
      'Transportatori verificați',
      'Recenzii reale',
      'Acoperire completă Moldova',
    ],
    cities: [
      { ro: 'București', eu: 'Chișinău' },
      { ro: 'Iași', eu: 'Bălți' },
      { ro: 'Galați', eu: 'Cahul' },
      { ro: 'Bacău', eu: 'Soroca' },
      { ro: 'Brașov', eu: 'Ungheni' },
      { ro: 'Suceava', eu: 'Edineț' },
    ],
    faq: [
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, primești oferte de la transportatori, alegi oferta potrivită și stabilești detaliile direct cu transportatorul.' },
      { q: 'Sunt necesare documente speciale?', a: 'Pentru bunuri personale nu sunt necesare documente speciale la trecerea frontierei România-Moldova. Pentru transport comercial discută cu transportatorul.' },
      { q: 'Cât durează transportul?', a: 'În funcție de rută, între 4-12 ore. Discută cu transportatorul pentru estimări exacte.' },
    ],
  },
  'romania-irlanda': {
    country: 'Irlanda',
    flag: 'ie',
    title: 'Transport România - Irlanda | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Irlanda. Dublin, Cork, Galway. Platformă gratuită.',
    heroTitle: 'Transport România - Irlanda',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Irlanda',
    intro: 'Irlanda continuă să fie o destinație extrem de populară pentru români, cu oportunități excelente de muncă în tech, healthcare, construcții, hospitality și alte sectoare. Economia irlandeză puternică, salariile competitive și mediul multicultural atrag anual mii de români. Platforma Curierul Perfect facilitează conectarea cu transportatori profesioniști pe ruta România-Irlanda. Dublin (capitala și hub-ul tech european - sediul Google, Facebook, Amazon), Cork (al doilea city, centru pharma), Galway (oraș universitar pe coasta de vest), Limerick (manufacturing și tech), Waterford (sud-estul), și Drogheda (nordul) găzduiesc comunități românești semnificative. Transportatorii din rețeaua noastră acoperă toate provinciile irlandeze: Leinster (Dublin, Drogheda, Dundalk), Munster (Cork, Limerick, Waterford), Connacht (Galway, Sligo), Ulster (Donegal - partea din Republic of Ireland). Serviciile disponibile sunt complete: colete personale și comerciale cu tracking, transport mobilă pentru mutări rezidențiale, călătorii regulate confortabile, transport autoturisme. Mulți români se mută permanent în Irlanda pentru cariere long-term sau relocari familiale, necesitând transportatori de încredere. Postezi cererea gratuit cu toate detaliile, primești oferte de la transportatori cu experiență pe ruta România-Irlanda, compari prețuri și servicii, alegi și comunici direct.',
    extraContent: 'Irlanda găzduiește o comunitate românească dinamică de peste 40.000 de persoane, concentrate în Dublin (capitala, hub tech european cu sediile Google, Facebook, Microsoft), Cork (al doilea oraș, port important), Limerick, Galway și Waterford. Românii din Irlanda lucrează în sectoarele IT și tech (Dublin Silicon Docks), industrie farmaceutică, sănătate (HSE angajează activ), construcții, hotelărie și retail. Irlanda atrage tineri români prin salariile competitive, calitatea vieții ridicată și cultura prietenoasă. Distanța România-Irlanda este aproximativ 2900 km, iar transportul include traversare maritimă: 5-7 zile pentru colete, 48-54 ore pentru persoane.\n\nServiciile pe ruta România-Irlanda includ transport colete cu tracking complet (Irlanda fiind în UE nu are restricții vamale post-Brexit ca UK), mutări complete adaptate stilului irlandez, transport persoane cu microbuze moderne care fac trecere prin Eurotunnel și ferry către Dublin sau Rosslare, plus transport auto. Spre deosebire de UK, Irlanda este parte integrantă a UE, ceea ce simplifică considerabil formalitățile vamale și permite circulație liberă a bunurilor pentru consum personal.\n\nDe ce Curierul Perfect pentru ruta România-Irlanda: transportatori cu experiență vastă pe rutele irlandeze, prețuri competitive cu economii substanțiale față de companii internaționale, comunicare directă în română, recenzii verificate de la sute de clienți români din Dublin, Cork și alte orașe, consiliere completă pentru relocare. Postează cererea ta gratuit acum și primește în câteva ore oferte personalizate pentru ruta România-Irlanda.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii confortabile', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare autoturisme', icon: 'masini' },
    ],
    benefits: [
      'Platformă gratuită',
      'Dublin, Cork, Galway, Limerick',
      'Transportatori cu experiență',
      'Comunicare în română',
      'Recenzii reale',
      'Tu alegi oferta potrivită',
    ],
    cities: [
      { ro: 'București', eu: 'Dublin' },
      { ro: 'Cluj-Napoca', eu: 'Cork' },
      { ro: 'Timișoara', eu: 'Galway' },
      { ro: 'Iași', eu: 'Limerick' },
      { ro: 'Brașov', eu: 'Waterford' },
      { ro: 'Constanța', eu: 'Drogheda' },
    ],
    faq: [
      { q: 'Cum funcționează?', a: 'Postezi cererea gratuit, primești oferte, alegi transportatorul și stabilești detaliile direct cu el.' },
      { q: 'Se pot transporta bunuri voluminoase?', a: 'Da, mulți transportatori pot prelua colete mari. Postează cererea cu detalii complete.' },
    ],
  },
  'romania-norvegia': {
    country: 'Norvegia',
    flag: 'no',
    title: 'Transport România - Norvegia ✓ Colete, Mobilă, Persoane | Oferte Gratuite',
    metaDescription: '🚚 Transport România - Norvegia (Oslo, Bergen, Trondheim). Compari gratuit oferte de la curieri verificați. Preț fix, fără comision. Postează cererea în 2 minute!',
    heroTitle: 'Transport România - Norvegia',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Norvegia',
    intro: 'Norvegia, cu salariile dintre cele mai mari din Europa și peisaje spectaculoase, atrage mulți români pentru oportunități de muncă în construcții, oil & gas, hospitality, healthcare și alte sectoare. Standard de viață ridicat și sistemul social avansat fac Norvegia o destinație premium. Platforma Curierul Perfect te conectează cu transportatori specializați pe rutele nordice care înțeleg particularitățile transportului spre Norvegia. Distanța lungă și condițiile meteo specifice nordului (mai ales iarna) necesită transportatori experimentati cu vehicule echipate corespunzător. Transportatorii noștri acoperă toate regiunile Norvegiei: Oslo și Viken (sud-estul, zona capitală), Vestland cu Bergen (coasta de vest), Trøndelag cu Trondheim (centrul), Rogaland cu Stavanger (sud-vestul, zona petroului), Nordland, Troms și Finnmark (nordul extrem). Serviciile includ: colete de toate dimensiunile, transport mobilă pentru relocari, călătorii regulate (adesea cu opriri intermediare), transport echipamente speciale pentru lucrătorii din construcții sau industry. Mulți români lucrează sezonier în Norvegia, necesitând transport de bagaje și echipamente. Transportatorii pot oferi și stocare temporară pentru bunuri. Timpii de livrare variază între 3-5 zile depending on destinație și condiții meteo. Postezi cererea cu detalii despre destinație și tip transport, primești oferte de la transportatori cu experiență nordică, compari și alegi.',
    extraContent: 'Norvegia atrage tot mai mulți români datorită salariilor printre cele mai mari din Europa și calității vieții remarcabile. Comunitatea românească din Norvegia este de peste 15.000 de persoane, concentrate în Oslo (capitala), Bergen (al doilea oraș, port istoric), Trondheim, Stavanger (centrul industriei petroliere) și Tromsø. Românii din Norvegia lucrează în sectoarele construcții (cerere mare datorită boom-ului imobiliar), industrie petrolieră offshore, sănătate, IT, pescuit comercial și turism (mai ales sezonier în destinațiile fjord). Norvegia nu este în UE dar este parte din EEA și Schengen. Distanța România-Norvegia este aproximativ 2700 km, cu transport 5-7 zile pentru colete și 50-58 ore pentru persoane.\n\nServiciile pe ruta România-Norvegia includ transport colete cu vămuire EEA, mutări complete cu consiliere pentru relocare definitivă, transport persoane cu microbuze adaptate distanțelor lungi, plus transport auto specializat. Norvegia aplică taxe vamale specifice pentru anumite categorii de bunuri datorită statutului non-UE (EEA cu acorduri speciale), iar transportatorii noștri oferă consiliere completă pentru documentația necesară și calculul taxelor.\n\nDe ce Curierul Perfect pentru ruta România-Norvegia: transportatori specializați cu experiență nordică solidă, prețuri competitive pentru o destinație complexă, comunicare directă în română, recenzii verificate de la clienți români din Oslo și alte orașe, consiliere completă pentru documentația vamală non-UE. Postează cererea ta gratuit și primește oferte personalizate pentru ruta România-Norvegia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii regulate', icon: 'persoane' },
      { name: 'Marfă Specială', description: 'Transport echipamente', icon: 'paleti' },
    ],
    benefits: [
      'Platformă gratuită',
      'Acoperire Oslo, Bergen, Stavanger',
      'Transportatori experimentați pe rute nordice',
      'Suport în română',
      'Recenzii verificate',
      'Compari oferte gratuit',
    ],
    cities: [
      { ro: 'București', eu: 'Oslo' },
      { ro: 'Cluj-Napoca', eu: 'Bergen' },
      { ro: 'Timișoara', eu: 'Trondheim' },
      { ro: 'Iași', eu: 'Stavanger' },
      { ro: 'Brașov', eu: 'Drammen' },
      { ro: 'Constanța', eu: 'Kristiansand' },
    ],
    faq: [
      { q: 'Cum funcționează?', a: 'Postezi cererea gratuit, transportatorii îți trimit oferte, tu alegi și stabilești detaliile direct cu transportatorul.' },
      { q: 'Este transport în sezonul de iarnă?', a: 'Da, transportatorii noștri operează tot anul. Timpii pot varia în funcție de condițiile meteo.' },
    ],
  },
  'romania-suedia': {
    country: 'Suedia',
    flag: 'se',
    title: 'Transport România - Suedia | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Suedia. Stockholm, Göteborg, Malmö. Platformă gratuită.',
    heroTitle: 'Transport România - Suedia',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Suedia',
    intro: 'Suedia oferă oportunități excelente și un stil de viață de calitate superioară pentru români, cu echilibru work-life remarcabil, sistem social avansat și societate multiculturală deschisă. De la Stockholm (capitala tech și financială - Spotify, Klarna, Ericsson au sediile aici) la Göteborg (al doilea city, centrul auto - Volvo), Malmö (sud, aproape de Danemarca via podul Oresund), Uppsala (oraș universitar prestigios), Linköping (și Örebro, centro importante, românii găsesc comunități și job-uri. Platforma Curierul Perfect te conectează cu transportatori experientati pe ruta România-Suedia care navighetează distanța lungă și condițiile nordice eficient. Transportatorii acoperă toate regiunile: Svealand (Stockholm, Uppsala, Västmanland), Götaland (Göteborg, Malmö, Linköping), Norrland (nordul vast cu cites precum Umeå și Luleå). Serviciile disponibile: colete și pachete cu tracking, transport mobilă pentru relocari complete, călătorii regulate confortabile, transport documente. Suedia atrage români pentru joburi în IT, healthcare (sjuksköterskor - asistente medicale sunt căutate), construcții, manufacturingautomotive. Mulți transportatori oferă servicii de împachetare și protecție suplimentară pentru transportul lung. Timpii de livrare: 2-4 zile depending on rută exactă. Postezi gratuit cererea detaliată, primești oferte de la transportatori cu experiență nordică, compari prețurile și recenziile, alegi și stabilești programul.',
    extraContent: 'Suedia găzduiește o comunitate românească activă de peste 20.000 de persoane, concentrate în Stockholm (capitala, hub financiar și tech), Göteborg (al doilea oraș, port industrial cu fabrica Volvo), Malmö (poartă spre Danemarca via Podul Öresund), Uppsala (centru universitar) și Linköping. Românii din Suedia lucrează în sectoarele IT (Stockholm Silicon Valley), inginerie auto (Volvo, Scania), sănătate, construcții, hotelărie și retail. Suedia este parte din UE și Schengen, simplificând transportul. Distanța România-Suedia este aproximativ 2200 km, cu transport 4-6 zile pentru colete și 38-44 ore pentru persoane.\n\nServiciile pe ruta România-Suedia includ transport colete cu tracking complet (fără controale vamale în UE), mutări complete cu echipe specializate în relocare la stilul scandinav (mobilă modulară IKEA, biciclete, schiuri), transport persoane cu microbuze moderne, plus transport auto. Suedia fiind în UE permite circulație liberă a bunurilor pentru consum personal, fără restricții vamale sau taxe suplimentare.\n\nDe ce Curierul Perfect pentru ruta România-Suedia: transportatori cu experiență nordică solidă, prețuri competitive pentru distanțele lungi, comunicare directă în română, recenzii verificate de la clienți români din Stockholm, Göteborg și alte orașe, consiliere completă pentru relocare în țară scandinavă. Postează cererea ta gratuit și primește în câteva ore oferte personalizate pentru ruta România-Suedia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii confortabile', icon: 'persoane' },
      { name: 'Documente', description: 'Transport documente', icon: 'documente' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Stockholm, Göteborg, Malmö',
      'Transportatori cu experiență nordică',
      'Comunicare în română',
      'Recenzii reale de la clienți',
      'Tu alegi transportatorul',
    ],
    cities: [
      { ro: 'București', eu: 'Stockholm' },
      { ro: 'Cluj-Napoca', eu: 'Göteborg' },
      { ro: 'Timișoara', eu: 'Malmö' },
      { ro: 'Iași', eu: 'Uppsala' },
      { ro: 'Brașov', eu: 'Linköping' },
      { ro: 'Constanța', eu: 'Örebro' },
    ],
    faq: [
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, primești oferte de la transportatori, alegi și stabilești detaliile direct cu transportatorul ales.' },
      { q: 'Cât durează transportul?', a: 'Depinde de rută și condițiile meteo. În medie 2-4 zile. Discută cu transportatorul pentru estimări.' },
    ],
  },
  'romania-danemarca': {
    country: 'Danemarca',
    flag: 'dk',
    title: 'Transport România - Danemarca | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Danemarca. Copenhaga, Aarhus, Odense. Platformă gratuită.',
    heroTitle: 'Transport România - Danemarca',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Danemarca',
    intro: 'Danemarca, cunoscută pentru calitatea vieții ridicate, sistemul hygge, și oportunități economice excelente, atrage tot mai mulți români. Cu Copenhaga (capitala cosmopolită și hub tech), Aarhus (al doilea city, centru universitar și cultural), Odense (orașul lui Hans Christian Andersen), Aalborg (nordul), și Esbjerg (coasta de vest, port major), Danemarca oferă diversitate de oportunități. Platforma Curierul Perfect facilitează conectarea cu transportatori verificați pe ruta România-Danemarca. Transportatorii din rețeaua noastră cunosc bine rutele prin Germania spre Danemarca și pot asigura transport efficient via autostrada sau ferry. Acoperim toate regiunile daneze: Hovedstaden (Copenhaga și area metropolită), Midtjylland (Aarhus, Silkeborg, centrul țării), Nordjylland (Aalborg, northern peninsula), Syddanmark (Odense, Esbjerg, sudul), Sjælland (insula cu Roskilde și Køge). Serviciile disponibile: colete personale și comerciale, transport mobilă pentru mutări, călătorii regulate, marfă business. Danemarca are cerere de lucrători în healthcare, construcții, agricultură, IT, atrăgând români pentru work sezonier sau permanent. Mulți transportatori fac curse săptămânale, asigurând disponibilitate constantă. Postezi cererea gratuit cu detalii despre ce trebuie transportat, primești oferte competitive, compari și alegi transportatorul potrivit.',
    extraContent: 'Danemarca găzduiește o comunitate românească dinamică de peste 12.000 de persoane, concentrate în Copenhaga (capitala, hub financiar și creativ), Aarhus (al doilea oraș, centru universitar), Odense (orașul natal Hans Christian Andersen), Aalborg și Esbjerg. Românii din Danemarca lucrează în sectoarele construcții, sănătate, IT, agricultură (mai ales fermele de porci și producția de lactate), hotelărie și industrie alimentară. Danemarca atrage prin calitatea vieții ridicată, sistemul social generos și echilibrul work-life. Danemarca este parte din UE și Schengen. Distanța România-Danemarca este aproximativ 1900 km, cu transport 3-5 zile pentru colete și 32-38 ore pentru persoane.\n\nServiciile pe ruta România-Danemarca includ transport colete cu tracking complet (UE fără controale), mutări complete adaptate stilului danez (design minimalist, biciclete, mobilă scandinavă), transport persoane cu microbuze moderne care fac trecere prin Germania și Podul Öresund (din Suedia) sau ferry, plus transport auto. Danemarca fiind în UE simplifică formalitățile vamale și permite circulație liberă pentru consum personal.\n\nDe ce Curierul Perfect pentru ruta România-Danemarca: transportatori cu experiență scandinavă, prețuri competitive cu economii substanțiale față de companii internaționale, comunicare directă în română, recenzii verificate de la clienți români din Copenhaga și alte orașe, consiliere completă pentru relocare. Postează cererea ta gratuit acum și primește oferte personalizate pentru ruta România-Danemarca.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii regulate', icon: 'persoane' },
      { name: 'Marfă Comercială', description: 'Transport business', icon: 'paleti' },
    ],
    benefits: [
      'Platformă gratuită',
      'Copenhaga, Aarhus, Odense, Aalborg',
      'Transportatori verificați',
      'Suport în română',
      'Recenzii reale',
      'Comunicare directă',
    ],
    cities: [
      { ro: 'București', eu: 'Copenhaga' },
      { ro: 'Cluj-Napoca', eu: 'Aarhus' },
      { ro: 'Timișoara', eu: 'Odense' },
      { ro: 'Iași', eu: 'Aalborg' },
      { ro: 'Brașov', eu: 'Esbjerg' },
      { ro: 'Constanța', eu: 'Randers' },
    ],
    faq: [
      { q: 'Cum funcționează?', a: 'Postezi cererea gratuit, primești oferte de la transportatori, alegi oferta potrivită și stabilești detaliile direct.' },
      { q: 'Pot transporta mobilă?', a: 'Da, mulți transportatori din platformă sunt specializați în mutări și transport mobilă. Postează cererea cu detalii.' },
    ],
  },
  'romania-finlanda': {
    country: 'Finlanda',
    flag: 'fi',
    title: 'Transport România - Finlanda | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Finlanda. Helsinki, Tampere, Turku. Platformă gratuită.',
    heroTitle: 'Transport România - Finlanda',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Finlanda',
    intro: 'Finlanda, cu sistemul educațional de top mondial, industria tech puternică (Nokia, rovio - Angry Birds, Supercell), și calitatea vieții excepțională, atrage tot mai mulți români, special în domenii IT, engineering, healthcare și educație. Helsinki (capitala și centrul tech), Tampere (al doilea city, hub industrial și IT), Turku (coasta de sud-vest, cel mai vechi city), Oulu (nordul, centru tech și universitar), Jyväskylă și Lahti oferă oportunități diverse. Platforma Curierul Perfect te conectează cu transportatori specializati pe rutele nordice spre Finlanda, cea mai nordică destinație din platforma noastră. Distanța lungă și condițiile extreme de iarnă (temperaturi foarte scăzute, zăpadă abundentă) necesită transportatori cu vehicule echipate special și experiență vastă. Transportatorii acoperă toate regiunile: Uusimaa (Helsinki și south coast), Pirkanmaa (Tampere), Varsinais-Suomi (Turku), Pohjois-Pohjanmaa (Oulu, nordul), Laponia (extremul nord cu Rovaniemi). Serviciile includ: colete sigure, transport mobilă, călătorii (rare dar disponibile), transport echipamente electronice (Finlanda importă tech). Mulți români merg pentru jobs în IT (Helsinki are startups și companii mari), nursing (sistem healthcare puternic), engineering. Timpii de livrare: 3-5 zile sau mai mult depending on destinație nordică și season. Postezi cererea, primești oferte de la transportatori cu experiență finlandeză, alegi based on recenzii.',
    extraContent: 'Finlanda atrage o comunitate românească în creștere, estimată la peste 8.000 de persoane, concentrate în Helsinki (capitala, hub tech și design), Espoo (al doilea oraș, sediul Nokia), Tampere (centru industrial), Turku (vechea capitală) și Oulu. Românii din Finlanda lucrează în sectoarele IT (Nokia, Supercell, Rovio), inginerie, sănătate, educație (sistemul finlandez de top mondial), construcții și industrie tech. Finlanda atrage prin sistem de educație excelent, salarii competitive și calitate ridicată a vieții. Finlanda este parte din UE și Schengen. Distanța România-Finlanda este aproximativ 2500 km, cu transport 5-7 zile pentru colete și 46-52 ore pentru persoane (incluzând trecere prin Baltică).\n\nServiciile pe ruta România-Finlanda includ transport colete cu tracking complet (UE fără controale vamale), mutări complete adaptate stilului nordic, transport persoane cu microbuze moderne care fac trecere prin Polonia și Baltică (ferry Tallinn-Helsinki) sau prin Suedia și Podul Öresund + ferry, plus transport auto. Finlanda fiind în UE simplifică toate formalitățile vamale, iar bunurile pentru consum personal circulă liber.\n\nDe ce Curierul Perfect pentru ruta România-Finlanda: transportatori cu experiență nordică solidă pe rute lungi, prețuri competitive pentru o destinație complexă geografic, comunicare directă în română, recenzii verificate de la clienți români din Helsinki și alte orașe, consiliere completă pentru relocare. Postează cererea ta gratuit și primește oferte personalizate pentru ruta România-Finlanda.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii confortabile', icon: 'persoane' },
      { name: 'Electronice', description: 'Transport echipamente electronice', icon: 'electronice' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Helsinki, Tampere, Turku, Oulu',
      'Transportatori cu experiență nordică',
      'Recenzii verificate',
      'Suport în română',
      'Tu alegi oferta potrivită',
    ],
    cities: [
      { ro: 'București', eu: 'Helsinki' },
      { ro: 'Cluj-Napoca', eu: 'Tampere' },
      { ro: 'Timișoara', eu: 'Turku' },
      { ro: 'Iași', eu: 'Oulu' },
      { ro: 'Brașov', eu: 'Jyväskylä' },
      { ro: 'Constanța', eu: 'Lahti' },
    ],
    faq: [
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, primești oferte de la transportatori verificați, alegi oferta potrivită și stabilești detaliile.' },
      { q: 'Există transport în iarna nordică?', a: 'Da, transportatorii operează tot anul cu experiență pe rute nordice. Timpii pot varia în funcție de condițiile meteo.' },
    ],
  },
  'romania-grecia': {
    country: 'Grecia',
    flag: 'gr',
    title: 'Transport România - Grecia | Colete, Mobilă, Persoane',
    metaDescription: 'Găsește transportatori pentru ruta România - Grecia. Atena, Salonic, Patras. Platformă gratuită.',
    heroTitle: 'Transport România - Grecia',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Grecia',
    intro: 'Grecia, țara vecină cu legături istorice și culturale strânse cu România, este o destinație accesibilă și populară. Distanța relativ scurtă (Constanța-Salonic este doar câteva ore) face ca transportul să fie rapid și eficient. Platforma Curierul Perfect te conectează cu transportatori verificați pe ruta România-Grecia. Atena (capitala și metropola cu peste 3 milioane locuitori), Salonic (al doilea city, centrul nordului), Patras (portul major spre Italia), Heraklion (Creta), Larissa și Volos (Tesalia) sunt principale destinații. Transportatorii din rețeaua noastră acoperă întreaga Grecie continentală și pot asigura conexiuni spre insulele majore (Creta, Rhodos, Corfu, Mykonos, Santorini prin ferry ports). Serviciile disponibile: colete frecvente (mulți greci de origine română sau români în Grecia trimit regular), transport mobilă pentru relocari, călătorii confortabile, marfă comercială. Grecia este populară pentru turism dar și pentru relocari permanente datorită climei mediteraneene, costului de viață relativ scăzut, și stilului de viață relaxat. Mulți români deschid businesses în turism sau se mută pentru pensie. Timpii de livrare: 1-3 zile depending on destinație exactă. Postezi cererea gratuit, primești oferte rapid de la transportatori cu curse regulate, compari și alegi.',
    extraContent: 'Grecia găzduiește o comunitate românească activă de peste 35.000 de persoane, concentrate în Atena (capitala, centrul administrativ și economic), Salonic (al doilea oraș, port important în nord), Patras (poartă spre Italia), Heraklion (Creta) și Volos. Românii din Grecia lucrează în sectoarele turism și hotelărie (mai ales sezonier în destinațiile insulare), construcții, agricultură (culegere măsline, citrice), comerț și servicii. Mulți români aleg Grecia ca destinație de vacanță și transport bunuri personale între România și casele de vacanță sau familia stabilită acolo. Grecia este parte din UE și Schengen. Distanța România-Grecia este relativ redusă (1200-1500 km până la Atena), cu transport 2-4 zile pentru colete și 22-28 ore pentru persoane.\n\nServiciile pe ruta România-Grecia includ transport colete cu tracking complet (UE fără controale), mutări complete pentru românii care se relochează în Grecia sau revin în țară, transport persoane cu microbuze regulate care pleacă din mai multe orașe românești, plus transport auto. Grecia fiind în UE permite circulație liberă, iar trecerea se face prin Bulgaria (ruta principală) sau Serbia-Macedonia de Nord.\n\nDe ce Curierul Perfect pentru ruta România-Grecia: transportatori cu curse regulate pe ruta sud-europeană, prețuri competitive datorită distanței moderate, comunicare directă în română, recenzii verificate, flexibilitate maximă pentru transport sezonier (vară). Postează cererea ta gratuit acum și primește oferte personalizate pentru ruta România-Grecia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete frecvent', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii confortabile', icon: 'persoane' },
      { name: 'Marfă', description: 'Transport marfă comercială', icon: 'paleti' },
    ],
    benefits: [
      'Platformă gratuită',
      'Atena, Salonic, insulele grecești',
      'Rută relativ scurtă',
      'Transportatori verificați',
      'Recenzii reale',
      'Comunicare în română',
    ],
    cities: [
      { ro: 'București', eu: 'Atena' },
      { ro: 'Constanța', eu: 'Salonic' },
      { ro: 'Iași', eu: 'Patras' },
      { ro: 'Brașov', eu: 'Heraklion' },
      { ro: 'Cluj-Napoca', eu: 'Larissa' },
      { ro: 'Timișoara', eu: 'Volos' },
    ],
    faq: [
      { q: 'Cum funcționează?', a: 'Postezi cererea gratuit, primești oferte de la transportatori, alegi și stabilești detaliile direct cu transportatorul ales.' },
      { q: 'Există transport spre insule?', a: 'Da, unii transportatori pot asigura transport până la porturi pentru insule. Discută detaliile când primești oferte.' },
    ],
  },
  'romania-portugalia': {
    country: 'Portugalia',
    flag: 'pt',
    title: 'Transport România - Portugalia ✓ Colete, Mobilă | Curieri Verificați',
    metaDescription: '🚚 Transport rapid România - Portugalia (Lisabona, Porto, Faro). Compari oferte gratuite. Livrare 3-4 zile. Plătești direct curierul. Postează acum!',
    heroTitle: 'Transport România - Portugalia',
    heroSubtitle: 'Găsește transportatori pentru ruta România - Portugalia',
    intro: 'Portugalia, cu climă blândă, costuri de viață accesibile comparativ cu restul Europei de Vest, și oportunități în creștere, devine tot mai populară printre români. De la Lisabona (capitala vibrantă și centrul tech - Lisbon Web Summit, startups), Porto (nordul, centrul industrial și cultural, vinuri Port), Braga (city istoric și universitar), la Faro și Algarve (sudul turistic), românii găsesc comunități prietenoase. Platforma Curierul Perfect te ajută să găsești transportatori pentru ruta România-Portugalia, una dintre cele mai lungi din platforma noastră. Distanța considerabilă necesită transportatori experiențati pe rute lungi europene, cu vehicule în stare excellentă și planificare atentă. Transportatorii acoperă toate regiunile portugheze: Norte (Porto, Braga, Guimarães, Vila Real), Centro (Coimbra, Aveiro, Viseu), Lisboa e Vale do Tejo (Lisabona, Setúbal), Alentejo (interior sudul), Algarve (coasta sudică), plus insulele Madeira și Azore prin ferry connections. Serviciile disponibile: colete de orice dimensiune, transport mobilă pentru relocari complete (mulți români se mută permanent), călătorii pe distanță lungă cu opriri, transport autoturisme. Portugalia atrage pentru lifestyle relaxat, comunitate expat mare, clima plăcută tot anul. Timpii de livrare: 3-5 zile depending on rută și trafic. Postezi cererea detaliată, primești oferte de la transportatori cu experiență pe rute lungi, compari și alegi.',
    extraContent: 'Portugalia găzduiește o comunitate românească dinamică de peste 35.000 de persoane, concentrate în Lisabona (capitala, centru economic și turistic), Porto (al doilea oraș, port atlantic), Coimbra (centru universitar), Braga, Faro (Algarve) și Funchal (Madeira). Românii din Portugalia lucrează în sectoarele turism și hotelărie (mai ales Algarve și Lisabona), construcții (boom imobiliar), agricultură, servicii și tot mai mult IT (Lisabona devenită hub tech european). Portugalia atrage și pensionari români prin programul Non-Habitual Resident cu beneficii fiscale și climat blând. Portugalia este parte din UE și Schengen. Distanța România-Portugalia este aproximativ 3400 km, una dintre cele mai lungi rute europene, cu transport 5-7 zile pentru colete și 50-58 ore pentru persoane.\n\nServiciile pe ruta România-Portugalia includ transport colete cu tracking complet (UE fără controale vamale), mutări complete pentru relocarea familiilor sau pensionarilor, transport persoane cu microbuze adaptate distanțelor lungi (cu pauze regulate și confort sporit), plus transport auto. Portugalia fiind în UE permite circulație liberă a bunurilor pentru consum personal, iar trecerea se face prin Spania (singura cale terestră).\n\nDe ce Curierul Perfect pentru ruta România-Portugalia: transportatori specializați în rute lungi vest-europene, prețuri competitive datorită scării transporturilor, comunicare directă în română, recenzii verificate de la clienți români din Lisabona, Porto și alte orașe, consiliere completă pentru relocare. Postează cererea ta gratuit și primește oferte personalizate pentru ruta România-Portugalia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport Mobilă', description: 'Găsește transportatori pentru mutări', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Călătorii pe distanță lungă', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare autoturisme', icon: 'masini' },
    ],
    benefits: [
      'Platformă gratuită de conectare',
      'Lisabona, Porto, Braga, Faro',
      'Transportatori cu experiență pe rute lungi',
      'Comunicare în română',
      'Recenzii reale de la clienți',
      'Tu alegi oferta potrivită',
    ],
    cities: [
      { ro: 'București', eu: 'Lisabona' },
      { ro: 'Cluj-Napoca', eu: 'Porto' },
      { ro: 'Timișoara', eu: 'Braga' },
      { ro: 'Iași', eu: 'Coimbra' },
      { ro: 'Brașov', eu: 'Faro' },
      { ro: 'Constanța', eu: 'Aveiro' },
    ],
    faq: [
      { q: 'Cum funcționează platforma?', a: 'Postezi cererea gratuit, primești oferte de la transportatori, alegi și stabilești detaliile direct cu transportatorul ales.' },
      { q: 'Cât durează transportul?', a: 'Transportul spre Portugalia durează 3-5 zile în funcție de rută. Discută cu transportatorul pentru estimări exacte.' },
    ],
  },
};

// Export for reuse in sitemap
export const transportRoutes = Object.keys(routesData);

// Generate static params for all routes
export function generateStaticParams() {
  return transportRoutes.map((ruta) => ({ ruta }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }: { params: Promise<{ ruta: string }> }): Promise<Metadata> {
  const { ruta } = await params;
  const data = routesData[ruta];
  
  if (!data) {
    return {
      title: 'Transport România - Europa | Curierul Perfect',
      description: 'Găsește transportatori verificați între România și Europa. Platformă gratuită de conectare.',
    };
  }

  // Route-specific keywords
  const routeKeywords: Record<string, string[]> = {
    'romania-germania': [
      'transport România Germania',
      'curier România Germania',
      'transport colete România Germania',
      'mutare România Germania',
      'transport mobilă România Germania',
      'transport persoane România Germania',
      'microbuz România Germania',
      'transport Berlin',
      'transport München',
      'transport Frankfurt',
      'transport Hamburg',
      'colete București Berlin',
      'colete Cluj München',
      'transport România Berlin',
      'transport România München',
    ],
    'romania-italia': [
      'transport România Italia',
      'curier România Italia',
      'transport colete România Italia',
      'mutare România Italia',
      'transport mobilă România Italia',
      'transport persoane România Italia',
      'microbuz România Italia',
      'transport Roma',
      'transport Milano',
      'transport Torino',
      'colete București Roma',
      'colete Cluj Milano',
      'transport România Roma',
      'transport România Milano',
    ],
    'romania-spania': [
      'transport România Spania',
      'curier România Spania',
      'transport colete România Spania',
      'mutare România Spania',
      'transport mobilă România Spania',
      'transport persoane România Spania',
      'microbuz România Spania',
      'transport Madrid',
      'transport Barcelona',
      'transport Valencia',
      'colete București Madrid',
      'transport România Madrid',
      'transport România Barcelona',
    ],
    'romania-uk': [
      'transport România UK',
      'transport România Anglia',
      'curier România UK',
      'transport colete România UK',
      'mutare România Anglia',
      'transport mobilă România UK',
      'transport persoane România Londra',
      'microbuz România UK',
      'transport Londra',
      'colete București Londra',
      'transport România Londra',
      'transport România Manchester',
    ],
    'romania-franta': [
      'transport România Franța',
      'curier România Franța',
      'transport colete România Franța',
      'mutare România Franța',
      'transport mobilă România Franța',
      'transport persoane România Franța',
      'microbuz România Franța',
      'transport Paris',
      'transport Lyon',
      'colete București Paris',
      'transport România Paris',
    ],
    'romania-austria': [
      'transport România Austria',
      'curier România Austria',
      'transport colete România Austria',
      'mutare România Austria',
      'transport mobilă România Austria',
      'transport persoane România Austria',
      'microbuz România Austria',
      'transport Viena',
      'colete București Viena',
      'transport România Viena',
    ],
  };

  const keywords = routeKeywords[ruta] || [
    `transport România ${data.country}`,
    `curier România ${data.country}`,
    `transport colete România ${data.country}`,
  ];

  return {
    title: data.title,
    description: data.metaDescription,
    keywords,
    openGraph: {
      title: data.title,
      description: data.metaDescription,
      type: 'website',
      locale: 'ro_RO',
      url: `https://curierulperfect.com/transport/${ruta}`,
      siteName: 'Curierul Perfect',
    },
    twitter: {
      card: 'summary_large_image',
      title: data.title,
      description: data.metaDescription,
    },
    alternates: {
      canonical: `https://curierulperfect.com/transport/${ruta}`,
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

export default async function TransportRoutePage({ params }: { params: Promise<{ ruta: string }> }) {
  const { ruta } = await params;
  const data = routesData[ruta];

  if (!data) {
    notFound();
  }

  // Structured data for route
  const routeSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: data.heroTitle,
    description: data.metaDescription,
    provider: {
      '@type': 'Organization',
      name: 'Curierul Perfect',
      url: 'https://curierulperfect.com',
    },
    areaServed: [
      {
        '@type': 'Place',
        name: 'România',
      },
      {
        '@type': 'Place',
        name: data.country,
      },
    ],
    offers: {
      '@type': 'AggregateOffer',
      availability: 'https://schema.org/InStock',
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

  return (
    <div className="min-h-screen bg-slate-950">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(routeSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {/* Hero Section */}
      <section className="relative bg-linear-to-b from-slate-900 to-slate-950 py-16 sm:py-24">
        <div className="absolute inset-0 bg-[url('/img/grid.svg')] opacity-5" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Image src="/img/flag/ro.svg" alt="România" width={48} height={36} className="rounded shadow-lg" />
              <svg className="w-6 h-6 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
              <Image src={`/img/flag/${data.flag}.svg`} alt={data.country} width={48} height={36} className="rounded shadow-lg" />
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-white mb-4">
              {data.heroTitle}
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              {data.heroSubtitle}
            </p>

            <Link
              href="/comanda"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all shadow-lg shadow-orange-500/25"
            >
              Postează cerere gratuită
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <p className="text-lg text-gray-300 leading-relaxed">
            {(() => {
              const anchor = 'mutări rezidențiale complete cu manipulare profesională a mobilei';
              if (ruta === 'romania-uk' && data.intro.includes(anchor)) {
                const [before, after] = data.intro.split(anchor);
                return (
                  <>
                    {before}
                    <a
                      href="https://movingcost.co.uk/"
                      target="_blank"
                      rel="noopener"
                      className="text-orange-400 hover:text-orange-300 underline underline-offset-2"
                    >
                      {anchor}
                    </a>
                    {after}
                  </>
                );
              }
              return data.intro;
            })()}
          </p>
          {data.extraContent && (
            <div className="mt-6 space-y-5 text-gray-300 leading-relaxed">
              {data.extraContent.split('\n\n').map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          )}
          <div className="mt-8 space-y-5 text-gray-300 leading-relaxed">
            <h2 className="text-xl sm:text-2xl font-bold text-white pt-4">
              Cum decurge un transport Curierul Perfect spre {data.country}
            </h2>
            <p>
              Procesul de transport pe ruta România - {data.country} prin platforma Curierul Perfect este conceput pentru maximă simplitate și transparență. În primul pas, completezi formularul de cerere cu detaliile transportului: tipul (colete, mobilă, persoane, auto), dimensiunile aproximative, greutatea estimată, adresele de ridicare și livrare, plus data dorită. Cererea ta devine vizibilă pentru toți transportatorii verificați care operează pe ruta România-{data.country}. În câteva ore, primești între 3 și 10 oferte personalizate cu prețuri detaliate, timp estimat de livrare și recenziile transportatorilor. Compari toate ofertele într-un singur loc, vezi profilurile complete ale transportatorilor cu istoricul de curse și rating-ul mediu, apoi alegi oferta care îți convine după preț, recenzii și disponibilitate.
            </p>
            <p>
              După ce ai ales transportatorul, comunicarea se face direct prin sistemul integrat de mesagerie al platformei - fără intermediari, fără comisioane ascunse. Transportatorul te contactează pentru a confirma toate detaliile finale: ora exactă de ridicare, instrucțiuni speciale pentru ambalare sau manipulare, modalitatea de plată preferată, contact al destinatarului din {data.country}. Pe parcursul transportului primești actualizări regulate prin SMS sau email cu locația vehiculului și estimarea de sosire. La destinație, transportatorul contactează destinatarul cu 1-2 ore înainte de livrare pentru a confirma disponibilitatea. După confirmarea livrării, ai posibilitatea să lași o recenzie publică pentru transportator, ajutând astfel comunitatea de utilizatori și consolidând reputația transportatorilor profesioniști.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white pt-4">
              Asigurare, siguranță și garanții pe ruta România - {data.country}
            </h2>
            <p>
              Siguranța bunurilor și a pasagerilor pe ruta România-{data.country} este prioritatea absolută a transportatorilor din platforma Curierul Perfect. Toți transportatorii verificați dețin asigurări complete: asigurare CMR (Convention relative au contrat de transport international de Marchandises par Route) pentru transport marfă internațional, asigurare RCA valabilă pentru toate țările tranzitate, asigurare Casco pentru vehiculele utilizate și asigurări de răspundere civilă pentru pasageri în cazul transportului de persoane. Pentru transporturile cu valoare deosebită, recomandăm asigurarea suplimentară la valoarea declarată, care acoperă integral costul bunurilor în caz de daune sau pierderi. Procesul de despăgubire este simplu și transparent: în caz de incident, transportatorul documentează situația prin fotografii și raport, iar compania de asigurare procesează rapid claim-ul cu sprijinul echipei noastre de suport.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white pt-4">
              Sfaturi practice pentru transport reușit pe ruta România - {data.country}
            </h2>
            <p>
              Pentru o experiență de transport fără probleme pe ruta România-{data.country}, recomandăm câteva sfaturi verificate de mii de clienți: planifică transportul cu cel puțin 7-10 zile înainte pentru a primi cele mai bune oferte și a avea timp pentru organizare, mai ales în perioadele aglomerate (vară, sărbători, început de an școlar). Ambalează corespunzător toate bunurile: folosește cutii rezistente de carton dublu pentru obiecte fragile, învelește mobila cu folie cu bule și pături protectoare, etichetează clar fiecare colet cu numele expeditorului, destinatarului și adresa completă. Pentru transport persoane spre {data.country}, pregătește un mic bagaj de mână cu acte, telefon, încărcător, gustări și apă, deoarece pauzele sunt prevăzute la fiecare 4-5 ore. Verifică valabilitatea documentelor de identitate (carte de identitate sau pașaport) cu cel puțin 6 luni înainte de expirare. Păstrează contactul permanent cu transportatorul prin telefon sau aplicația de mesagerie a platformei pentru actualizări în timp real.
            </p>
            <p>
              Pentru cei care trimit pachete familiei în {data.country} în mod regulat, considerați un cont permanent pe Curierul Perfect pentru a accesa oferte preferențiale, istoric complet al transporturilor anterioare și transportatori de încredere cu care ați colaborat. Mulți români din {data.country} ne aleg lunar pentru produse tradiționale românești (mezeluri, brânză, dulciuri, conserve făcute în casă), cadouri pentru ocazii speciale, documente importante, medicamente disponibile doar în România sau bunuri personale rămase acasă. Comunitatea românească din {data.country} a construit o rețea solidă de transportatori de încredere prin intermediul platformei noastre, iar tu te poți bucura de aceeași calitate și transparență. Începe acum prin a completa formularul de cerere - este gratuit, durează 2 minute și deschide accesul la cea mai mare rețea de transportatori români verificați pe ruta România-{data.country}. Echipa de suport Curierul Perfect este disponibilă zilnic prin telefon, email și chat pentru orice întrebare sau asistență.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 sm:py-16 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Servicii disponibile pe ruta România - {data.country}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.services.map((service, idx) => {
              const colors = [
                { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'hover:border-blue-500/30' },
                { bg: 'bg-amber-500/20', text: 'text-amber-400', border: 'hover:border-amber-500/30' },
                { bg: 'bg-emerald-500/20', text: 'text-emerald-400', border: 'hover:border-emerald-500/30' },
                { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'hover:border-purple-500/30' },
              ];
              const colorScheme = colors[idx % colors.length];
              
              return (
                <div key={idx} className={`bg-slate-800/50 rounded-2xl p-6 border border-white/10 ${colorScheme.border} transition-all group`}>
                  <div className={`w-14 h-14 ${colorScheme.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <ServiceIcon service={service.icon} className={`w-7 h-7 ${colorScheme.text}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{service.name}</h3>
                  <p className="text-sm text-gray-400">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            De ce să alegi Curierul Perfect?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.benefits.map((benefit, idx) => {
              // Different icons for different benefits
              const icons = [
                // Free/Gratuit
                <svg key="free" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H5.25a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125h-18c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                </svg>,
                // Verified/Shield
                <svg key="verified" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                </svg>,
                // Chat/Communication
                <svg key="chat" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
                </svg>,
                // Clock/Fast
                <svg key="clock" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>,
                // Star/Rating
                <svg key="star" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                </svg>,
                // Check/Choice
                <svg key="check" className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
                </svg>,
              ];
              const colors = ['text-emerald-400', 'text-blue-400', 'text-purple-400', 'text-orange-400', 'text-yellow-400', 'text-cyan-400'];
              const bgColors = ['bg-emerald-500/20', 'bg-blue-500/20', 'bg-purple-500/20', 'bg-orange-500/20', 'bg-yellow-500/20', 'bg-cyan-500/20'];
              
              return (
                <div key={idx} className="flex items-start gap-3 p-4 bg-slate-800/30 rounded-xl border border-white/5 hover:border-white/10 transition-all">
                  <div className={`w-8 h-8 ${bgColors[idx % bgColors.length]} rounded-lg flex items-center justify-center shrink-0`}>
                    <span className={colors[idx % colors.length]}>{icons[idx % icons.length]}</span>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{benefit}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Routes */}
      <section className="py-12 sm:py-16 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Rute populare România - {data.country}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {data.cities.map((route, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <Image src="/img/flag/ro.svg" alt="RO" width={24} height={18} className="rounded" />
                  <span className="text-white font-medium">{route.ro}</span>
                </div>
                <svg className="w-5 h-5 text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
                <div className="flex items-center gap-3">
                  <span className="text-white font-medium">{route.eu}</span>
                  <Image src={`/img/flag/${data.flag}.svg`} alt={data.country} width={24} height={18} className="rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Întrebări frecvente
          </h2>
          <div className="space-y-4">
            {data.faq.map((item, idx) => (
              <details key={idx} className="group bg-slate-800/50 rounded-xl border border-white/10 overflow-hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer list-none">
                  <h3 className="text-white font-medium pr-4">{item.q}</h3>
                  <svg className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-5 pb-5">
                  <p className="text-gray-400">{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Pregătit să găsești transportatori pentru {data.country}?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            Postează cererea ta gratuit și primește oferte de la transportatori verificați.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/comanda"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all"
            >
              Postează cerere gratuită
            </Link>
            <Link
              href="/cum-functioneaza"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl transition-all border border-white/10"
            >
              Cum funcționează?
            </Link>
          </div>
        </div>
      </section>

      {/* Other Routes */}
      <section className="py-12 sm:py-16 bg-slate-900/50 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-white text-center mb-8">
            Alte rute populare din România
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {Object.entries(routesData)
              .filter(([key]) => key !== ruta)
              .map(([key, route]) => (
                <Link
                  key={key}
                  href={`/transport/${key}`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 hover:bg-slate-800 rounded-lg border border-white/10 transition-all"
                >
                  <Image src={`/img/flag/${route.flag}.svg`} alt={route.country} width={20} height={15} className="rounded" />
                  <span className="text-sm text-gray-300">{route.country}</span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
