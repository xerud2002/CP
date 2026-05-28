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
    title: 'Transport RomÃ¢nia - Germania | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori verificaÈ›i pentru colete, mobilÄƒ sau cÄƒlÄƒtorii Ã®ntre RomÃ¢nia È™i Germania. PlatformÄƒ gratuitÄƒ de conectare.',
    heroTitle: 'Transport RomÃ¢nia - Germania',
    heroSubtitle: 'ConectÄƒm clienÈ›i cu transportatori pe ruta RomÃ¢nia - Germania',
    intro: 'Germania este una dintre cele mai populare destinaÈ›ii pentru transportul din RomÃ¢nia, gÄƒzduind peste 800.000 de romÃ¢ni. Platforma Curierul Perfect te ajutÄƒ sÄƒ gÄƒseÈ™ti transportatori verificaÈ›i care opereazÄƒ pe aceastÄƒ rutÄƒ frecventÄƒ. Fie cÄƒ trebuie sÄƒ trimiÈ›i colete personale cÄƒtre familie È™i prieteni, sÄƒ muÈ›i mobila pentru o relocare Ã®n oraÈ™e precum Berlin, MÃ¼nchen sau Frankfurt, sau sÄƒ gÄƒseÈ™ti transport persoane pentru cÄƒlÄƒtorii regulate, platforma noastrÄƒ conecteazÄƒ gratuit clienÈ›i cu transportatori profesioniÈ™ti. Germania oferÄƒ oportunitÄƒÈ›i excelente de muncÄƒ È™i studii, iar nevoile de transport Ã®ntre cele douÄƒ È›Äƒri cresc constant. Transportatorii din platforma noastrÄƒ acoperÄƒ toate marile oraÈ™e germane: Berlin, MÃ¼nchen, Frankfurt, Hamburg, KÃ¶ln, Stuttgart, Dortmund, DÃ¼sseldorf È™i Bremen. Procesul este simplu È™i transparent: postezi cererea ta gratuit, primeÈ™ti oferte personalizate de la transportatori cu experienÈ›Äƒ, compari preÈ›urile È™i serviciile, apoi alegi oferta care È›i se potriveÈ™te cel mai bine. Comunicarea se face direct cu transportatorul, fÄƒrÄƒ intermediari, ceea ce asigurÄƒ flexibilitate maximÄƒ È™i costuri reduse. Transportatorii din reÈ›eaua noastrÄƒ sunt verificaÈ›i È™i au recenzii reale de la clienÈ›i anteriori, oferindu-È›i siguranÈ›a cÄƒ bunurile tale vor fi transportate Ã®n condiÈ›ii optime.',
    extraContent: 'Germania este o piaÈ›Äƒ uriaÈ™Äƒ pentru romÃ¢ni, cu peste 800.000 de cetÄƒÈ›eni romÃ¢ni stabiliÈ›i pe termen lung È™i sute de mii care fac naveta sezonierÄƒ pentru muncÄƒ. OraÈ™e ca Berlin atrag tineri cu profile creative È™i IT, MÃ¼nchen È™i Stuttgart concentreazÄƒ industria auto (BMW, Mercedes, Porsche, Audi) cu mii de romÃ¢ni angajaÈ›i Ã®n producÈ›ie È™i inginerie, Frankfurt este centrul financiar È™i logistic al Europei centrale, iar Hamburg gÄƒzduieÈ™te unul dintre cele mai mari porturi maritime din Europa cu activitate logisticÄƒ intensÄƒ. Pentru regiunile mai puÈ›in centrale, transportatorii noÈ™tri ajung È™i Ã®n KÃ¶ln, DÃ¼sseldorf, Bremen, Hannover, Leipzig, Dresden, NÃ¼rnberg, Essen sau Dortmund. ComunitÄƒÈ›ile romÃ¢neÈ™ti organizate au biserici, È™coli de weekend È™i magazine cu produse tradiÈ›ionale, iar nevoia de transport regulat Ã®ntre RomÃ¢nia È™i Germania creÈ™te constant odatÄƒ cu aceste comunitÄƒÈ›i.\n\nServiciile oferite pe ruta RomÃ¢nia-Germania acoperÄƒ toate scenariile posibile. Pentru colete personale Ã®ntre familii (cadouri, produse alimentare tradiÈ›ionale, haine, obiecte casnice), oferim livrare door-to-door cu ridicare de la domiciliu Ã®n RomÃ¢nia È™i livrare directÄƒ Ã®n oraÈ™ele germane Ã®n 2-4 zile lucrÄƒtoare. Pentru mutÄƒri complete sau parÈ›iale, transportatorii cu experienÈ›Äƒ oferÄƒ ambalare profesionalÄƒ, dezasamblare È™i reasamblare mobilier, transport Ã®n camioane special amenajate cu sistem de fixare anti-zguduire È™i asigurare CMR la valoarea declaratÄƒ. Pentru transport persoane, microbuzele moderne pleacÄƒ sÄƒptÄƒmÃ¢nal din toate marile oraÈ™e romÃ¢neÈ™ti spre Germania, cu opriri la cerere Ã®n localitÄƒÈ›i mai mici È™i posibilitate de transfer la aeroporturile germane. Transportul auto pe platformÄƒ este popular pentru cei care Ã®È™i aduc maÈ™ina cumpÄƒratÄƒ Ã®n Germania Ã®napoi Ã®n RomÃ¢nia sau invers, cu asigurare full pe perioada tranzitului.\n\nPlanificarea unui transport eficient spre Germania necesitÄƒ cÃ¢È›iva paÈ™i simpli. RecomandÄƒm postarea cererii cu cel puÈ›in 7-10 zile Ã®nainte de data doritÄƒ de plecare pentru a primi cele mai bune oferte È™i a alege fÄƒrÄƒ presiune. ÃŽn cerere, includeÈ›i detalii precise: dimensiuni È™i greutate (pentru colete È™i mobilÄƒ), numÄƒr de pasageri È™i data exactÄƒ (pentru transport persoane), an de fabricaÈ›ie È™i kilometraj (pentru auto). Documentele necesare diferÄƒ Ã®n funcÈ›ie de tipul transportului. Pentru colete personale Ã®ntre cetÄƒÈ›eni UE nu sunt necesare documente speciale, doar o facturÄƒ proforma cu valoarea estimatÄƒ pentru asigurare. Pentru transport comercial, trebuie facturi, CMR È™i posibil certificate de origine. Pentru persoane, cartea de identitate romÃ¢neascÄƒ (valabilÄƒ ca document de cÄƒlÄƒtorie Ã®n spaÈ›iul Schengen) este suficientÄƒ. Pentru transport auto, talonul vehiculului È™i o procurÄƒ notarialÄƒ dacÄƒ proprietarul nu cÄƒlÄƒtoreÈ™te cu maÈ™ina.\n\nDe ce sÄƒ alegi platforma Curierul Perfect pentru transport spre Germania? Suntem unicul punct de Ã®ntÃ¢lnire Ã®ntre sute de transportatori verificaÈ›i È™i mii de clienÈ›i care au nevoie de servicii de transport. Procesul transparent Ã®È›i permite sÄƒ vezi recenzii reale de la clienÈ›i anteriori, sÄƒ compari preÈ›uri Ã®n mod direct È™i sÄƒ comunici fÄƒrÄƒ intermediari cu transportatorul ales. Costurile sunt cu 20-40% mai mici decÃ¢t la companiile internaÈ›ionale de curierat tradiÈ›ional, iar flexibilitatea programului este mult mai mare. Pentru clienÈ›i recurenÈ›i (familii care trimit colete lunar cÄƒtre apropiaÈ›i Ã®n Germania), majoritatea transportatorilor oferÄƒ tarife preferenÈ›iale È™i se obiÈ™nuiesc cu rutele specifice de ridicare È™i livrare. PosteazÄƒ acum cererea ta gratuit È™i descoperÄƒ cÃ¢t de simplu este sÄƒ gÄƒseÈ™ti transportatorul ideal pentru ruta RomÃ¢nia-Germania.',
    services: [
      { name: 'Colete & Pachete', description: 'GÄƒseÈ™te transportatori pentru colete de orice dimensiune', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'Conectare cu transportatori pentru mutÄƒri È™i mobilier', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'GÄƒseÈ™te curse cu microbuze spre Germania', icon: 'persoane' },
      { name: 'MaÈ™ini & Auto', description: 'Transport autoturisme pe platformÄƒ', icon: 'masini' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Transportatori verificaÈ›i cu recenzii reale',
      'Comunicare directÄƒ cu transportatorul',
      'Postezi cererea Ã®n 2 minute',
      'PrimeÈ™ti oferte de la mai mulÈ›i curieri',
      'Tu alegi oferta potrivitÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Berlin' },
      { ro: 'Cluj-Napoca', eu: 'MÃ¼nchen' },
      { ro: 'TimiÈ™oara', eu: 'Frankfurt' },
      { ro: 'IaÈ™i', eu: 'Hamburg' },
      { ro: 'BraÈ™ov', eu: 'KÃ¶ln' },
      { ro: 'ConstanÈ›a', eu: 'Stuttgart' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi gratuit cererea ta, transportatorii verificaÈ›i Ã®È›i trimit oferte, iar tu alegi oferta potrivitÄƒ È™i stabileÈ™ti detaliile direct cu transportatorul.' },
      { q: 'Ce documente sunt necesare?', a: 'Pentru colete personale nu sunt necesare documente speciale. Pentru transport comercial, discutÄƒ cu transportatorul despre eventuale cerinÈ›e.' },
      { q: 'Pot gÄƒsi transportatori pentru mobilÄƒ?', a: 'Da, mulÈ›i transportatori din platforma noastrÄƒ sunt specializaÈ›i Ã®n mutÄƒri È™i transport mobilÄƒ.' },
      { q: 'Cum aleg transportatorul potrivit?', a: 'PoÈ›i vedea recenziile È™i rating-ul fiecÄƒrui transportator Ã®nainte sÄƒ alegi. Comunici direct cu ei pentru detalii.' },
    ],
  },
  'romania-italia': {
    country: 'Italia',
    flag: 'it',
    title: 'Transport RomÃ¢nia - Italia | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Italia. Colete, mobilÄƒ, persoane. PlatformÄƒ gratuitÄƒ de conectare.',
    heroTitle: 'Transport RomÃ¢nia - Italia',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Italia',
    intro: 'Italia gÄƒzduieÈ™te una dintre cele mai mari comunitÄƒÈ›i romÃ¢neÈ™ti din Europa, cu peste 1,2 milioane de romÃ¢ni stabiliÈ›i Ã®n oraÈ™e precum Roma, Milano, Torino È™i Bologna. Platforma Curierul Perfect faciliteazÄƒ conectarea cu transportatori verificaÈ›i pentru aceastÄƒ rutÄƒ extrem de solicitatÄƒ. Fie cÄƒ trebuie sÄƒ trimiÈ›i colete cÄƒtre familie Ã®n Italia, sÄƒ muÈ›i mobila pentru o relocare permanentÄƒ sau sÄƒ gÄƒseÈ™ti transport persoane pentru cÄƒlÄƒtorii regulate, avem soluÈ›ii pentru toate nevoile tale. Transportatorii din reÈ›eaua noastrÄƒ acoperÄƒ Ã®ntreg teritoriul italian, de la oraÈ™ele din nord precum Milano È™i Torino, pÃ¢nÄƒ la sudul Italiei cu Napoli, Bari È™i chiar insulele Sicilia È™i Sardinia. Procesul este simplu: postezi gratuit cererea ta detaliatÄƒ, primeÈ™ti oferte personalizate de la transportatori cu experienÈ›Äƒ pe ruta RomÃ¢nia-Italia, compari serviciile È™i preÈ›urile, apoi comunici direct cu transportatorul ales pentru a stabili toate detaliile. Nu existÄƒ comisioane ascunse sau taxe de intermediere - platforma este complet gratuitÄƒ pentru clienÈ›i. Transportatorii noÈ™tri efectueazÄƒ curse regulate sÄƒptÄƒmÃ¢nale pe aceastÄƒ rutÄƒ, asigurÃ¢nd flexibilitate maximÄƒ È™i timpi de livrare rapizi.',
    extraContent: 'Italia rÄƒmÃ¢ne destinaÈ›ia numÄƒrul unu pentru comunitatea romÃ¢neascÄƒ din strÄƒinÄƒtate, cu peste 1,2 milioane de romÃ¢ni stabiliÈ›i È™i sute de mii care fac naveta sezonierÄƒ. Nordul Italiei (Lombardia cu Milano, Piemont cu Torino, Veneto cu Verona È™i Padova, Emilia-Romagna cu Bologna È™i Modena) concentreazÄƒ industria È™i serviciile, cu romÃ¢ni angajaÈ›i Ã®n construcÈ›ii, sector hotelier, Ã®ngrijire vÃ¢rstnici È™i logisticÄƒ. Centrul (Lazio cu Roma È™i Frosinone, Toscana cu Firenze, Marche cu Ancona) atrage romÃ¢nii pentru servicii publice È™i private, iar sudul (Campania cu Napoli, Puglia cu Bari, Calabria, Sicilia cu Palermo È™i Catania) este zona unde mulÈ›i romÃ¢ni lucreazÄƒ Ã®n agriculturÄƒ sezonierÄƒ È™i sectorul turistic. Insulele Sardinia È™i Sicilia sunt acoperite prin conexiuni cu ferry-uri din porturile italiene continentale, transportatorii noÈ™tri organizeazÄƒ curse pÃ¢nÄƒ la destinaÈ›iile finale.\n\nGama de servicii disponibile pe ruta RomÃ¢nia-Italia este extinsÄƒ. Coletele personale (alimentare, cadouri, haine, medicamente) ajung Ã®n 2-3 zile pentru nordul Italiei È™i 3-5 zile pentru sud, cu livrare door-to-door È™i tracking complet. Pentru mutÄƒrile definitive (foarte populare dupÄƒ pensionare, cÃ¢nd multe familii decid sÄƒ revinÄƒ Ã®n RomÃ¢nia cu toate bunurile acumulate Ã®n anii de muncÄƒ), oferim transport complet cu echipÄƒ de ambalare È™i descÄƒrcare la destinaÈ›ie. Transportul de persoane este foarte solicitat - microbuzele pleacÄƒ de mai multe ori pe sÄƒptÄƒmÃ¢nÄƒ din toate centrele urbane romÃ¢neÈ™ti spre Italia, cu opriri Ã®n satele È™i oraÈ™ele intermediare unde au familie pasagerii. Pentru animalele de companie (multe familii vor sÄƒ-È™i aducÄƒ patrupezii cÃ¢nd se relocheazÄƒ), avem transportatori autorizaÈ›i cu echipament adecvat. Marfa comercialÄƒ paletizatÄƒ circulÄƒ regulat pentru afaceri romÃ¢neÈ™ti care exportÄƒ produse alimentare, vinuri sau produse artizanale cÄƒtre comunitatea romÃ¢neascÄƒ din Italia.\n\nAspecte practice de luat Ã®n considerare pentru transport spre Italia: ambalarea coletelor trebuie fÄƒcutÄƒ riguros datoritÄƒ distanÈ›elor lungi (2000-2500 km) È™i manipulÄƒrii multiple. Pentru produse alimentare perisabile (brÃ¢nzeturi, mezeluri, prÄƒjituri de casÄƒ), folosiÈ›i pungi vacuum È™i pungi cu gheaÈ›Äƒ uscatÄƒ sau alegeÈ›i transportatori cu vehicule refrigerate. Pentru lichide (vin, È›uicÄƒ, ulei), ambalaj suplimentar È™i marcaj â€žfragilâ€ sunt esenÈ›iale. Italia aplicÄƒ TVA-ul standard de 22% pentru bunuri comerciale, dar coletele personale sub anumite valori sunt exceptate. Pentru transport persoane Ã®n Italia, asiguraÈ›i-vÄƒ cÄƒ aveÈ›i cartea de identitate validÄƒ (paspoartele È™i buletinele expirate nu sunt acceptate la trecerea frontierelor). Pentru transport mobilier sau bunuri voluminoase, verificaÈ›i accesul vehiculului la adresa de livrare Ã®n Italia - multe oraÈ™e vechi italiene au strÄƒzi Ã®nguste cu restricÈ›ii pentru camioane mari.\n\nPlatforma Curierul Perfect faciliteazÄƒ aceastÄƒ ruta extrem de popularÄƒ prin conectarea directÄƒ cu transportatori specializaÈ›i care cunosc Italia bine È™i au relaÈ›ii consolidate cu autoritÄƒÈ›ile vamale, hoteluri pentru pauzele de odihnÄƒ obligatorii È™i parteneri locali pentru livrare Ã®n zone greu accesibile. PreÈ›urile competitive (de obicei 30-50% mai mici decÃ¢t companiile internaÈ›ionale tradiÈ›ionale), flexibilitatea Ã®n programarea ridicÄƒrii È™i livrÄƒrii, precum È™i posibilitatea de a comunica Ã®n romÃ¢nÄƒ cu È™oferul fac din platforma noastrÄƒ alegerea preferatÄƒ pentru mii de romÃ¢ni. PosteazÄƒ cererea ta acum gratuit È™i primeÈ™te Ã®n cÃ¢teva ore oferte personalizate de la transportatori cu experienÈ›Äƒ doveditÄƒ pe ruta RomÃ¢nia-Italia, plus recenzii verificate care Ã®È›i dau Ã®ncredere Ã®n alegerea ta.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete de toate dimensiunile', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Curse cu microbuze', icon: 'persoane' },
      { name: 'Animale de Companie', description: 'Transport animale cu acte Ã®n regulÄƒ', icon: 'animale' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Acoperire completÄƒ Italia',
      'Comunicare directÄƒ cu transportatorul',
      'Recenzii reale de la clienÈ›i',
      'Postare cerere Ã®n 2 minute',
      'Compari oferte È™i alegi',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Roma' },
      { ro: 'Cluj-Napoca', eu: 'Milano' },
      { ro: 'TimiÈ™oara', eu: 'Torino' },
      { ro: 'IaÈ™i', eu: 'Bologna' },
      { ro: 'Craiova', eu: 'Napoli' },
      { ro: 'Sibiu', eu: 'Firenze' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, primeÈ™ti oferte de la transportatori, alegi oferta potrivitÄƒ È™i stabileÈ™ti detaliile direct cu transportatorul.' },
      { q: 'ExistÄƒ transportatori spre sudul Italiei?', a: 'Da, avem transportatori care acoperÄƒ toatÄƒ Italia, inclusiv Napoli, Bari, Sicilia È™i Sardinia.' },
      { q: 'Pot trimite alimente?', a: 'Da, poÈ›i trimite produse alimentare ambalate. DiscutÄƒ cu transportatorul pentru detalii.' },
    ],
  },
  'romania-spania': {
    country: 'Spania',
    flag: 'es',
    title: 'Transport RomÃ¢nia - Spania | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Spania. Madrid, Barcelona, Valencia. PlatformÄƒ gratuitÄƒ de conectare.',
    heroTitle: 'Transport RomÃ¢nia - Spania',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Spania',
    intro: 'Spania este o destinaÈ›ie din ce Ã®n ce mai popularÄƒ pentru romÃ¢nii care cautÄƒ oportunitÄƒÈ›i Ã®n Europa de Vest, cu peste 600.000 de romÃ¢ni stabiliti permanent Ã®n oraÈ™e precum Madrid, Barcelona, Valencia È™i Sevilla. Platforma Curierul Perfect te conecteazÄƒ cu transportatori profesioniÈ™ti care opereazÄƒ pe ruta RomÃ¢nia-Spania, oferind servicii complete pentru colete, mobilÄƒ, persoane È™i autoturisme. DistanÈ›a mare Ã®ntre cele douÄƒ È›Äƒri face ca alegerea transportatorului potrivit sÄƒ fie esenÈ›ialÄƒ pentru un transport sigur È™i eficient. Transportatorii din platforma noastrÄƒ au experienÈ›Äƒ vastÄƒ pe rute lungi È™i cunosc toate procedurile necesare pentru un transport fÄƒrÄƒ probleme. Acoperim toate regiunile Spaniei: de la Catalonia cu Barcelona È™i Tarragona, la Comunitatea Madrid, Valencia, Andaluzia cu Sevilla È™i Malaga, Èšara Bascilor, Galicia È™i chiar insulele Canare È™i Baleare. Procesul este transparent: postezi cererea gratuit cu toate detaliile despre transportul tÄƒu, primeÈ™ti oferte de la transportatori specializaÈ›i pe ruta spre Spania, alegi oferta care Ã®È›i convine dupÄƒ preÈ›, recenzii È™i servicii oferite, apoi stabileÈ™ti direct cu transportatorul detaliile finale despre ridicare È™i livrare.',
    extraContent: 'Spania a devenit destinaÈ›ie majorÄƒ pentru romÃ¢ni Ã®n ultimii ani, cu o comunitate de peste 600.000 de persoane oficial Ã®nregistrate È™i estimÄƒri de circa 1 milion incluzÃ¢nd rezidenÈ›i temporari È™i sezonieri. Madrid È™i Barcelona concentreazÄƒ cele mai mari comunitÄƒÈ›i, cu cartiere unde se vorbeÈ™te curent romÃ¢na È™i magazine specializate cu produse tradiÈ›ionale. Valencia, Alicante È™i Murcia atrag romÃ¢ni pentru sectorul agricol È™i serviciile turistice, Ã®n special pe Costa Blanca. Andaluzia (Sevilla, Malaga, Granada, Cordoba) este popularÄƒ pentru construcÈ›ii, sectorul hotelier È™i agriculturÄƒ. Èšara Bascilor (Bilbao, San Sebastian) È™i Galicia (A CoruÃ±a, Vigo) au comunitÄƒÈ›i mai mici dar bine integrate, cu oportunitÄƒÈ›i Ã®n industrie È™i pescuit. Insulele Baleare (Mallorca, Ibiza, Menorca) È™i Insulele Canare (Tenerife, Gran Canaria) atrag mii de romÃ¢ni sezonier pentru sectorul turistic - transportatorii noÈ™tri organizeazÄƒ transport pÃ¢nÄƒ la porturile peninsulare cu ferry inclus.\n\nDistanÈ›a mare Ã®ntre RomÃ¢nia È™i Spania (2500-3000 km Ã®n funcÈ›ie de destinaÈ›ie) face ca alegerea transportatorului potrivit sÄƒ fie esenÈ›ialÄƒ. Coletele personale ajung Ã®n 3-5 zile lucrÄƒtoare, cu tracking complet È™i posibilitatea de oprire intermediarÄƒ pentru ridicÄƒri sau livrÄƒri suplimentare. Pentru mutÄƒri complete, multe familii romÃ¢neÈ™ti au procesul Ã®n douÄƒ etape - prima mutare la sosirea Ã®n Spania, apoi mutare consolidatÄƒ dupÄƒ cÃ¢È›iva ani cÃ¢nd s-au stabilit. Transportatorii oferÄƒ servicii complete inclusiv ambalare, dezasamblare mobilÄƒ voluminoasÄƒ, transport cu suspensie pneumaticÄƒ pentru protecÈ›ia bunurilor fragile, descÄƒrcare È™i reasamblare la destinaÈ›ie. Transportul de persoane este organizat Ã®n curse regulate sÄƒptÄƒmÃ¢nale, cu microbuze moderne dotate cu aer condiÈ›ionat, WiFi, scaune confortabile cu rezemÄƒtoare ajustabile. Pentru distanÈ›ele lungi, opririle planificate la fiecare 4-5 ore conform reglementÄƒrilor europene asigurÄƒ confortul pasagerilor.\n\nPregÄƒtirea unui transport spre Spania necesitÄƒ atenÈ›ie la cÃ¢teva detalii specifice. Pentru transportul de mÃ¢ncare tradiÈ›ionalÄƒ, verificaÈ›i lista de produse permise - majoritatea sunt acceptate dar carnea proaspÄƒtÄƒ È™i unele lactate au restricÈ›ii vamale. Pentru produse precum brÃ¢nza de burduf, telemeaua sau caÈ™, ambalarea vacuum este esenÈ›ialÄƒ. Vinul È™i È›uica de casÄƒ sunt permise Ã®n cantitÄƒÈ›i rezonabile pentru consum personal. Pentru mobilÄƒ anticÄƒ sau cu valoare deosebitÄƒ, asigurarea suplimentarÄƒ este recomandatÄƒ. Spania aplicÄƒ standarde stricte de protecÈ›ie vamalÄƒ pentru bunurile cu valoare comercialÄƒ, dar coletele personale Ã®ntre familii sunt procesate rapid. Pentru transport auto, asiguraÈ›i-vÄƒ cÄƒ aveÈ›i toate documentele vehiculului (talon, asigurare RCA verde, ITP valid) È™i verificaÈ›i dacÄƒ vehiculul Ã®ndeplineÈ™te cerinÈ›ele de emisii pentru zonele de joasÄƒ emisie (ZBE) implementate Ã®n Madrid, Barcelona È™i alte oraÈ™e mari spaniole.\n\nPlatforma Curierul Perfect oferÄƒ acces la cei mai buni transportatori specializaÈ›i pe ruta RomÃ¢nia-Spania, cu preÈ›uri transparente, recenzii verificate È™i comunicare directÄƒ Ã®n limba romÃ¢nÄƒ. Procesul simplu - postezi cererea, primeÈ™ti oferte, compari È™i alegi - economiseÈ™te timp È™i bani comparativ cu metodele tradiÈ›ionale de a cÄƒuta individual transportatori. Pentru familii care trimit colete regulat (lunar sau bilunar), recomandÄƒm sÄƒ stabiliÈ›i o relaÈ›ie de lungÄƒ duratÄƒ cu un transportator de Ã®ncredere, ceea ce duce la preÈ›uri preferenÈ›iale È™i rute optimizate. Transportatorii noÈ™tri verificaÈ›i au asigurare CMR valabilÄƒ, vehicule modernÄƒ, experienÈ›Äƒ doveditÄƒ pe rutele spaniole È™i recenzii excelente de la clienÈ›i romÃ¢ni anteriori. PosteazÄƒ acum cererea ta gratuit È™i descoperÄƒ oferte personalizate adaptate exact nevoilor tale de transport spre Spania.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete Ã®n toatÄƒ Spania', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'Curse spre Spania', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare autoturisme pe platformÄƒ', icon: 'masini' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Acoperire: Madrid, Barcelona, Valencia',
      'Transportatori cu experienÈ›Äƒ pe rutÄƒ',
      'Suport Ã®n limba romÃ¢nÄƒ',
      'Postare rapidÄƒ a cererii',
      'Tu alegi transportatorul',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Madrid' },
      { ro: 'Cluj-Napoca', eu: 'Barcelona' },
      { ro: 'TimiÈ™oara', eu: 'Valencia' },
      { ro: 'IaÈ™i', eu: 'Sevilla' },
      { ro: 'BraÈ™ov', eu: 'Malaga' },
      { ro: 'Oradea', eu: 'Zaragoza' },
    ],
    faq: [
      { q: 'Cum folosesc platforma?', a: 'Postezi cererea gratuit, transportatorii Ã®È›i trimit oferte, tu alegi È™i stabileÈ™ti detaliile direct cu transportatorul ales.' },
      { q: 'Pot transporta maÈ™ina Ã®n Spania?', a: 'Da, avem transportatori specializaÈ›i Ã®n livrare autoturisme. PosteazÄƒ cererea È™i vei primi oferte.' },
      { q: 'Este transport spre Canare?', a: 'Transportul spre Canare este disponibil. PosteazÄƒ cererea pentru a vedea disponibilitatea.' },
    ],
  },
  'romania-uk': {
    country: 'Marea Britanie',
    flag: 'gb',
    title: 'Transport RomÃ¢nia - UK | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - UK. Londra, Manchester, Birmingham. PlatformÄƒ gratuitÄƒ de conectare.',
    heroTitle: 'Transport RomÃ¢nia - Marea Britanie',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - UK',
    intro: 'Marea Britanie gÄƒzduieÈ™te una dintre cele mai mari comunitÄƒÈ›i romÃ¢neÈ™ti din Europa, cu peste 500.000 de romÃ¢ni stabiliÈ›i Ã®n oraÈ™e precum Londra, Manchester, Birmingham, Leeds È™i Edinburgh. Post-Brexit, transportul Ã®ntre RomÃ¢nia È™i UK necesitÄƒ transportatori cu experienÈ›Äƒ Ã®n procedurile vamale È™i documentaÈ›ia necesarÄƒ. Platforma Curierul Perfect te conecteazÄƒ cu profesioniÈ™ti care Ã®nÈ›eleg noile reglementÄƒri È™i pot asigura un transport fÄƒrÄƒ probleme. Transportatorii noÈ™tri acoperÄƒ Ã®ntreaga Marea Britanie: Anglia (Londra, Manchester, Birmingham, Leeds, Liverpool, Bristol), ScoÈ›ia (Edinburgh, Glasgow), Èšara Galilor (Cardiff, Swansea) È™i Irlanda de Nord (Belfast). Serviciile disponibile includ: transport colete de toate dimensiunile cu tracking complet, mutÄƒri rezidenÈ›iale complete cu manipulare profesionalÄƒ a mobilei, cÄƒlÄƒtorii regulate cu microbuze moderne È™i confortabile, transport autoturisme cu asigurare completÄƒ. Procesul este simplu È™i transparent: postezi gratuit cererea ta cu toate detaliile necesare, transportatorii cu experienÈ›Äƒ post-Brexit Ã®È›i trimit oferte personalizate, compari preÈ›urile, serviciile È™i recenziile altor clienÈ›i, apoi comunici direct pentru a stabili programul de ridicare È™i livrare.',
    extraContent: 'Marea Britanie gÄƒzduieÈ™te una dintre cele mai mari comunitÄƒÈ›i romÃ¢neÈ™ti din afara È›Äƒrii, cu peste 600.000 de romÃ¢ni oficial Ã®nregistraÈ›i È™i estimÄƒri care depÄƒÈ™esc 1 milion. Londra rÄƒmÃ¢ne destinaÈ›ia principalÄƒ, Ã®n special cartierele Newham, Haringey, Edmonton, Wood Green È™i Burnt Oak unde comunitatea romÃ¢neascÄƒ are biserici, magazine, restaurante È™i È™coli duminicale active. Birmingham (a doua mare comunitate romÃ¢neascÄƒ din UK), Manchester (cu sectorul tech È™i industrial Ã®n creÈ™tere), Leeds, Sheffield, Bristol, Coventry, Leicester È™i Nottingham au comunitÄƒÈ›i Ã®n continuÄƒ creÈ™tere. Liverpool È™i zonele industriale din nord-vestul Angliei atrag romÃ¢ni pentru sectorul logistic È™i producÈ›ie. Pentru cei care lucreazÄƒ Ã®n sectorul agricol sezonier, regiunile Kent, Lincolnshire, East Anglia È™i Hereford concentreazÄƒ oportunitÄƒÈ›i pentru cules de fructe È™i legume.\n\nServiciile pe ruta RomÃ¢nia-UK sunt extrem de diversificate datoritÄƒ mÄƒrimii comunitÄƒÈ›ii. Coletele personale (cadouri, produse alimentare tradiÈ›ionale, documente importante, obiecte casnice) ajung Ã®n 3-5 zile cu transportatori care fac curse sÄƒptÄƒmÃ¢nale regulate. Pentru mutÄƒri, oferim soluÈ›ii complete adaptate complicaÈ›iilor post-Brexit, inclusiv documentaÈ›ia vamalÄƒ corectÄƒ È™i taxele aplicabile (TVA 20% pentru bunuri comerciale, exceptÄƒri pentru bunuri personale folosite). Transportul de persoane este foarte solicitat - microbuzele moderne pleacÄƒ zilnic din diverse oraÈ™e romÃ¢neÈ™ti spre UK, cu trecere prin tunelul Eurotunnel sau cu ferry-ul din Calais cÄƒtre Dover. CÄƒlÄƒtoria dureazÄƒ aproximativ 36-42 ore cu opriri programate, vehiculele fiind dotate cu toate facilitÄƒÈ›ile pentru confort maxim. Pentru marfÄƒ comercialÄƒ, transportatorii cu autorizaÈ›ii post-Brexit gestioneazÄƒ corect formalitÄƒÈ›ile vamale, T1 documents È™i certificare ENS.\n\nAspecte critice pentru transport spre UK post-Brexit: dupÄƒ ieÈ™irea Marii Britanii din Uniunea EuropeanÄƒ, controalele vamale au devenit stricte, iar documentaÈ›ia trebuie pregÄƒtitÄƒ cu atenÈ›ie. Pentru cetÄƒÈ›enii romÃ¢ni care se mutÄƒ Ã®n UK, status de pre-settled sau settled sub EU Settlement Scheme este esenÈ›ial, fÄƒrÄƒ el intrarea ar putea fi refuzatÄƒ sau permisÄƒ doar pentru vizitÄƒ pÃ¢nÄƒ la 6 luni. Pentru transportul de bunuri personale, valoarea totalÄƒ trebuie declaratÄƒ corect, iar lista detaliatÄƒ a obiectelor este obligatorie. Produsele alimentare au restricÈ›ii - carnea proaspÄƒtÄƒ, lactatele È™i unele plante nu sunt permise. Pentru transport auto, certificatul de Ã®nmatriculare temporarÄƒ britanicÄƒ (V5C) trebuie obÈ›inut Ã®n 14 zile de la sosire, iar vehiculul trebuie sÄƒ treacÄƒ MOT È™i sÄƒ fie asigurat la o companie britanicÄƒ. Transportatorii noÈ™tri pot oferi consiliere completÄƒ pentru toate aceste aspecte birocratice complicate.\n\nPlatforma Curierul Perfect faciliteazÄƒ ruta RomÃ¢nia-UK prin conectarea ta cu transportatori cu experienÈ›Äƒ doveditÄƒ Ã®n era post-Brexit. Comunicarea Ã®n limba romÃ¢nÄƒ eliminÄƒ barierele lingvistice, preÈ›urile transparente Ã®È›i permit sÄƒ planifici bugetul corect, iar recenziile verificate de la sute de clienÈ›i romÃ¢ni anteriori Ã®È›i dau Ã®ncrederea Ã®n alegerea fÄƒcutÄƒ. Pentru transporturi recurente (familii care trimit colete lunar cÄƒtre apropiaÈ›i Ã®n Marea Britanie), tarifele preferenÈ›iale È™i rutele optimizate fac diferenÈ›a semnificativÄƒ Ã®n costuri pe termen lung. Pentru afaceri romÃ¢neÈ™ti care exportÄƒ Ã®n UK (produse alimentare tradiÈ›ionale, vinuri, articole artizanale), avem transportatori cu experienÈ›Äƒ Ã®n formalitÄƒÈ›ile B2B post-Brexit, inclusiv certificate de origine, EUR.1 forms È™i declaraÈ›ii vamale CDS. PosteazÄƒ cererea ta gratuit acum È™i primeÈ™te Ã®n cÃ¢teva ore oferte de la transportatori experimentaÈ›i pe ruta RomÃ¢nia-Marea Britanie.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete toate dimensiunile', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii cu microbuze', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare maÈ™ini pe platformÄƒ', icon: 'masini' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Transportatori cu experienÈ›Äƒ post-Brexit',
      'Acoperire completÄƒ UK',
      'Recenzii reale de la clienÈ›i',
      'Comunicare directÄƒ cu transportatorul',
      'Tu alegi oferta potrivitÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Londra' },
      { ro: 'Cluj-Napoca', eu: 'Manchester' },
      { ro: 'TimiÈ™oara', eu: 'Birmingham' },
      { ro: 'IaÈ™i', eu: 'Leeds' },
      { ro: 'BraÈ™ov', eu: 'Edinburgh' },
      { ro: 'ConstanÈ›a', eu: 'Glasgow' },
    ],
    faq: [
      { q: 'Se aplicÄƒ taxe vamale dupÄƒ Brexit?', a: 'Depinde de tipul È™i valoarea transportului. Transportatorii te pot consilia cÃ¢nd discutaÈ›i detaliile.' },
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, transportatorii Ã®È›i trimit oferte. Tu alegi È™i stabileÈ™ti detaliile direct cu transportatorul.' },
      { q: 'Pot transporta bunuri personale?', a: 'Da, poÈ›i transporta bunuri personale. DiscutÄƒ cu transportatorul pentru detalii despre documente necesare.' },
    ],
  },
  'romania-franta': {
    country: 'FranÈ›a',
    flag: 'fr',
    title: 'Transport RomÃ¢nia - FranÈ›a | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - FranÈ›a. Paris, Lyon, Marseille. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - FranÈ›a',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - FranÈ›a',
    intro: 'FranÈ›a atrage tot mai mulÈ›i romÃ¢ni pentru oportunitÄƒÈ›i de muncÄƒ, studii universitare È™i stil de viaÈ›Äƒ, cu o comunitate Ã®n creÈ™tere rapidÄƒ Ã®n oraÈ™e precum Paris, Lyon, Marseille, Toulouse È™i Nice. Platforma Curierul Perfect simplificÄƒ procesul de gÄƒsire a transportatorilor pentru ruta RomÃ¢nia-FranÈ›a, conectÃ¢nd gratuit clienÈ›i cu profesioniÈ™ti verificaÈ›i. Fie cÄƒ relocezi pentru studii la universitÄƒÈ›ile prestigioase din Paris sau Lyon, Ã®ncepi un nou loc de muncÄƒ Ã®n sectorul tech din Toulouse sau pur È™i simplu trimiÈ›i colete cÄƒtre prieteni È™i familie, avem transportatori pentru toate nevoile. ReÈ›eaua noastrÄƒ acoperÄƒ Ã®ntreaga FranÈ›Äƒ: ÃŽle-de-France cu Paris È™i zonele Ã®nconjurÄƒtoare, regiunea Auvergne-RhÃ´ne-Alpes cu Lyon È™i Grenoble, sudul cu Marseille, Nice È™i Montpellier, vestul cu Bordeaux È™i Nantes, È™i estul cu Strasbourg È™i Mulhouse. Transportatorii din platforma noastrÄƒ oferÄƒ servicii complete: colete de toate dimensiunile, transport mobilÄƒ pentru mutÄƒri complete, cÄƒlÄƒtorii confortabile cu microbuze moderne È™i transport documente importante cu livrare rapidÄƒ. Postezi cererea gratuit, primeÈ™ti oferte personalizate bazate pe detaliile tale specifice, compari transparent preÈ›urile È™i recenziile, apoi comunici direct cu transportatorul pentru finalizarea aranjamentelor.',
    extraContent: 'FranÈ›a gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ semnificativÄƒ, cu peste 150.000 de cetÄƒÈ›eni romÃ¢ni stabiliÈ›i permanent È™i mulÈ›i alÈ›ii care fac naveta sezonierÄƒ pentru muncÄƒ. Parisul È™i regiunea ÃŽle-de-France concentreazÄƒ majoritatea, Ã®n special Ã®n sectorul construcÈ›iilor, hotelÄƒriei È™i serviciilor casnice. Lyon È™i regiunea Auvergne-RhÃ´ne-Alpes atrag romÃ¢ni pentru industrie È™i logisticÄƒ. Marsilia È™i regiunea Provence-Alpes-CÃ´te d Azur sunt populare pentru sectorul turistic È™i portuar. Toulouse este un hub aerospaÈ›ial unde mulÈ›i romÃ¢ni lucreazÄƒ Ã®n inginerie pentru Airbus È™i companii satelit. Nice, Cannes È™i Riviera FrancezÄƒ atrag personal pentru sectorul lux È™i hotelÄƒresc. Bordeaux, Nantes, Strasbourg È™i Lille completeazÄƒ lista marilor centre urbane unde transportatorii noÈ™tri ajung regulat. Pentru cei care lucreazÄƒ Ã®n agriculturÄƒ sezonierÄƒ, regiunile rurale din sudul FranÈ›ei (Provence, Languedoc-Roussillon) angajeazÄƒ mii de romÃ¢ni la cules de struguri, lavandÄƒ, fructe È™i legume.\n\nServiciile oferite pe ruta RomÃ¢nia-FranÈ›a sunt complete È™i adaptate diverselor nevoi. Coletele personale ajung Ã®n 3-5 zile lucrÄƒtoare, cu tracking complet È™i livrare la adresa exactÄƒ a destinatarului. Pentru mutÄƒri, fie cÄƒ este vorba de relocare definitivÄƒ, mutare temporarÄƒ pentru studii (universitÄƒÈ›ile franceze sunt populare pentru romÃ¢ni, Ã®n special Sorbona, Sciences Po È™i È™colile de business) sau mutare la pensionare Ã®napoi Ã®n RomÃ¢nia, transportatorii noÈ™tri oferÄƒ pachete complete inclusiv ambalare profesionalÄƒ, demontare mobilier, transport cu vehicule moderne È™i instalare la destinaÈ›ie. Transportul de persoane se face cu microbuze confortabile care pleacÄƒ regulat din mai multe oraÈ™e romÃ¢neÈ™ti spre Paris, Lyon, Marsilia È™i alte destinaÈ›ii, cu posibilitatea de opriri intermediare pentru Ã®mbarcare È™i debarcare. CÄƒlÄƒtoria dureazÄƒ aproximativ 30-36 ore cu pauzele obligatorii prevÄƒzute de reglementÄƒrile europene.\n\nAspecte practice pentru transport spre FranÈ›a: FranÈ›a aplicÄƒ reguli vamale standard UE, deci pentru cetÄƒÈ›eni romÃ¢ni nu existÄƒ restricÈ›ii specifice la coletele personale Ã®ntre familii. Pentru transport comercial, TVA-ul francez (20%) È™i formalitÄƒÈ›ile pentru afaceri sunt similare cu cele din alte È›Äƒri UE. Pentru produse alimentare tradiÈ›ionale (brÃ¢nzeturi, mezeluri, vin de casÄƒ, fructe conservate), nu existÄƒ restricÈ›ii pentru consum personal Ã®n cantitÄƒÈ›i rezonabile. Pentru mutÄƒri complete, recomandÄƒm inventar detaliat al obiectelor È™i fotografierea acestora Ã®nainte de ambalare, este util pentru asigurare È™i pentru organizarea descÄƒrcÄƒrii. Multe oraÈ™e franceze, Ã®n special Paris, au restricÈ›ii stricte pentru vehicule cu emisii mari Ã®n zonele centrale (Crit Air), deci transportatorii trebuie sÄƒ aibÄƒ vehicule conforme sau sÄƒ planifice livrÄƒrile Ã®n zona suburbanÄƒ cu transfer ulterior la adresa centralÄƒ.\n\nPlatforma Curierul Perfect oferÄƒ acces la transportatori specializaÈ›i pe ruta RomÃ¢nia-FranÈ›a cu experienÈ›Äƒ doveditÄƒ È™i recenzii verificate. Beneficiile platformei sunt clare: preÈ›uri transparente cu economii de 25-40% faÈ›Äƒ de companii internaÈ›ionale tradiÈ›ionale, comunicare directÄƒ Ã®n limba romÃ¢nÄƒ cu transportatorul ales (fÄƒrÄƒ intermediari), flexibilitate Ã®n programarea ridicÄƒrii È™i livrÄƒrii, posibilitatea de a compara mai multe oferte Ã®nainte de decizie, recenzii verificate de la clienÈ›i romÃ¢ni anteriori. Pentru familii care trimit colete regulat sau pentru afaceri cu nevoi recurente de transport spre FranÈ›a, recomandÄƒm stabilirea unei relaÈ›ii de lungÄƒ duratÄƒ cu un transportator de Ã®ncredere, acest lucru aduce tarife preferenÈ›iale, rute optimizate È™i Ã®ncredere reciprocÄƒ. PosteazÄƒ cererea ta gratuit pe platformÄƒ acum È™i primeÈ™te oferte personalizate Ã®n cÃ¢teva ore de la transportatori cu experienÈ›Äƒ pe ruta RomÃ¢nia-FranÈ›a, gata sÄƒ Ã®È›i ofere serviciu profesionist È™i preÈ›uri corecte.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii cu microbuze', icon: 'persoane' },
      { name: 'Documente & Plicuri', description: 'Transport documente', icon: 'documente' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ - postezi gratuit',
      'Transportatori spre principalele oraÈ™e',
      'Recenzii reale de la clienÈ›i',
      'Curieri vorbitori de romÃ¢nÄƒ',
      'Comunicare directÄƒ',
      'Compari oferte gratuit',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Paris' },
      { ro: 'Cluj-Napoca', eu: 'Lyon' },
      { ro: 'TimiÈ™oara', eu: 'Marseille' },
      { ro: 'IaÈ™i', eu: 'Toulouse' },
      { ro: 'ConstanÈ›a', eu: 'Nice' },
      { ro: 'BraÈ™ov', eu: 'Strasbourg' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ?', a: 'Postezi cererea gratuit, primeÈ™ti oferte, alegi transportatorul potrivit È™i stabileÈ™ti detaliile direct cu el.' },
      { q: 'Pot trimite documente oficiale?', a: 'Da, mulÈ›i transportatori oferÄƒ servicii pentru documente importante. DiscutÄƒ detaliile cÃ¢nd primeÈ™ti oferte.' },
    ],
  },
  'romania-anglia': {
    country: 'Anglia',
    flag: 'gb',
    title: 'Transport RomÃ¢nia - Anglia | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Anglia. Londra, Manchester, Birmingham. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Anglia',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Anglia',
    intro: 'Anglia rÄƒmÃ¢ne cea mai popularÄƒ destinaÈ›ie din Regatul Unit pentru romÃ¢nii din diaspora, cu peste 350.000 de romÃ¢ni stabiliÈ›i Ã®n Londra, Manchester, Birmingham È™i alte oraÈ™e engleze. Post-Brexit, transportul Ã®ntre RomÃ¢nia È™i Anglia necesitÄƒ transportatori cu experienÈ›Äƒ Ã®n procedurile vamale È™i documentaÈ›ia necesarÄƒ. Platforma Curierul Perfect te conecteazÄƒ cu profesioniÈ™ti care Ã®nÈ›eleg noile reglementÄƒri È™i pot asigura un transport fÄƒrÄƒ probleme. Transportatorii noÈ™tri acoperÄƒ Ã®ntreaga Anglie: Londra È™i zonele din jur (Greater London, Essex, Kent, Surrey), oraÈ™e majore precum Manchester, Birmingham, Leeds, Liverpool, Bristol, Newcastle, Sheffield È™i Nottingham, plus regiunile de sud (Southampton, Brighton), vest (Bristol, Plymouth), est (Norwich, Cambridge) È™i nord (Newcastle, Sunderland). Serviciile disponibile includ: transport colete de toate dimensiunile cu tracking complet, mutÄƒri rezidenÈ›iale complete cu manipulare profesionalÄƒ a mobilei, cÄƒlÄƒtorii regulate cu microbuze moderne È™i confortabile, transport autoturisme cu asigurare completÄƒ. Procesul este simplu È™i transparent: postezi gratuit cererea ta cu toate detaliile necesare, transportatorii cu experienÈ›Äƒ post-Brexit Ã®È›i trimit oferte personalizate, compari preÈ›urile, serviciile È™i recenziile altor clienÈ›i, apoi comunici direct pentru a stabili programul de ridicare È™i livrare.',
    extraContent: 'Anglia este destinaÈ›ia principalÄƒ pentru romÃ¢nii din Marea Britanie, cu Londra gÄƒzduind cea mai mare comunitate. Cartiere precum Newham (cu peste 30.000 de romÃ¢ni), Haringey, Wood Green, Edmonton, Burnt Oak È™i Walthamstow sunt centre vibrante ale diasporei, cu magazine romÃ¢neÈ™ti, biserici ortodoxe, È™coli duminicale È™i restaurante cu specific tradiÈ›ional. ÃŽn afara Londrei, Birmingham (a doua mare comunitate romÃ¢neascÄƒ), Manchester (sectorul tech È™i financiar Ã®n expansiune), Leeds (sector medical È™i industrial), Sheffield, Liverpool, Bristol È™i Coventry gÄƒzduiesc comunitÄƒÈ›i Ã®n continuÄƒ creÈ™tere. Pentru romÃ¢ni angajaÈ›i Ã®n sectorul agricol sezonier, regiunile rurale Kent, Lincolnshire, East Anglia È™i Hereford concentreazÄƒ oportunitÄƒÈ›i pentru cules de fructe È™i legume primÄƒvara È™i vara. UniversitÄƒÈ›ile britanice (Oxford, Cambridge, Imperial College, UCL, LSE, King College London, University of Manchester) atrag mii de studenÈ›i romÃ¢ni la programe de licenÈ›Äƒ, master È™i doctorat.\n\nServiciile pe ruta RomÃ¢nia-Anglia acoperÄƒ toate scenariile posibile. Coletele personale (cadouri, produse alimentare tradiÈ›ionale, haine, documente, obiecte casnice) ajung Ã®n 3-5 zile lucrÄƒtoare cu transportatori care fac curse sÄƒptÄƒmÃ¢nale regulate prin Eurotunnel sau cu ferry-ul Dover. Pentru mutÄƒri complete, oferim soluÈ›ii adaptate complicaÈ›iilor post-Brexit, inclusiv documentaÈ›ia vamalÄƒ corectÄƒ, lista detaliatÄƒ a bunurilor (inventory), declaraÈ›ii vamale CDS È™i taxele aplicabile pe categorii de produse. Transportul de persoane se face cu microbuze moderne dotate cu aer condiÈ›ionat, WiFi, scaune ergonomice rabatabile È™i prize USB pentru Ã®ncÄƒrcare dispozitive. CÄƒlÄƒtoria RomÃ¢nia-Anglia dureazÄƒ aproximativ 38-44 ore cu opriri programate conform reglementÄƒrilor europene privind timpul de conducere. Pentru transport auto pe platformÄƒ, ofertÄƒm asigurare full pentru perioada tranzitului.\n\nAspecte esenÈ›iale post-Brexit pentru transport spre Anglia: dupÄƒ ieÈ™irea Marii Britanii din UE, controalele vamale au devenit stricte, iar romÃ¢nii care se mutÄƒ Ã®n Anglia trebuie sÄƒ aibÄƒ status valid sub EU Settlement Scheme (pre-settled sau settled). FÄƒrÄƒ acest status, intrarea este permisÄƒ doar pentru vizitÄƒ de maxim 6 luni, fÄƒrÄƒ drept de muncÄƒ sau rezidenÈ›Äƒ. Pentru transportul de bunuri personale folosite, valoarea totalÄƒ trebuie declaratÄƒ corect È™i lista detaliatÄƒ a obiectelor (inventory cu fotografii) este obligatorie - acestea sunt scutite de TVA È™i taxe vamale dacÄƒ sunt clasificate ca personal belongings de o persoanÄƒ care Ã®È™i schimbÄƒ rezidenÈ›a. Pentru produsele alimentare, existÄƒ restricÈ›ii severe la carne proaspÄƒtÄƒ, lactate, fructe È™i legume neambalate, plus restricÈ›ii la cantitatea de bÄƒuturi alcoolice. Pentru transport auto importat Ã®n UK, conform regulilor curente, vehiculul trebuie Ã®nregistrat (V5C) Ã®n maxim 14 zile, trebuie sÄƒ treacÄƒ MOT È™i sÄƒ fie asigurat la o companie britanicÄƒ.\n\nPlatforma Curierul Perfect este liderul Ã®n conectarea romÃ¢nilor cu transportatori specializaÈ›i pe ruta RomÃ¢nia-Anglia, cu mii de transporturi reuÈ™ite efectuate de partenerii noÈ™tri. Beneficiile platformei pentru ruta Anglia sunt clare: comunicare directÄƒ Ã®n romÃ¢nÄƒ cu transportatorul, preÈ›uri transparente cu economii substanÈ›iale faÈ›Äƒ de companiile internaÈ›ionale tradiÈ›ionale, flexibilitate Ã®n programare (multe curse pleacÄƒ la weekend pentru a ajunge la jumÄƒtatea sÄƒptÄƒmÃ¢nii urmÄƒtoare), recenzii verificate de la sute de clienÈ›i romÃ¢ni anteriori, posibilitatea de a compara mai multe oferte simultan. Pentru familii care trimit colete regulat sau pentru afaceri cu nevoi recurente, relaÈ›iile pe termen lung cu un transportator de Ã®ncredere aduc tarife preferenÈ›iale È™i rute optimizate. PosteazÄƒ cererea ta gratuit pe Curierul Perfect acum È™i primeÈ™te Ã®n cÃ¢teva ore oferte personalizate de la transportatori experimentaÈ›i pe ruta RomÃ¢nia-Anglia, pregÄƒtiÈ›i sÄƒ Ã®È›i ofere servicii profesioniste la preÈ›uri corecte.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete toate dimensiunile', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii cu microbuze', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare maÈ™ini pe platformÄƒ', icon: 'masini' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Transportatori cu experienÈ›Äƒ post-Brexit',
      'Acoperire completÄƒ Anglia',
      'Recenzii reale',
      'Comunicare directÄƒ',
      'Tu alegi transportatorul',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Londra' },
      { ro: 'Cluj-Napoca', eu: 'Manchester' },
      { ro: 'TimiÈ™oara', eu: 'Birmingham' },
      { ro: 'IaÈ™i', eu: 'Leeds' },
      { ro: 'BraÈ™ov', eu: 'Liverpool' },
      { ro: 'ConstanÈ›a', eu: 'Bristol' },
    ],
    faq: [
      { q: 'Se aplicÄƒ taxe vamale dupÄƒ Brexit?', a: 'Depinde de tipul È™i valoarea transportului. Transportatorii te pot consilia cÃ¢nd discutaÈ›i detaliile.' },
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, transportatorii Ã®È›i trimit oferte. Tu alegi È™i stabileÈ™ti detaliile direct cu transportatorul.' },
    ],
  },
  'romania-austria': {
    country: 'Austria',
    flag: 'at',
    title: 'Transport RomÃ¢nia - Austria | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Austria. Viena, Graz, Salzburg. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Austria',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Austria',
    intro: 'Austria, cu Viena la doar cÃ¢teva ore de RomÃ¢nia, este una dintre cele mai accesibile destinaÈ›ii din Vest. Proximitatea geograficÄƒ face ca transportul sÄƒ fie rapid È™i eficient, cu mulÈ›i transportatori efectuÃ¢nd curse regulate chiar È™i de mai multe ori pe sÄƒptÄƒmÃ¢nÄƒ. Platforma Curierul Perfect te conecteazÄƒ cu profesioniÈ™ti care opereazÄƒ constant pe ruta RomÃ¢nia-Austria. Comunitatea romÃ¢neascÄƒ din Austria este Ã®n creÈ™tere, concentratÄƒ Ã®n special Ã®n Viena, Graz, Salzburg, Linz È™i Innsbruck, iar nevoile de transport reflectÄƒ acest trend. De la transportul de colete personale È™i cadouri pentru familie, la mutÄƒri complete pentru cei care se mutÄƒ permanent Ã®n Austria pentru job-uri sau studii, platforma noastrÄƒ oferÄƒ soluÈ›ii complete. DistanÈ›a relativ scurtÄƒ permite transportatori sÄƒ ofere preÈ›uri competitive È™i timpi de livrare rapizi, adesea Ã®n 1-2 zile. Transportatorii verificaÈ›i din reÈ›eaua noastrÄƒ oferÄƒ servicii diverse: colete express pentru livrare rapidÄƒ, transport mobilÄƒ cu Ã®mpachetare profesionalÄƒ, transport de marfÄƒ comercialÄƒ pentru business-uri mici È™i mijlocii, cÄƒlÄƒtorii regulate pentru persoane. Procesul este simplu: postezi cererea gratuit, descrii ce trebuie transportat È™i cÃ¢nd, primeÈ™ti oferte rapid de la transportatori cu recenzii excelente, alegi Ã®n funcÈ›ie de preÈ›, disponibilitate È™i rating, apoi comunici direct pentru detalii finale.',
    extraContent: 'Austria atrage tot mai mulÈ›i romÃ¢ni datoritÄƒ standardului ridicat de viaÈ›Äƒ, salariilor competitive È™i apropierii geografice. Comunitatea romÃ¢neascÄƒ din Austria depÄƒÈ™eÈ™te 130.000 de persoane, concentrate Ã®n Viena (peste 70.000), Linz, Graz, Salzburg È™i Innsbruck. Sectoarele care angajeazÄƒ cei mai mulÈ›i romÃ¢ni sunt construcÈ›iile, sÄƒnÄƒtatea (mai ales Ã®ngrijirea vÃ¢rstnicilor), hotelÄƒria, IT-ul È™i industria auto. Austria este parte integrantÄƒ a spaÈ›iului Schengen, iar transportul este simplu fÄƒrÄƒ controale la frontierÄƒ. DistanÈ›a relativ redusÄƒ (1200-1500 km) face ca livrÄƒrile sÄƒ ajungÄƒ rapid, Ã®n 2-3 zile lucrÄƒtoare pentru colete È™i 1-2 zile pentru transport persoane.\n\nServiciile pe ruta RomÃ¢nia-Austria includ transport colete cu tracking complet, mutÄƒri complete cu echipe specializate, transport persoane cu microbuze moderne care pleacÄƒ regulat din toate centrele urbane romÃ¢neÈ™ti, plus transport autoturisme cu asigurare full. Pentru romÃ¢nii din zona Transilvaniei (Cluj, Sibiu, BraÈ™ov, TimiÈ™oara), cÄƒlÄƒtoria spre Austria este foarte rapidÄƒ, multe curse putÃ¢nd fi efectuate Ã®ntr-o singurÄƒ zi. Pentru produsele alimentare tradiÈ›ionale trimise familiei, Austria nu aplicÄƒ restricÈ›ii speciale pentru consum personal Ã®n cantitÄƒÈ›i rezonabile.\n\nDe ce sÄƒ alegi Curierul Perfect pentru ruta RomÃ¢nia-Austria: preÈ›uri transparente cu economii substanÈ›iale, comunicare directÄƒ Ã®n limba romÃ¢nÄƒ cu transportatorul, recenzii verificate de la sute de clienÈ›i romÃ¢ni anteriori, flexibilitate maximÄƒ Ã®n programare. PosteazÄƒ cererea ta gratuit acum È™i primeÈ™te oferte personalizate Ã®n cÃ¢teva ore de la transportatori cu experienÈ›Äƒ pe ruta RomÃ¢nia-Austria, pregÄƒtiÈ›i sÄƒ Ã®È›i ofere servicii profesioniste.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii frecvente', icon: 'persoane' },
      { name: 'Transport MarfÄƒ', description: 'MarfÄƒ comercialÄƒ', icon: 'paleti' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ',
      'DistanÈ›Äƒ scurtÄƒ - mulÈ›i transportatori',
      'Recenzii reale',
      'Comunicare directÄƒ',
      'Acoperire completÄƒ Austria',
      'Tu alegi oferta potrivitÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Viena' },
      { ro: 'TimiÈ™oara', eu: 'Graz' },
      { ro: 'Cluj-Napoca', eu: 'Salzburg' },
      { ro: 'Oradea', eu: 'Linz' },
      { ro: 'Arad', eu: 'Innsbruck' },
      { ro: 'Sibiu', eu: 'Klagenfurt' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ?', a: 'Postezi gratuit cererea, primeÈ™ti oferte de la transportatori, alegi È™i stabileÈ™ti detaliile direct cu transportatorul ales.' },
      { q: 'Pot trimite colete voluminoase?', a: 'Da, posteazÄƒ cererea cu detalii È™i vei primi oferte de la transportatori care pot prelua.' },
    ],
  },
  'romania-belgia': {
    country: 'Belgia',
    flag: 'be',
    title: 'Transport RomÃ¢nia - Belgia | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Belgia. Bruxelles, Antwerp, Gent. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Belgia',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Belgia',
    intro: 'Belgia, cu comunitatea romÃ¢neascÄƒ Ã®n creÈ™tere È™i oportunitÄƒÈ›i excelente Ã®n sectoare diverse, devine o destinaÈ›ie tot mai solicitatÄƒ. SituatÄƒ Ã®n inima Europei, Belgia oferÄƒ acces facil cÄƒtre toatÄƒ Europa de Vest, iar transportul din RomÃ¢nia este bine dezvoltat datoritÄƒ conexiunilor rutiere excelente. Platforma Curierul Perfect faciliteazÄƒ conectarea cu transportatori profesioniÈ™ti pentru ruta RomÃ¢nia-Belgia. Cele trei regiuni ale Belgiei - Flandra, Valonia È™i Bruxelles-Capital - sunt acoperite complet de transportatorii noÈ™tri. Fie cÄƒ trimiti colete Ã®n Bruxelles (capitala EU È™i sediul multor instituÈ›ii internaÈ›ionale), Antwerp (portul major È™i centru economic), Gent (oraÈ™ universitar), LiÃ¨ge (centru industrial), sau Bruges (destinaÈ›ie turisticÄƒ), avem transportatori disponibili. Serviciile acoperÄƒ o gamÄƒ largÄƒ: colete È™i pachete de orice dimensiune, transport mobilÄƒ pentru relocari complete, cÄƒlÄƒtorii regulate cu microbuze confortabile, transport documente importante cu tracking. Multe dintre transportatorii noÈ™tri vorbesc romÃ¢na, facilitand comunicarea È™i Ã®nÈ›elegerea nevoilor tale specifice. Postezi cererea gratuit, specifiÈ›i exact ce ai nevoie transportat, primeÈ™ti oferte competitive de la transportatori cu experienÈ›Äƒ, compari preÈ›urile È™i recenziile, apoi alegi È™i comunici direct pentru finalizare.',
    extraContent: 'Belgia gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ semnificativÄƒ de peste 90.000 de persoane, concentrate Ã®n Bruxelles (capitala Uniunii Europene cu mii de romÃ¢ni angajaÈ›i Ã®n instituÈ›ii europene È™i sector privat), Antwerp (centru portuar È™i logistic), Liege, Gent, Charleroi È™i Bruges. Belgia oferÄƒ oportunitÄƒÈ›i variate: instituÈ›ii UE pentru cei cu studii superioare È™i cunoÈ™tinÈ›e lingvistice, industrie diamantarÄƒ Ã®n Antwerp, sector hotelier È™i retail Ã®n toate marile oraÈ™e, construcÈ›ii È™i sÄƒnÄƒtate. DistanÈ›a RomÃ¢nia-Belgia este aproximativ 2000 km, cu transport care dureazÄƒ 2-4 zile pentru colete È™i 28-32 ore pentru persoane.\n\nServiciile oferite pe ruta RomÃ¢nia-Belgia includ transport colete door-to-door cu tracking, mutÄƒri complete cu ambalare È™i instalare la destinaÈ›ie, transport persoane cu microbuze moderne care pleacÄƒ regulat din mai multe oraÈ™e romÃ¢neÈ™ti, plus transport marfÄƒ comercialÄƒ pentru afaceri. Belgia este parte din spaÈ›iul Schengen, iar transportul se face fÄƒrÄƒ controale la frontierÄƒ. Pentru cei care lucreazÄƒ Ã®n instituÈ›ii UE È™i se relocheazÄƒ frecvent Ã®ntre RomÃ¢nia È™i Bruxelles, oferim contracte preferenÈ›iale pentru transport recurent.\n\nDe ce Curierul Perfect pentru RomÃ¢nia-Belgia: transportatori cu experienÈ›Äƒ doveditÄƒ pe ruta belgianÄƒ, preÈ›uri competitive cu economii de 25-35% faÈ›Äƒ de companii internaÈ›ionale, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate, flexibilitate Ã®n programare. PosteazÄƒ cererea ta gratuit acum È™i primeÈ™te Ã®n cÃ¢teva ore oferte personalizate de la transportatori experimentaÈ›i pe ruta RomÃ¢nia-Belgia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii confortabile', icon: 'persoane' },
      { name: 'Documente', description: 'Transport documente', icon: 'documente' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Acoperire: Bruxelles, Antwerp, Gent',
      'Comunicare Ã®n romÃ¢nÄƒ',
      'Recenzii reale',
      'Postare rapidÄƒ a cererii',
      'Tu alegi transportatorul',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Bruxelles' },
      { ro: 'Cluj-Napoca', eu: 'Antwerp' },
      { ro: 'TimiÈ™oara', eu: 'Gent' },
      { ro: 'IaÈ™i', eu: 'LiÃ¨ge' },
      { ro: 'BraÈ™ov', eu: 'Bruges' },
      { ro: 'ConstanÈ›a', eu: 'Charleroi' },
    ],
    faq: [
      { q: 'ExistÄƒ transport spre partea flamandÄƒ?', a: 'Da, transportatorii noÈ™tri acoperÄƒ atÃ¢t Belgia flamandÄƒ cÃ¢t È™i valonÄƒ, inclusiv Bruxelles.' },
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, primeÈ™ti oferte, alegi transportatorul È™i stabileÈ™ti detaliile direct cu el.' },
    ],
  },
  'romania-olanda': {
    country: 'Olanda',
    flag: 'nl',
    title: 'Transport RomÃ¢nia - Olanda | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Olanda. Amsterdam, Rotterdam, Haga. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Olanda',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Olanda',
    intro: 'Olanda atrage tot mai mulÈ›i romÃ¢ni datoritÄƒ oportunitÄƒÈ›ilor economice excelente, sistemului social avansat È™i calitÄƒÈ›ii vieÈ›ii ridicate. Cu peste 100.000 de romÃ¢ni stabiliÈ›i Ã®n oraÈ™e precum Amsterdam, Rotterdam, Haga, Utrecht È™i Eindhoven, transportul Ã®ntre RomÃ¢nia È™i Olanda este Ã®n continuÄƒ creÈ™tere. Platforma Curierul Perfect simplificÄƒ procesul de gÄƒsire a transportatorilor profesioniÈ™ti care opereazÄƒ pe aceastÄƒ rutÄƒ importantÄƒ. Olanda este cunoscutÄƒ pentru economia deschisÄƒ È™i locuri de muncÄƒ Ã®n agriculturÄƒ, logisticÄƒ, IT È™i servicii, atrÄƒgÃ¢nd romÃ¢ni pentru muncÄƒ sezonierÄƒ sau permanentÄƒ. Transportatorii din reÈ›eaua noastrÄƒ acoperÄƒ toate provinciile: Noord-Holland cu Amsterdam, Zuid-Holland cu Rotterdam È™i Haga, Utrecht, Noord-Brabant cu Eindhoven, Limburg cu Maastricht, Gelderland cu Arnhem È™i restul È›Äƒrii. Serviciile disponibile includ: colete personale È™i comerciale cu tracking complet, transport mobilÄƒ pentru relocari rezidenÈ›iale, cÄƒlÄƒtorii regulate cu plecare din mai multe oraÈ™e romÃ¢neÈ™ti, transport marfÄƒ pentru afaceri care exportÄƒ sau importÄƒ. MulÈ›i transportatori oferÄƒ È™i servicii de Ã®mpachetare profesionalÄƒ È™i asigurare pentru bunuri valoroase. Procesul: postezi cererea gratuit cu toate detaliile, transportatorii experimenÈ›ati pe ruta RomÃ¢nia-Olanda Ã®È›i trimit oferte, compari preÈ›uri È™i servicii, alegi È™i comunici direct pentru programare.',
    extraContent: 'Olanda gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ activÄƒ de peste 80.000 de persoane, concentrate Ã®n Amsterdam (centru financiar È™i creativ), Rotterdam (cel mai mare port european), Haga (capitala administrativÄƒ cu organizaÈ›ii internaÈ›ionale), Utrecht È™i Eindhoven (hub tech). Olanda atrage romÃ¢ni Ã®n sectoarele agricol (sere uriaÈ™e de roÈ™ii, ardei, flori), logistic (porturi È™i distribuÈ›ie), tech (sectorul IT din Eindhoven), construcÈ›ii È™i servicii. DistanÈ›a RomÃ¢nia-Olanda este aproximativ 2000 km, cu timp de transport 2-4 zile pentru colete È™i 28-34 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-Olanda includ transport colete cu tracking complet, mutÄƒri complete adaptate stilului olandez (mobilÄƒ modularÄƒ, biciclete, plante), transport persoane cu microbuze confortabile, plus marfÄƒ comercialÄƒ. Olanda este parte din Schengen, iar transportul se face fÄƒrÄƒ controale la frontierÄƒ. Pentru romÃ¢nii care lucreazÄƒ Ã®n sere agricole sezonier, transportatorii noÈ™tri organizeazÄƒ curse grupate pentru economii suplimentare. Olanda are restricÈ›ii stricte privind importul anumitor produse alimentare È™i plante - transportatorii oferÄƒ consiliere completÄƒ.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Olanda: transportatori specializaÈ›i cu experienÈ›Äƒ olandezÄƒ, preÈ›uri transparente È™i competitive, comunicare directÄƒ Ã®n limba romÃ¢nÄƒ, recenzii verificate de la clienÈ›i romÃ¢ni anteriori, flexibilitate Ã®n programarea ridicÄƒrii È™i livrÄƒrii. PosteazÄƒ cererea ta gratuit acum È™i primeÈ™te Ã®n cÃ¢teva ore oferte personalizate pentru ruta RomÃ¢nia-Olanda.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii regulate', icon: 'persoane' },
      { name: 'MarfÄƒ ComercialÄƒ', description: 'Transport business', icon: 'paleti' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ',
      'Amsterdam, Rotterdam, Haga, Utrecht',
      'Transportatori experimentaÈ›i',
      'Suport Ã®n romÃ¢nÄƒ',
      'Recenzii reale',
      'Compari oferte gratuit',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Amsterdam' },
      { ro: 'Cluj-Napoca', eu: 'Rotterdam' },
      { ro: 'TimiÈ™oara', eu: 'Haga' },
      { ro: 'IaÈ™i', eu: 'Utrecht' },
      { ro: 'BraÈ™ov', eu: 'Eindhoven' },
      { ro: 'Oradea', eu: 'Groningen' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ?', a: 'Postezi gratuit cererea ta, transportatorii Ã®È›i trimit oferte, tu alegi È™i stabileÈ™ti detaliile direct cu transportatorul ales.' },
      { q: 'ExistÄƒ restricÈ›ii pentru produse?', a: 'RespectÄƒm regulamentele UE. Produse interzise: substanÈ›e periculoase, arme, droguri.' },
    ],
  },
  'romania-scotia': {
    country: 'ScoÈ›ia',
    flag: 'sc',
    title: 'Transport RomÃ¢nia - ScoÈ›ia | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - ScoÈ›ia. Edinburgh, Glasgow, Aberdeen. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - ScoÈ›ia',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - ScoÈ›ia',
    intro: 'ScoÈ›ia, cu peisaje spectaculoase, universitÄƒÈ›i prestigioase È™i oportunitÄƒÈ›i Ã®n sectoare diverse, are o comunitate romÃ¢neascÄƒ Ã®n creÈ™tere constantÄƒ. De la Edinburgh (capitala culturalÄƒ È™i financiarÄƒ) la Glasgow (cel mai mare city), Aberdeen (centrul industriei petroliere), È™i Dundee (city of design), romÃ¢nii gÄƒsesc oportunitÄƒÈ›i excelente. Platforma Curierul Perfect te conecteazÄƒ cu transportatori specializati pe ruta RomÃ¢nia-ScoÈ›ia care Ã®nÈ›eleg procedurile post-Brexit. Transportul spre ScoÈ›ia necesitÄƒ transportatori cu experienÈ›Äƒ Ã®n trecerea graniqueÈ›ei È™i documentaÈ›ia vamalÄƒ necesarÄƒ dupÄƒ ieÈ™irea UK din UE. Transportatorii noÈ™tri sunt la zi cu toate reglementÄƒrile È™i pot asigura un transport fÄƒrÄƒ Ã®ntÃ¢rzieri sau probleme birocratice. Acoperim toate zonele ScoÈ›iei: Lowlands cu Edinburgh È™i Glasgow, Highlands cu Inverness, nord-estul cu Aberdeen È™i Dundee, plus insulele Orkney È™i Shetland prin conexiuni cu ferry. Serviciile includ: colete de toate dimensiunile, transport mobilÄƒ pentru relocari complete, cÄƒlÄƒtorii confortabile cu microbuze moderne, transport autoturisme cu asigurare full. MulÈ›i romÃ¢ni se mutÄƒ Ã®n ScoÈ›ia pentru studii (universitÄƒÈ›ile din Edinburgh, Glasgow, St Andrews sunt top-ranked) sau pentru joburi Ã®n IT, healthcare, hospitality. Postezi cererea gratuit, primeÈ™ti oferte de la transportatori cu experienÈ›Äƒ post-Brexit, compari È™i alegi based on recenzii È™i preÈ›uri.',
    extraContent: 'ScoÈ›ia gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ Ã®n creÈ™tere rapidÄƒ, estimatÄƒ la peste 30.000 de persoane, concentrate Ã®n Edinburgh (capitala cu sector financiar È™i tech puternic), Glasgow (cel mai mare oraÈ™, industrial È™i cultural), Aberdeen (centrul industriei petroliere), Dundee (city of design) È™i Inverness. ScoÈ›ia atrage romÃ¢ni Ã®n domenii precum sÄƒnÄƒtate (NHS Scotland angajeazÄƒ activ), IT (Edinburgh este hub tech major), industrie petrolierÄƒ (Aberdeen), hotelÄƒrie, turism È™i universitatea (Edinburgh, Glasgow, St Andrews sunt top-ranked internaÈ›ional). DistanÈ›a RomÃ¢nia-ScoÈ›ia este aproximativ 3000 km, cu transport 4-6 zile pentru colete È™i 42-48 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-ScoÈ›ia includ transport colete adaptat post-Brexit cu documentaÈ›ie vamalÄƒ corectÄƒ, mutÄƒri complete cu consiliere pentru EU Settlement Scheme, transport persoane cu microbuze moderne care fac trecere prin Eurotunnel sau Dover-Calais ferry, plus transport auto cu asigurare full. ScoÈ›ia fiind parte din UK aplicÄƒ reguli vamale post-Brexit similare cu restul Marii Britanii - controale stricte, documentaÈ›ie detaliatÄƒ, restricÈ›ii la anumite alimente.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-ScoÈ›ia: transportatori cu experienÈ›Äƒ doveditÄƒ post-Brexit, preÈ›uri transparente cu economii faÈ›Äƒ de companii internaÈ›ionale, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate de la clienÈ›i romÃ¢ni din ScoÈ›ia, consiliere completÄƒ pentru documentaÈ›ie vamalÄƒ. PosteazÄƒ cererea ta gratuit acum È™i primeÈ™te oferte personalizate de la transportatori experimentaÈ›i pe ruta RomÃ¢nia-ScoÈ›ia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii confortabile', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare autoturisme', icon: 'masini' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Acoperire Edinburgh, Glasgow, Aberdeen',
      'Transportatori cu experienÈ›Äƒ post-Brexit',
      'Recenzii reale de la clienÈ›i',
      'Comunicare Ã®n romÃ¢nÄƒ',
      'Tu alegi oferta potrivitÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Edinburgh' },
      { ro: 'Cluj-Napoca', eu: 'Glasgow' },
      { ro: 'TimiÈ™oara', eu: 'Aberdeen' },
      { ro: 'IaÈ™i', eu: 'Dundee' },
      { ro: 'BraÈ™ov', eu: 'Inverness' },
      { ro: 'Sibiu', eu: 'Perth' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, primeÈ™ti oferte de la transportatori verificaÈ›i, alegi oferta potrivitÄƒ È™i stabileÈ™ti detaliile direct cu transportatorul.' },
      { q: 'Se aplicÄƒ taxe vamale dupÄƒ Brexit?', a: 'Depinde de tipul È™i valoarea transportului. Transportatorii te pot consilia cÃ¢nd discutaÈ›i detaliile.' },
      { q: 'Pot transporta bunuri personale?', a: 'Da, poÈ›i transporta bunuri personale. DiscutÄƒ cu transportatorul pentru detalii despre documente.' },
    ],
  },
  'romania-tara-galilor': {
    country: 'Èšara Galilor',
    flag: 'wls',
    title: 'Transport RomÃ¢nia - Èšara Galilor | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Èšara Galilor. Cardiff, Swansea, Newport. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Èšara Galilor',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Èšara Galilor',
    intro: 'Èšara Galilor oferÄƒ oportunitÄƒÈ›i excelente pentru romÃ¢ni Ã®n domenii variate - de la agriculturÄƒ È™i manufacturing la sÄƒnÄƒtate È™i IT. Cu oraÈ™e dinamice precum Cardiff (capitala È™i centrul economic), Swansea (al doilea oraÈ™ ca mÄƒrime), Newport (centru industrial) È™i Bangor (oraÈ™ universitar), Èšara Galilor atrage tot mai mulÈ›i romÃ¢ni. Platforma Curierul Perfect te ajutÄƒ sÄƒ gÄƒseÈ™ti transportatori verificaÈ›i pentru ruta RomÃ¢nia-Èšara Galilor, care Ã®nÈ›eleg procedurile post-Brexit specifice. DeÈ™i parte din UK, Èšara Galilor are identitate distinctÄƒ È™i comunitate primitorÄƒ. Transportatorii din reÈ›eaua noastrÄƒ acoperÄƒ toate judeÈ›ele galeze: de la sudul industrializat (Cardiff, Newport, Swansea, Valleys) la vestul scenic (Pembrokeshire, Carmarthenshire), nordul (Gwynedd, Anglesey) È™i centrul rural (Powys, Ceredigion). Fie cÄƒ te muÈ›i pentru loc de muncÄƒ Ã®n sectorul medical (NHS Wales angajeazÄƒ activ romÃ¢ni), studii la universitÄƒÈ›i din Cardiff sau Bangor, sau muncÄƒ Ã®n agriculturÄƒ È™i fermele din Carmarthenshire, avem transportatori pentru toate nevoile. Serviciile disponibile: colete de orice dimensiune, transport mobilÄƒ pentru relocari complete, cÄƒlÄƒtorii regulate cu microbuze, transport documente importante. Procesul este transparent: postezi gratuit cererea, primeÈ™ti oferte de la transportatori cu experienÈ›Äƒ pe rute britanice, compari preÈ›urile È™i recenziile, alegi È™i stabileÈ™ti detaliile direct cu transportatorul.',
    extraContent: 'Èšara Galilor (Wales) gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ Ã®n dezvoltare, estimatÄƒ la peste 15.000 de persoane, concentrate Ã®n Cardiff (capitala, centru administrativ È™i cultural), Swansea (al doilea oraÈ™, port industrial), Newport, Wrexham È™i Bangor. RomÃ¢nii din Wales lucreazÄƒ predominant Ã®n sectoarele sÄƒnÄƒtate (NHS Wales), industrie prelucrÄƒtoare, agriculturÄƒ, hotelÄƒrie È™i retail. Cardiff atrage tinerii prin universitatea sa de prestigiu È™i sectorul media (BBC Wales). DistanÈ›a RomÃ¢nia-Èšara Galilor este aproximativ 2900 km, cu transport 4-6 zile pentru colete È™i 42-46 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-Èšara Galilor includ transport colete cu documentaÈ›ie vamalÄƒ post-Brexit completÄƒ, mutÄƒri complete cu consiliere pentru EU Settlement Scheme È™i relocare Ã®n zone rurale galeze, transport persoane cu microbuze moderne care fac trecere prin Eurotunnel sau ferries, plus transport auto. Èšara Galilor fiind parte din UK aplicÄƒ reguli vamale similare cu restul Marii Britanii post-Brexit - documentaÈ›ie detaliatÄƒ, controale stricte la frontiera UK, restricÈ›ii la anumite categorii de produse.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Èšara Galilor: transportatori cu experienÈ›Äƒ doveditÄƒ post-Brexit pe rutele galeze, preÈ›uri competitive cu economii substanÈ›iale faÈ›Äƒ de companii internaÈ›ionale, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate de la clienÈ›i romÃ¢ni din Cardiff, Swansea È™i alte oraÈ™e galeze, consiliere completÄƒ pentru documentaÈ›ie vamalÄƒ È™i formalitÄƒÈ›i. PosteazÄƒ cererea ta gratuit È™i primeÈ™te Ã®n cÃ¢teva ore oferte personalizate pentru ruta RomÃ¢nia-Èšara Galilor.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete toate dimensiunile', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii cu microbuze', icon: 'persoane' },
      { name: 'Documente', description: 'Transport documente importante', icon: 'documente' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ',
      'Cardiff, Swansea, Newport, Bangor',
      'Comunicare directÄƒ cu transportatorul',
      'Transportatori cu experienÈ›Äƒ',
      'Recenzii reale',
      'Compari oferte gratuit',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Cardiff' },
      { ro: 'Cluj-Napoca', eu: 'Swansea' },
      { ro: 'TimiÈ™oara', eu: 'Newport' },
      { ro: 'IaÈ™i', eu: 'Wrexham' },
      { ro: 'BraÈ™ov', eu: 'Bangor' },
      { ro: 'ConstanÈ›a', eu: 'Aberystwyth' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ?', a: 'Postezi cererea gratuit, transportatorii Ã®È›i trimit oferte, tu alegi È™i stabileÈ™ti detaliile direct cu transportatorul ales.' },
      { q: 'ExistÄƒ restricÈ›ii post-Brexit?', a: 'Da, conform regulamentelor post-Brexit. Transportatorii pot oferi detalii specifice.' },
    ],
  },
  'romania-irlanda-de-nord': {
    country: 'Irlanda de Nord',
    flag: 'nir',
    title: 'Transport RomÃ¢nia - Irlanda de Nord | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Irlanda de Nord. Belfast, Derry, Newry. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Irlanda de Nord',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Irlanda de Nord',
    intro: 'Irlanda de Nord, parte din Regatul Unit cu statut special post-Brexit datoritÄƒ Protocolului Irlandei de Nord, este o destinaÈ›ie Ã®n creÈ™tere pentru romÃ¢ni. Cu Belfast (capitala vibrantÄƒ È™i centrul economic), Derry/Londonderry (al doilea oraÈ™), Newry, Lisburn, Armagh È™i Bangor, Irlanda de Nord oferÄƒ locuri de muncÄƒ Ã®n IT, sÄƒnÄƒtate, producÈ›ie È™i servicii. Platforma Curierul Perfect te conecteazÄƒ cu transportatori care Ã®nÈ›eleg regulile specifice aplicate Irlandei de Nord, diferite faÈ›Äƒ de restul UK. Protocolul Irlandei de Nord Ã®nseamnÄƒ cÄƒ existÄƒ reguli vamale speciale Ã®ntre Marea Britanie È™i Irlanda de Nord, iar transportatorii noÈ™tri sunt familiarizaÈ›i cu aceste proceduri pentru a asigura un transport fÄƒrÄƒ probleme. Acoperim Ã®ntreg teritoriul nord-irlandez: zona Belfast Metropolitan cu Belfast, Lisburn, Newtownabbey, regiunea de nord-vest cu Derry È™i Coleraine, nordul cu Ballymena È™i Antrim, estul cu Bangor È™i Downpatrick, sudul cu Newry, Armagh È™i Enniskillen. Serviciile disponibile: colete È™i pachete, transport mobilÄƒ pentru relocari, cÄƒlÄƒtorii regulate, marfÄƒ comercialÄƒ. Belfast este Ã®n dezvoltare rapidÄƒ cu sectorul tech Ã®n creÈ™tere, atrÄƒgÃ¢nd romÃ¢ni cu competenÈ›e IT. Postezi cererea gratuit, primeÈ™ti oferte de la transportatori cu cunoÈ™tinÈ›e despre reglementÄƒrile specifice, compari È™i alegi oferta potrivitÄƒ.',
    extraContent: 'Irlanda de Nord (Northern Ireland) gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ de peste 12.000 de persoane, concentrate Ã®n Belfast (capitala, centru administrativ, financiar È™i cultural), Derry/Londonderry (al doilea oraÈ™), Lisburn, Newry È™i Bangor. RomÃ¢nii din Irlanda de Nord lucreazÄƒ Ã®n sectoarele sÄƒnÄƒtate, industrie alimentarÄƒ, construcÈ›ii, hotelÄƒrie È™i agriculturÄƒ. Belfast atrage tinerii prin sectorul tech Ã®n dezvoltare rapidÄƒ È™i prin universitatea Queens. DistanÈ›a RomÃ¢nia-Irlanda de Nord este aproximativ 3100 km, cu transport care necesitÄƒ planificare specialÄƒ: 5-7 zile pentru colete È™i 50-56 ore pentru persoane, incluzÃ¢nd traversare maritimÄƒ.\n\nServiciile pe ruta RomÃ¢nia-Irlanda de Nord includ transport colete cu documentaÈ›ie vamalÄƒ conform protocolului post-Brexit (situaÈ›ie specialÄƒ Irlanda de Nord), mutÄƒri complete cu consiliere pentru EU Settlement Scheme, transport persoane cu microbuze moderne care fac trecere prin Eurotunnel È™i ferry cÄƒtre Belfast, plus transport auto. Irlanda de Nord are statut special post-Brexit: parte din UK pentru cele mai multe aspecte, dar cu acces preferenÈ›ial la piaÈ›a UE pentru anumite categorii de bunuri, conform Protocolului Irlandez.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Irlanda de Nord: transportatori cu cunoÈ™tinÈ›e specializate despre reglementÄƒrile unice post-Brexit aplicabile Irlandei de Nord, preÈ›uri competitive cu economii faÈ›Äƒ de companii internaÈ›ionale, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate de la clienÈ›i romÃ¢ni din Belfast È™i alte oraÈ™e, consiliere completÄƒ pentru documentaÈ›ie vamalÄƒ complexÄƒ. PosteazÄƒ cererea ta gratuit acum È™i primeÈ™te oferte personalizate pentru ruta RomÃ¢nia-Irlanda de Nord.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii confortabile', icon: 'persoane' },
      { name: 'MarfÄƒ ComercialÄƒ', description: 'Transport business', icon: 'paleti' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Belfast, Derry, Newry, Lisburn',
      'Transportatori verificaÈ›i',
      'Suport Ã®n limba romÃ¢nÄƒ',
      'Recenzii reale de la clienÈ›i',
      'Compari È™i alegi oferta potrivitÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Belfast' },
      { ro: 'Cluj-Napoca', eu: 'Derry' },
      { ro: 'TimiÈ™oara', eu: 'Newry' },
      { ro: 'IaÈ™i', eu: 'Lisburn' },
      { ro: 'BraÈ™ov', eu: 'Armagh' },
      { ro: 'Craiova', eu: 'Bangor' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, primeÈ™ti oferte de la transportatori, alegi oferta potrivitÄƒ È™i stabileÈ™ti detaliile direct cu transportatorul ales.' },
      { q: 'ExistÄƒ particularitÄƒÈ›i pentru Irlanda de Nord?', a: 'Da, datoritÄƒ Protocolului Irlandei de Nord existÄƒ reguli specifice. Transportatorii pot oferi detalii.' },
    ],
  },
  'romania-moldova': {
    country: 'Moldova',
    flag: 'md',
    title: 'Transport RomÃ¢nia - Moldova | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Moldova. ChiÈ™inÄƒu, BÄƒlÈ›i, Cahul. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Moldova',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Moldova',
    intro: 'Moldova, È›ara vecinÄƒ cu legÄƒturi istorice, culturale È™i lingvistice puternice cu RomÃ¢nia, beneficiazÄƒ de o reÈ›ea extinsÄƒ de transport cu curse extrem de frecvente. DistanÈ›a scurtÄƒ È™i lipsa barierelor lingvistice fac ca transportul sÄƒ fie simplu È™i rapid. Platforma Curierul Perfect te conecteazÄƒ cu transportatori care efectueazÄƒ curse zilnice Ã®ntre RomÃ¢nia È™i Moldova. Principalele rute includ: BucureÈ™ti-ChiÈ™inÄƒu (cea mai frecventatÄƒ), IaÈ™i-ChiÈ™inÄƒu sau BÄƒlÈ›i (extrem de scurtÄƒ, sub 2 ore), GalaÈ›i-Cahul, Suceava-EdineÈ›, BacÄƒu-Soroca. Transportatorii acoperÄƒ Ã®ntreaga RepublikÄƒ Moldova: ChiÈ™inÄƒu (capitala È™i cel mai mare oraÈ™), BÄƒlÈ›i (nordul È›Äƒrii), Cahul È™i Cantemir (sudul Moldovei), Soroca È™i EdineÈ› (nord-estul), Ungheni (graniÈ›a cu RomÃ¢nia), Orhei, HÃ¢nceÈ™ti, Comrat (GÄƒgÄƒuzia). Traficul Ã®ntre cele douÄƒ È›Äƒri este intens datoritÄƒ familiilor cu membri Ã®n ambele È›Äƒri, studenÈ›ilor moldoveni care studiazÄƒ Ã®n RomÃ¢nia È™i schimburilor comerciale. Serviciile includ: colete personale frecvente (mulÈ›i trimit pachete sÄƒptÄƒmÃ¢nal), transport mobilÄƒ, cÄƒlÄƒtorii zilnice cu microbuze, produse alimentare proaspete (fructe, legume, specialitÄƒÈ›i locale). Procedurile vamale sunt simplificate pentru cetÄƒÈ›enii romÃ¢ni È™i moldoveni. Postezi cererea, primeÈ™ti oferte rapid (adesea Ã®n cÃ¢teva ore), alegi transportatorul.',
    extraContent: 'Republica Moldova este vecinul cel mai apropiat cultural È™i lingvistic al RomÃ¢niei, iar transportul Ã®ntre cele douÄƒ È›Äƒri este intens datoritÄƒ legÄƒturilor familiale puternice, comerÈ›ului bilateral semnificativ È™i mobilitÄƒÈ›ii crescute. Comunitatea de moldoveni cu cetÄƒÈ›enie romÃ¢nÄƒ este de sute de mii de persoane, iar transferurile Ã®ntre BucureÈ™ti, IaÈ™i, Cluj È™i ChiÈ™inÄƒu, BÄƒlÈ›i, Cahul, Tiraspol sunt zilnice. DistanÈ›a IaÈ™i-ChiÈ™inÄƒu este doar 130 km, iar BucureÈ™ti-ChiÈ™inÄƒu aproximativ 450 km, cu timp de transport 6-10 ore pentru colete È™i 8-12 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-Moldova includ transport colete cu livrare rapidÄƒ (24-48 ore), mutÄƒri complete pentru relocarea familiilor, transport persoane cu microbuze regulate care pleacÄƒ din mai multe oraÈ™e romÃ¢neÈ™ti spre ChiÈ™inÄƒu È™i alte destinaÈ›ii moldoveneÈ™ti, plus transport marfÄƒ comercialÄƒ. Moldova nu este Ã®n UE, deci toate transporturile necesitÄƒ vÄƒmuire la graniÈ›a AlbiÈ›a-LeuÈ™eni, Sculeni-Sculeni, GiurgiuleÈ™ti-Reni sau Stanca-CosteÈ™ti. DocumentaÈ›ia vamalÄƒ trebuie Ã®ntocmitÄƒ corect: facturÄƒ pro forma, listÄƒ detaliatÄƒ conÈ›inut, document identitate.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Moldova: transportatori cu experienÈ›Äƒ vastÄƒ pe trecerile vamale moldoveneÈ™ti, preÈ›uri foarte competitive datoritÄƒ distanÈ›ei reduse, comunicare directÄƒ Ã®n romÃ¢nÄƒ (limba comunÄƒ), recenzii verificate de la mii de clienÈ›i, flexibilitate maximÄƒ Ã®n programare (curse aproape zilnice). PosteazÄƒ cererea ta gratuit È™i primeÈ™te Ã®n doar cÃ¢teva ore oferte personalizate pentru ruta RomÃ¢nia-Moldova.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete frecvent', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii zilnice', icon: 'persoane' },
      { name: 'Produse Alimentare', description: 'Transport produse proaspete', icon: 'perisabile' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ',
      'Curse foarte frecvente',
      'LimbÄƒ comunÄƒ - fÄƒrÄƒ bariere',
      'Transportatori verificaÈ›i',
      'Recenzii reale',
      'Acoperire completÄƒ Moldova',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'ChiÈ™inÄƒu' },
      { ro: 'IaÈ™i', eu: 'BÄƒlÈ›i' },
      { ro: 'GalaÈ›i', eu: 'Cahul' },
      { ro: 'BacÄƒu', eu: 'Soroca' },
      { ro: 'BraÈ™ov', eu: 'Ungheni' },
      { ro: 'Suceava', eu: 'EdineÈ›' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, primeÈ™ti oferte de la transportatori, alegi oferta potrivitÄƒ È™i stabileÈ™ti detaliile direct cu transportatorul.' },
      { q: 'Sunt necesare documente speciale?', a: 'Pentru bunuri personale nu sunt necesare documente speciale la trecerea frontierei RomÃ¢nia-Moldova. Pentru transport comercial discutÄƒ cu transportatorul.' },
      { q: 'CÃ¢t dureazÄƒ transportul?', a: 'ÃŽn funcÈ›ie de rutÄƒ, Ã®ntre 4-12 ore. DiscutÄƒ cu transportatorul pentru estimÄƒri exacte.' },
    ],
  },
  'romania-irlanda': {
    country: 'Irlanda',
    flag: 'ie',
    title: 'Transport RomÃ¢nia - Irlanda | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Irlanda. Dublin, Cork, Galway. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Irlanda',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Irlanda',
    intro: 'Irlanda continuÄƒ sÄƒ fie o destinaÈ›ie extrem de popularÄƒ pentru romÃ¢ni, cu oportunitÄƒÈ›i excelente de muncÄƒ Ã®n tech, healthcare, construcÈ›ii, hospitality È™i alte sectoare. Economia irlandezÄƒ puternicÄƒ, salariile competitive È™i mediul multicultural atrag anual mii de romÃ¢ni. Platforma Curierul Perfect faciliteazÄƒ conectarea cu transportatori profesioniÈ™ti pe ruta RomÃ¢nia-Irlanda. Dublin (capitala È™i hub-ul tech european - sediul Google, Facebook, Amazon), Cork (al doilea city, centru pharma), Galway (oraÈ™ universitar pe coasta de vest), Limerick (manufacturing È™i tech), Waterford (sud-estul), È™i Drogheda (nordul) gÄƒzduiesc comunitÄƒÈ›i romÃ¢neÈ™ti semnificative. Transportatorii din reÈ›eaua noastrÄƒ acoperÄƒ toate provinciile irlandeze: Leinster (Dublin, Drogheda, Dundalk), Munster (Cork, Limerick, Waterford), Connacht (Galway, Sligo), Ulster (Donegal - partea din Republic of Ireland). Serviciile disponibile sunt complete: colete personale È™i comerciale cu tracking, transport mobilÄƒ pentru mutÄƒri rezidenÈ›iale, cÄƒlÄƒtorii regulate confortabile, transport autoturisme. MulÈ›i romÃ¢ni se mutÄƒ permanent Ã®n Irlanda pentru cariere long-term sau relocari familiale, necesitÃ¢nd transportatori de Ã®ncredere. Postezi cererea gratuit cu toate detaliile, primeÈ™ti oferte de la transportatori cu experienÈ›Äƒ pe ruta RomÃ¢nia-Irlanda, compari preÈ›uri È™i servicii, alegi È™i comunici direct.',
    extraContent: 'Irlanda gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ dinamicÄƒ de peste 40.000 de persoane, concentrate Ã®n Dublin (capitala, hub tech european cu sediile Google, Facebook, Microsoft), Cork (al doilea oraÈ™, port important), Limerick, Galway È™i Waterford. RomÃ¢nii din Irlanda lucreazÄƒ Ã®n sectoarele IT È™i tech (Dublin Silicon Docks), industrie farmaceuticÄƒ, sÄƒnÄƒtate (HSE angajeazÄƒ activ), construcÈ›ii, hotelÄƒrie È™i retail. Irlanda atrage tineri romÃ¢ni prin salariile competitive, calitatea vieÈ›ii ridicatÄƒ È™i cultura prietenoasÄƒ. DistanÈ›a RomÃ¢nia-Irlanda este aproximativ 2900 km, iar transportul include traversare maritimÄƒ: 5-7 zile pentru colete, 48-54 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-Irlanda includ transport colete cu tracking complet (Irlanda fiind Ã®n UE nu are restricÈ›ii vamale post-Brexit ca UK), mutÄƒri complete adaptate stilului irlandez, transport persoane cu microbuze moderne care fac trecere prin Eurotunnel È™i ferry cÄƒtre Dublin sau Rosslare, plus transport auto. Spre deosebire de UK, Irlanda este parte integrantÄƒ a UE, ceea ce simplificÄƒ considerabil formalitÄƒÈ›ile vamale È™i permite circulaÈ›ie liberÄƒ a bunurilor pentru consum personal.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Irlanda: transportatori cu experienÈ›Äƒ vastÄƒ pe rutele irlandeze, preÈ›uri competitive cu economii substanÈ›iale faÈ›Äƒ de companii internaÈ›ionale, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate de la sute de clienÈ›i romÃ¢ni din Dublin, Cork È™i alte oraÈ™e, consiliere completÄƒ pentru relocare. PosteazÄƒ cererea ta gratuit acum È™i primeÈ™te Ã®n cÃ¢teva ore oferte personalizate pentru ruta RomÃ¢nia-Irlanda.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii confortabile', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare autoturisme', icon: 'masini' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ',
      'Dublin, Cork, Galway, Limerick',
      'Transportatori cu experienÈ›Äƒ',
      'Comunicare Ã®n romÃ¢nÄƒ',
      'Recenzii reale',
      'Tu alegi oferta potrivitÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Dublin' },
      { ro: 'Cluj-Napoca', eu: 'Cork' },
      { ro: 'TimiÈ™oara', eu: 'Galway' },
      { ro: 'IaÈ™i', eu: 'Limerick' },
      { ro: 'BraÈ™ov', eu: 'Waterford' },
      { ro: 'ConstanÈ›a', eu: 'Drogheda' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ?', a: 'Postezi cererea gratuit, primeÈ™ti oferte, alegi transportatorul È™i stabileÈ™ti detaliile direct cu el.' },
      { q: 'Se pot transporta bunuri voluminoase?', a: 'Da, mulÈ›i transportatori pot prelua colete mari. PosteazÄƒ cererea cu detalii complete.' },
    ],
  },
  'romania-norvegia': {
    country: 'Norvegia',
    flag: 'no',
    title: 'Transport RomÃ¢nia - Norvegia âœ“ Colete, MobilÄƒ, Persoane | Oferte Gratuite',
    metaDescription: 'ðŸšš Transport RomÃ¢nia - Norvegia (Oslo, Bergen, Trondheim). Compari gratuit oferte de la curieri verificaÈ›i. PreÈ› fix, fÄƒrÄƒ comision. PosteazÄƒ cererea Ã®n 2 minute!',
    heroTitle: 'Transport RomÃ¢nia - Norvegia',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Norvegia',
    intro: 'Norvegia, cu salariile dintre cele mai mari din Europa È™i peisaje spectaculoase, atrage mulÈ›i romÃ¢ni pentru oportunitÄƒÈ›i de muncÄƒ Ã®n construcÈ›ii, oil & gas, hospitality, healthcare È™i alte sectoare. Standard de viaÈ›Äƒ ridicat È™i sistemul social avansat fac Norvegia o destinaÈ›ie premium. Platforma Curierul Perfect te conecteazÄƒ cu transportatori specializaÈ›i pe rutele nordice care Ã®nÈ›eleg particularitÄƒÈ›ile transportului spre Norvegia. DistanÈ›a lungÄƒ È™i condiÈ›iile meteo specifice nordului (mai ales iarna) necesitÄƒ transportatori experimentati cu vehicule echipate corespunzÄƒtor. Transportatorii noÈ™tri acoperÄƒ toate regiunile Norvegiei: Oslo È™i Viken (sud-estul, zona capitalÄƒ), Vestland cu Bergen (coasta de vest), TrÃ¸ndelag cu Trondheim (centrul), Rogaland cu Stavanger (sud-vestul, zona petroului), Nordland, Troms È™i Finnmark (nordul extrem). Serviciile includ: colete de toate dimensiunile, transport mobilÄƒ pentru relocari, cÄƒlÄƒtorii regulate (adesea cu opriri intermediare), transport echipamente speciale pentru lucrÄƒtorii din construcÈ›ii sau industry. MulÈ›i romÃ¢ni lucreazÄƒ sezonier Ã®n Norvegia, necesitÃ¢nd transport de bagaje È™i echipamente. Transportatorii pot oferi È™i stocare temporarÄƒ pentru bunuri. Timpii de livrare variazÄƒ Ã®ntre 3-5 zile depending on destinaÈ›ie È™i condiÈ›ii meteo. Postezi cererea cu detalii despre destinaÈ›ie È™i tip transport, primeÈ™ti oferte de la transportatori cu experienÈ›Äƒ nordicÄƒ, compari È™i alegi.',
    extraContent: 'Norvegia atrage tot mai mulÈ›i romÃ¢ni datoritÄƒ salariilor printre cele mai mari din Europa È™i calitÄƒÈ›ii vieÈ›ii remarcabile. Comunitatea romÃ¢neascÄƒ din Norvegia este de peste 15.000 de persoane, concentrate Ã®n Oslo (capitala), Bergen (al doilea oraÈ™, port istoric), Trondheim, Stavanger (centrul industriei petroliere) È™i TromsÃ¸. RomÃ¢nii din Norvegia lucreazÄƒ Ã®n sectoarele construcÈ›ii (cerere mare datoritÄƒ boom-ului imobiliar), industrie petrolierÄƒ offshore, sÄƒnÄƒtate, IT, pescuit comercial È™i turism (mai ales sezonier Ã®n destinaÈ›iile fjord). Norvegia nu este Ã®n UE dar este parte din EEA È™i Schengen. DistanÈ›a RomÃ¢nia-Norvegia este aproximativ 2700 km, cu transport 5-7 zile pentru colete È™i 50-58 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-Norvegia includ transport colete cu vÄƒmuire EEA, mutÄƒri complete cu consiliere pentru relocare definitivÄƒ, transport persoane cu microbuze adaptate distanÈ›elor lungi, plus transport auto specializat. Norvegia aplicÄƒ taxe vamale specifice pentru anumite categorii de bunuri datoritÄƒ statutului non-UE (EEA cu acorduri speciale), iar transportatorii noÈ™tri oferÄƒ consiliere completÄƒ pentru documentaÈ›ia necesarÄƒ È™i calculul taxelor.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Norvegia: transportatori specializaÈ›i cu experienÈ›Äƒ nordicÄƒ solidÄƒ, preÈ›uri competitive pentru o destinaÈ›ie complexÄƒ, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate de la clienÈ›i romÃ¢ni din Oslo È™i alte oraÈ™e, consiliere completÄƒ pentru documentaÈ›ia vamalÄƒ non-UE. PosteazÄƒ cererea ta gratuit È™i primeÈ™te oferte personalizate pentru ruta RomÃ¢nia-Norvegia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii regulate', icon: 'persoane' },
      { name: 'MarfÄƒ SpecialÄƒ', description: 'Transport echipamente', icon: 'paleti' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ',
      'Acoperire Oslo, Bergen, Stavanger',
      'Transportatori experimentaÈ›i pe rute nordice',
      'Suport Ã®n romÃ¢nÄƒ',
      'Recenzii verificate',
      'Compari oferte gratuit',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Oslo' },
      { ro: 'Cluj-Napoca', eu: 'Bergen' },
      { ro: 'TimiÈ™oara', eu: 'Trondheim' },
      { ro: 'IaÈ™i', eu: 'Stavanger' },
      { ro: 'BraÈ™ov', eu: 'Drammen' },
      { ro: 'ConstanÈ›a', eu: 'Kristiansand' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ?', a: 'Postezi cererea gratuit, transportatorii Ã®È›i trimit oferte, tu alegi È™i stabileÈ™ti detaliile direct cu transportatorul.' },
      { q: 'Este transport Ã®n sezonul de iarnÄƒ?', a: 'Da, transportatorii noÈ™tri opereazÄƒ tot anul. Timpii pot varia Ã®n funcÈ›ie de condiÈ›iile meteo.' },
    ],
  },
  'romania-suedia': {
    country: 'Suedia',
    flag: 'se',
    title: 'Transport RomÃ¢nia - Suedia | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Suedia. Stockholm, GÃ¶teborg, MalmÃ¶. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Suedia',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Suedia',
    intro: 'Suedia oferÄƒ oportunitÄƒÈ›i excelente È™i un stil de viaÈ›Äƒ de calitate superioarÄƒ pentru romÃ¢ni, cu echilibru work-life remarcabil, sistem social avansat È™i societate multiculturalÄƒ deschisÄƒ. De la Stockholm (capitala tech È™i financialÄƒ - Spotify, Klarna, Ericsson au sediile aici) la GÃ¶teborg (al doilea city, centrul auto - Volvo), MalmÃ¶ (sud, aproape de Danemarca via podul Oresund), Uppsala (oraÈ™ universitar prestigios), LinkÃ¶ping (È™i Ã–rebro, centro importante, romÃ¢nii gÄƒsesc comunitÄƒÈ›i È™i job-uri. Platforma Curierul Perfect te conecteazÄƒ cu transportatori experientati pe ruta RomÃ¢nia-Suedia care navigheteazÄƒ distanÈ›a lungÄƒ È™i condiÈ›iile nordice eficient. Transportatorii acoperÄƒ toate regiunile: Svealand (Stockholm, Uppsala, VÃ¤stmanland), GÃ¶taland (GÃ¶teborg, MalmÃ¶, LinkÃ¶ping), Norrland (nordul vast cu cites precum UmeÃ¥ È™i LuleÃ¥). Serviciile disponibile: colete È™i pachete cu tracking, transport mobilÄƒ pentru relocari complete, cÄƒlÄƒtorii regulate confortabile, transport documente. Suedia atrage romÃ¢ni pentru joburi Ã®n IT, healthcare (sjukskÃ¶terskor - asistente medicale sunt cÄƒutate), construcÈ›ii, manufacturingautomotive. MulÈ›i transportatori oferÄƒ servicii de Ã®mpachetare È™i protecÈ›ie suplimentarÄƒ pentru transportul lung. Timpii de livrare: 2-4 zile depending on rutÄƒ exactÄƒ. Postezi gratuit cererea detaliatÄƒ, primeÈ™ti oferte de la transportatori cu experienÈ›Äƒ nordicÄƒ, compari preÈ›urile È™i recenziile, alegi È™i stabileÈ™ti programul.',
    extraContent: 'Suedia gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ activÄƒ de peste 20.000 de persoane, concentrate Ã®n Stockholm (capitala, hub financiar È™i tech), GÃ¶teborg (al doilea oraÈ™, port industrial cu fabrica Volvo), MalmÃ¶ (poartÄƒ spre Danemarca via Podul Ã–resund), Uppsala (centru universitar) È™i LinkÃ¶ping. RomÃ¢nii din Suedia lucreazÄƒ Ã®n sectoarele IT (Stockholm Silicon Valley), inginerie auto (Volvo, Scania), sÄƒnÄƒtate, construcÈ›ii, hotelÄƒrie È™i retail. Suedia este parte din UE È™i Schengen, simplificÃ¢nd transportul. DistanÈ›a RomÃ¢nia-Suedia este aproximativ 2200 km, cu transport 4-6 zile pentru colete È™i 38-44 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-Suedia includ transport colete cu tracking complet (fÄƒrÄƒ controale vamale Ã®n UE), mutÄƒri complete cu echipe specializate Ã®n relocare la stilul scandinav (mobilÄƒ modularÄƒ IKEA, biciclete, schiuri), transport persoane cu microbuze moderne, plus transport auto. Suedia fiind Ã®n UE permite circulaÈ›ie liberÄƒ a bunurilor pentru consum personal, fÄƒrÄƒ restricÈ›ii vamale sau taxe suplimentare.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Suedia: transportatori cu experienÈ›Äƒ nordicÄƒ solidÄƒ, preÈ›uri competitive pentru distanÈ›ele lungi, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate de la clienÈ›i romÃ¢ni din Stockholm, GÃ¶teborg È™i alte oraÈ™e, consiliere completÄƒ pentru relocare Ã®n È›arÄƒ scandinavÄƒ. PosteazÄƒ cererea ta gratuit È™i primeÈ™te Ã®n cÃ¢teva ore oferte personalizate pentru ruta RomÃ¢nia-Suedia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii confortabile', icon: 'persoane' },
      { name: 'Documente', description: 'Transport documente', icon: 'documente' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Stockholm, GÃ¶teborg, MalmÃ¶',
      'Transportatori cu experienÈ›Äƒ nordicÄƒ',
      'Comunicare Ã®n romÃ¢nÄƒ',
      'Recenzii reale de la clienÈ›i',
      'Tu alegi transportatorul',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Stockholm' },
      { ro: 'Cluj-Napoca', eu: 'GÃ¶teborg' },
      { ro: 'TimiÈ™oara', eu: 'MalmÃ¶' },
      { ro: 'IaÈ™i', eu: 'Uppsala' },
      { ro: 'BraÈ™ov', eu: 'LinkÃ¶ping' },
      { ro: 'ConstanÈ›a', eu: 'Ã–rebro' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, primeÈ™ti oferte de la transportatori, alegi È™i stabileÈ™ti detaliile direct cu transportatorul ales.' },
      { q: 'CÃ¢t dureazÄƒ transportul?', a: 'Depinde de rutÄƒ È™i condiÈ›iile meteo. ÃŽn medie 2-4 zile. DiscutÄƒ cu transportatorul pentru estimÄƒri.' },
    ],
  },
  'romania-danemarca': {
    country: 'Danemarca',
    flag: 'dk',
    title: 'Transport RomÃ¢nia - Danemarca | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Danemarca. Copenhaga, Aarhus, Odense. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Danemarca',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Danemarca',
    intro: 'Danemarca, cunoscutÄƒ pentru calitatea vieÈ›ii ridicate, sistemul hygge, È™i oportunitÄƒÈ›i economice excelente, atrage tot mai mulÈ›i romÃ¢ni. Cu Copenhaga (capitala cosmopolitÄƒ È™i hub tech), Aarhus (al doilea city, centru universitar È™i cultural), Odense (oraÈ™ul lui Hans Christian Andersen), Aalborg (nordul), È™i Esbjerg (coasta de vest, port major), Danemarca oferÄƒ diversitate de oportunitÄƒÈ›i. Platforma Curierul Perfect faciliteazÄƒ conectarea cu transportatori verificaÈ›i pe ruta RomÃ¢nia-Danemarca. Transportatorii din reÈ›eaua noastrÄƒ cunosc bine rutele prin Germania spre Danemarca È™i pot asigura transport efficient via autostrada sau ferry. Acoperim toate regiunile daneze: Hovedstaden (Copenhaga È™i area metropolitÄƒ), Midtjylland (Aarhus, Silkeborg, centrul È›Äƒrii), Nordjylland (Aalborg, northern peninsula), Syddanmark (Odense, Esbjerg, sudul), SjÃ¦lland (insula cu Roskilde È™i KÃ¸ge). Serviciile disponibile: colete personale È™i comerciale, transport mobilÄƒ pentru mutÄƒri, cÄƒlÄƒtorii regulate, marfÄƒ business. Danemarca are cerere de lucrÄƒtori Ã®n healthcare, construcÈ›ii, agriculturÄƒ, IT, atrÄƒgÃ¢nd romÃ¢ni pentru work sezonier sau permanent. MulÈ›i transportatori fac curse sÄƒptÄƒmÃ¢nale, asigurÃ¢nd disponibilitate constantÄƒ. Postezi cererea gratuit cu detalii despre ce trebuie transportat, primeÈ™ti oferte competitive, compari È™i alegi transportatorul potrivit.',
    extraContent: 'Danemarca gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ dinamicÄƒ de peste 12.000 de persoane, concentrate Ã®n Copenhaga (capitala, hub financiar È™i creativ), Aarhus (al doilea oraÈ™, centru universitar), Odense (oraÈ™ul natal Hans Christian Andersen), Aalborg È™i Esbjerg. RomÃ¢nii din Danemarca lucreazÄƒ Ã®n sectoarele construcÈ›ii, sÄƒnÄƒtate, IT, agriculturÄƒ (mai ales fermele de porci È™i producÈ›ia de lactate), hotelÄƒrie È™i industrie alimentarÄƒ. Danemarca atrage prin calitatea vieÈ›ii ridicatÄƒ, sistemul social generos È™i echilibrul work-life. Danemarca este parte din UE È™i Schengen. DistanÈ›a RomÃ¢nia-Danemarca este aproximativ 1900 km, cu transport 3-5 zile pentru colete È™i 32-38 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-Danemarca includ transport colete cu tracking complet (UE fÄƒrÄƒ controale), mutÄƒri complete adaptate stilului danez (design minimalist, biciclete, mobilÄƒ scandinavÄƒ), transport persoane cu microbuze moderne care fac trecere prin Germania È™i Podul Ã–resund (din Suedia) sau ferry, plus transport auto. Danemarca fiind Ã®n UE simplificÄƒ formalitÄƒÈ›ile vamale È™i permite circulaÈ›ie liberÄƒ pentru consum personal.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Danemarca: transportatori cu experienÈ›Äƒ scandinavÄƒ, preÈ›uri competitive cu economii substanÈ›iale faÈ›Äƒ de companii internaÈ›ionale, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate de la clienÈ›i romÃ¢ni din Copenhaga È™i alte oraÈ™e, consiliere completÄƒ pentru relocare. PosteazÄƒ cererea ta gratuit acum È™i primeÈ™te oferte personalizate pentru ruta RomÃ¢nia-Danemarca.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii regulate', icon: 'persoane' },
      { name: 'MarfÄƒ ComercialÄƒ', description: 'Transport business', icon: 'paleti' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ',
      'Copenhaga, Aarhus, Odense, Aalborg',
      'Transportatori verificaÈ›i',
      'Suport Ã®n romÃ¢nÄƒ',
      'Recenzii reale',
      'Comunicare directÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Copenhaga' },
      { ro: 'Cluj-Napoca', eu: 'Aarhus' },
      { ro: 'TimiÈ™oara', eu: 'Odense' },
      { ro: 'IaÈ™i', eu: 'Aalborg' },
      { ro: 'BraÈ™ov', eu: 'Esbjerg' },
      { ro: 'ConstanÈ›a', eu: 'Randers' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ?', a: 'Postezi cererea gratuit, primeÈ™ti oferte de la transportatori, alegi oferta potrivitÄƒ È™i stabileÈ™ti detaliile direct.' },
      { q: 'Pot transporta mobilÄƒ?', a: 'Da, mulÈ›i transportatori din platformÄƒ sunt specializaÈ›i Ã®n mutÄƒri È™i transport mobilÄƒ. PosteazÄƒ cererea cu detalii.' },
    ],
  },
  'romania-finlanda': {
    country: 'Finlanda',
    flag: 'fi',
    title: 'Transport RomÃ¢nia - Finlanda | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Finlanda. Helsinki, Tampere, Turku. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Finlanda',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Finlanda',
    intro: 'Finlanda, cu sistemul educaÈ›ional de top mondial, industria tech puternicÄƒ (Nokia, rovio - Angry Birds, Supercell), È™i calitatea vieÈ›ii excepÈ›ionalÄƒ, atrage tot mai mulÈ›i romÃ¢ni, special Ã®n domenii IT, engineering, healthcare È™i educaÈ›ie. Helsinki (capitala È™i centrul tech), Tampere (al doilea city, hub industrial È™i IT), Turku (coasta de sud-vest, cel mai vechi city), Oulu (nordul, centru tech È™i universitar), JyvÃ¤skylÄƒ È™i Lahti oferÄƒ oportunitÄƒÈ›i diverse. Platforma Curierul Perfect te conecteazÄƒ cu transportatori specializati pe rutele nordice spre Finlanda, cea mai nordicÄƒ destinaÈ›ie din platforma noastrÄƒ. DistanÈ›a lungÄƒ È™i condiÈ›iile extreme de iarnÄƒ (temperaturi foarte scÄƒzute, zÄƒpadÄƒ abundentÄƒ) necesitÄƒ transportatori cu vehicule echipate special È™i experienÈ›Äƒ vastÄƒ. Transportatorii acoperÄƒ toate regiunile: Uusimaa (Helsinki È™i south coast), Pirkanmaa (Tampere), Varsinais-Suomi (Turku), Pohjois-Pohjanmaa (Oulu, nordul), Laponia (extremul nord cu Rovaniemi). Serviciile includ: colete sigure, transport mobilÄƒ, cÄƒlÄƒtorii (rare dar disponibile), transport echipamente electronice (Finlanda importÄƒ tech). MulÈ›i romÃ¢ni merg pentru jobs Ã®n IT (Helsinki are startups È™i companii mari), nursing (sistem healthcare puternic), engineering. Timpii de livrare: 3-5 zile sau mai mult depending on destinaÈ›ie nordicÄƒ È™i season. Postezi cererea, primeÈ™ti oferte de la transportatori cu experienÈ›Äƒ finlandezÄƒ, alegi based on recenzii.',
    extraContent: 'Finlanda atrage o comunitate romÃ¢neascÄƒ Ã®n creÈ™tere, estimatÄƒ la peste 8.000 de persoane, concentrate Ã®n Helsinki (capitala, hub tech È™i design), Espoo (al doilea oraÈ™, sediul Nokia), Tampere (centru industrial), Turku (vechea capitalÄƒ) È™i Oulu. RomÃ¢nii din Finlanda lucreazÄƒ Ã®n sectoarele IT (Nokia, Supercell, Rovio), inginerie, sÄƒnÄƒtate, educaÈ›ie (sistemul finlandez de top mondial), construcÈ›ii È™i industrie tech. Finlanda atrage prin sistem de educaÈ›ie excelent, salarii competitive È™i calitate ridicatÄƒ a vieÈ›ii. Finlanda este parte din UE È™i Schengen. DistanÈ›a RomÃ¢nia-Finlanda este aproximativ 2500 km, cu transport 5-7 zile pentru colete È™i 46-52 ore pentru persoane (incluzÃ¢nd trecere prin BalticÄƒ).\n\nServiciile pe ruta RomÃ¢nia-Finlanda includ transport colete cu tracking complet (UE fÄƒrÄƒ controale vamale), mutÄƒri complete adaptate stilului nordic, transport persoane cu microbuze moderne care fac trecere prin Polonia È™i BalticÄƒ (ferry Tallinn-Helsinki) sau prin Suedia È™i Podul Ã–resund + ferry, plus transport auto. Finlanda fiind Ã®n UE simplificÄƒ toate formalitÄƒÈ›ile vamale, iar bunurile pentru consum personal circulÄƒ liber.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Finlanda: transportatori cu experienÈ›Äƒ nordicÄƒ solidÄƒ pe rute lungi, preÈ›uri competitive pentru o destinaÈ›ie complexÄƒ geografic, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate de la clienÈ›i romÃ¢ni din Helsinki È™i alte oraÈ™e, consiliere completÄƒ pentru relocare. PosteazÄƒ cererea ta gratuit È™i primeÈ™te oferte personalizate pentru ruta RomÃ¢nia-Finlanda.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete sigur', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii confortabile', icon: 'persoane' },
      { name: 'Electronice', description: 'Transport echipamente electronice', icon: 'electronice' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Helsinki, Tampere, Turku, Oulu',
      'Transportatori cu experienÈ›Äƒ nordicÄƒ',
      'Recenzii verificate',
      'Suport Ã®n romÃ¢nÄƒ',
      'Tu alegi oferta potrivitÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Helsinki' },
      { ro: 'Cluj-Napoca', eu: 'Tampere' },
      { ro: 'TimiÈ™oara', eu: 'Turku' },
      { ro: 'IaÈ™i', eu: 'Oulu' },
      { ro: 'BraÈ™ov', eu: 'JyvÃ¤skylÃ¤' },
      { ro: 'ConstanÈ›a', eu: 'Lahti' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, primeÈ™ti oferte de la transportatori verificaÈ›i, alegi oferta potrivitÄƒ È™i stabileÈ™ti detaliile.' },
      { q: 'ExistÄƒ transport Ã®n iarna nordicÄƒ?', a: 'Da, transportatorii opereazÄƒ tot anul cu experienÈ›Äƒ pe rute nordice. Timpii pot varia Ã®n funcÈ›ie de condiÈ›iile meteo.' },
    ],
  },
  'romania-grecia': {
    country: 'Grecia',
    flag: 'gr',
    title: 'Transport RomÃ¢nia - Grecia | Colete, MobilÄƒ, Persoane',
    metaDescription: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Grecia. Atena, Salonic, Patras. PlatformÄƒ gratuitÄƒ.',
    heroTitle: 'Transport RomÃ¢nia - Grecia',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Grecia',
    intro: 'Grecia, È›ara vecinÄƒ cu legÄƒturi istorice È™i culturale strÃ¢nse cu RomÃ¢nia, este o destinaÈ›ie accesibilÄƒ È™i popularÄƒ. DistanÈ›a relativ scurtÄƒ (ConstanÈ›a-Salonic este doar cÃ¢teva ore) face ca transportul sÄƒ fie rapid È™i eficient. Platforma Curierul Perfect te conecteazÄƒ cu transportatori verificaÈ›i pe ruta RomÃ¢nia-Grecia. Atena (capitala È™i metropola cu peste 3 milioane locuitori), Salonic (al doilea city, centrul nordului), Patras (portul major spre Italia), Heraklion (Creta), Larissa È™i Volos (Tesalia) sunt principale destinaÈ›ii. Transportatorii din reÈ›eaua noastrÄƒ acoperÄƒ Ã®ntreaga Grecie continentalÄƒ È™i pot asigura conexiuni spre insulele majore (Creta, Rhodos, Corfu, Mykonos, Santorini prin ferry ports). Serviciile disponibile: colete frecvente (mulÈ›i greci de origine romÃ¢nÄƒ sau romÃ¢ni Ã®n Grecia trimit regular), transport mobilÄƒ pentru relocari, cÄƒlÄƒtorii confortabile, marfÄƒ comercialÄƒ. Grecia este popularÄƒ pentru turism dar È™i pentru relocari permanente datoritÄƒ climei mediteraneene, costului de viaÈ›Äƒ relativ scÄƒzut, È™i stilului de viaÈ›Äƒ relaxat. MulÈ›i romÃ¢ni deschid businesses Ã®n turism sau se mutÄƒ pentru pensie. Timpii de livrare: 1-3 zile depending on destinaÈ›ie exactÄƒ. Postezi cererea gratuit, primeÈ™ti oferte rapid de la transportatori cu curse regulate, compari È™i alegi.',
    extraContent: 'Grecia gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ activÄƒ de peste 35.000 de persoane, concentrate Ã®n Atena (capitala, centrul administrativ È™i economic), Salonic (al doilea oraÈ™, port important Ã®n nord), Patras (poartÄƒ spre Italia), Heraklion (Creta) È™i Volos. RomÃ¢nii din Grecia lucreazÄƒ Ã®n sectoarele turism È™i hotelÄƒrie (mai ales sezonier Ã®n destinaÈ›iile insulare), construcÈ›ii, agriculturÄƒ (culegere mÄƒsline, citrice), comerÈ› È™i servicii. MulÈ›i romÃ¢ni aleg Grecia ca destinaÈ›ie de vacanÈ›Äƒ È™i transport bunuri personale Ã®ntre RomÃ¢nia È™i casele de vacanÈ›Äƒ sau familia stabilitÄƒ acolo. Grecia este parte din UE È™i Schengen. DistanÈ›a RomÃ¢nia-Grecia este relativ redusÄƒ (1200-1500 km pÃ¢nÄƒ la Atena), cu transport 2-4 zile pentru colete È™i 22-28 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-Grecia includ transport colete cu tracking complet (UE fÄƒrÄƒ controale), mutÄƒri complete pentru romÃ¢nii care se relocheazÄƒ Ã®n Grecia sau revin Ã®n È›arÄƒ, transport persoane cu microbuze regulate care pleacÄƒ din mai multe oraÈ™e romÃ¢neÈ™ti, plus transport auto. Grecia fiind Ã®n UE permite circulaÈ›ie liberÄƒ, iar trecerea se face prin Bulgaria (ruta principalÄƒ) sau Serbia-Macedonia de Nord.\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Grecia: transportatori cu curse regulate pe ruta sud-europeanÄƒ, preÈ›uri competitive datoritÄƒ distanÈ›ei moderate, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate, flexibilitate maximÄƒ pentru transport sezonier (varÄƒ). PosteazÄƒ cererea ta gratuit acum È™i primeÈ™te oferte personalizate pentru ruta RomÃ¢nia-Grecia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete frecvent', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii confortabile', icon: 'persoane' },
      { name: 'MarfÄƒ', description: 'Transport marfÄƒ comercialÄƒ', icon: 'paleti' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ',
      'Atena, Salonic, insulele greceÈ™ti',
      'RutÄƒ relativ scurtÄƒ',
      'Transportatori verificaÈ›i',
      'Recenzii reale',
      'Comunicare Ã®n romÃ¢nÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Atena' },
      { ro: 'ConstanÈ›a', eu: 'Salonic' },
      { ro: 'IaÈ™i', eu: 'Patras' },
      { ro: 'BraÈ™ov', eu: 'Heraklion' },
      { ro: 'Cluj-Napoca', eu: 'Larissa' },
      { ro: 'TimiÈ™oara', eu: 'Volos' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ?', a: 'Postezi cererea gratuit, primeÈ™ti oferte de la transportatori, alegi È™i stabileÈ™ti detaliile direct cu transportatorul ales.' },
      { q: 'ExistÄƒ transport spre insule?', a: 'Da, unii transportatori pot asigura transport pÃ¢nÄƒ la porturi pentru insule. DiscutÄƒ detaliile cÃ¢nd primeÈ™ti oferte.' },
    ],
  },
  'romania-portugalia': {
    country: 'Portugalia',
    flag: 'pt',
    title: 'Transport RomÃ¢nia - Portugalia âœ“ Colete, MobilÄƒ | Curieri VerificaÈ›i',
    metaDescription: 'ðŸšš Transport rapid RomÃ¢nia - Portugalia (Lisabona, Porto, Faro). Compari oferte gratuite. Livrare 3-4 zile. PlÄƒteÈ™ti direct curierul. PosteazÄƒ acum!',
    heroTitle: 'Transport RomÃ¢nia - Portugalia',
    heroSubtitle: 'GÄƒseÈ™te transportatori pentru ruta RomÃ¢nia - Portugalia',
    intro: 'Portugalia, cu climÄƒ blÃ¢ndÄƒ, costuri de viaÈ›Äƒ accesibile comparativ cu restul Europei de Vest, È™i oportunitÄƒÈ›i Ã®n creÈ™tere, devine tot mai popularÄƒ printre romÃ¢ni. De la Lisabona (capitala vibrantÄƒ È™i centrul tech - Lisbon Web Summit, startups), Porto (nordul, centrul industrial È™i cultural, vinuri Port), Braga (city istoric È™i universitar), la Faro È™i Algarve (sudul turistic), romÃ¢nii gÄƒsesc comunitÄƒÈ›i prietenoase. Platforma Curierul Perfect te ajutÄƒ sÄƒ gÄƒseÈ™ti transportatori pentru ruta RomÃ¢nia-Portugalia, una dintre cele mai lungi din platforma noastrÄƒ. DistanÈ›a considerabilÄƒ necesitÄƒ transportatori experienÈ›ati pe rute lungi europene, cu vehicule Ã®n stare excellentÄƒ È™i planificare atentÄƒ. Transportatorii acoperÄƒ toate regiunile portugheze: Norte (Porto, Braga, GuimarÃ£es, Vila Real), Centro (Coimbra, Aveiro, Viseu), Lisboa e Vale do Tejo (Lisabona, SetÃºbal), Alentejo (interior sudul), Algarve (coasta sudicÄƒ), plus insulele Madeira È™i Azore prin ferry connections. Serviciile disponibile: colete de orice dimensiune, transport mobilÄƒ pentru relocari complete (mulÈ›i romÃ¢ni se mutÄƒ permanent), cÄƒlÄƒtorii pe distanÈ›Äƒ lungÄƒ cu opriri, transport autoturisme. Portugalia atrage pentru lifestyle relaxat, comunitate expat mare, clima plÄƒcutÄƒ tot anul. Timpii de livrare: 3-5 zile depending on rutÄƒ È™i trafic. Postezi cererea detaliatÄƒ, primeÈ™ti oferte de la transportatori cu experienÈ›Äƒ pe rute lungi, compari È™i alegi.',
    extraContent: 'Portugalia gÄƒzduieÈ™te o comunitate romÃ¢neascÄƒ dinamicÄƒ de peste 35.000 de persoane, concentrate Ã®n Lisabona (capitala, centru economic È™i turistic), Porto (al doilea oraÈ™, port atlantic), Coimbra (centru universitar), Braga, Faro (Algarve) È™i Funchal (Madeira). RomÃ¢nii din Portugalia lucreazÄƒ Ã®n sectoarele turism È™i hotelÄƒrie (mai ales Algarve È™i Lisabona), construcÈ›ii (boom imobiliar), agriculturÄƒ, servicii È™i tot mai mult IT (Lisabona devenitÄƒ hub tech european). Portugalia atrage È™i pensionari romÃ¢ni prin programul Non-Habitual Resident cu beneficii fiscale È™i climat blÃ¢nd. Portugalia este parte din UE È™i Schengen. DistanÈ›a RomÃ¢nia-Portugalia este aproximativ 3400 km, una dintre cele mai lungi rute europene, cu transport 5-7 zile pentru colete È™i 50-58 ore pentru persoane.\n\nServiciile pe ruta RomÃ¢nia-Portugalia includ transport colete cu tracking complet (UE fÄƒrÄƒ controale vamale), mutÄƒri complete pentru relocarea familiilor sau pensionarilor, transport persoane cu microbuze adaptate distanÈ›elor lungi (cu pauze regulate È™i confort sporit), plus transport auto. Portugalia fiind Ã®n UE permite circulaÈ›ie liberÄƒ a bunurilor pentru consum personal, iar trecerea se face prin Spania (singura cale terestrÄƒ).\n\nDe ce Curierul Perfect pentru ruta RomÃ¢nia-Portugalia: transportatori specializaÈ›i Ã®n rute lungi vest-europene, preÈ›uri competitive datoritÄƒ scÄƒrii transporturilor, comunicare directÄƒ Ã®n romÃ¢nÄƒ, recenzii verificate de la clienÈ›i romÃ¢ni din Lisabona, Porto È™i alte oraÈ™e, consiliere completÄƒ pentru relocare. PosteazÄƒ cererea ta gratuit È™i primeÈ™te oferte personalizate pentru ruta RomÃ¢nia-Portugalia.',
    services: [
      { name: 'Colete & Pachete', description: 'Transport colete', icon: 'colete' },
      { name: 'Transport MobilÄƒ', description: 'GÄƒseÈ™te transportatori pentru mutÄƒri', icon: 'mobila' },
      { name: 'Transport Persoane', description: 'CÄƒlÄƒtorii pe distanÈ›Äƒ lungÄƒ', icon: 'persoane' },
      { name: 'Transport Auto', description: 'Livrare autoturisme', icon: 'masini' },
    ],
    benefits: [
      'PlatformÄƒ gratuitÄƒ de conectare',
      'Lisabona, Porto, Braga, Faro',
      'Transportatori cu experienÈ›Äƒ pe rute lungi',
      'Comunicare Ã®n romÃ¢nÄƒ',
      'Recenzii reale de la clienÈ›i',
      'Tu alegi oferta potrivitÄƒ',
    ],
    cities: [
      { ro: 'BucureÈ™ti', eu: 'Lisabona' },
      { ro: 'Cluj-Napoca', eu: 'Porto' },
      { ro: 'TimiÈ™oara', eu: 'Braga' },
      { ro: 'IaÈ™i', eu: 'Coimbra' },
      { ro: 'BraÈ™ov', eu: 'Faro' },
      { ro: 'ConstanÈ›a', eu: 'Aveiro' },
    ],
    faq: [
      { q: 'Cum funcÈ›ioneazÄƒ platforma?', a: 'Postezi cererea gratuit, primeÈ™ti oferte de la transportatori, alegi È™i stabileÈ™ti detaliile direct cu transportatorul ales.' },
      { q: 'CÃ¢t dureazÄƒ transportul?', a: 'Transportul spre Portugalia dureazÄƒ 3-5 zile Ã®n funcÈ›ie de rutÄƒ. DiscutÄƒ cu transportatorul pentru estimÄƒri exacte.' },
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
      title: 'Transport RomÃ¢nia - Europa | Curierul Perfect',
      description: 'GÄƒseÈ™te transportatori verificaÈ›i Ã®ntre RomÃ¢nia È™i Europa. PlatformÄƒ gratuitÄƒ de conectare.',
    };
  }

  // Route-specific keywords
  const routeKeywords: Record<string, string[]> = {
    'romania-germania': [
      'transport RomÃ¢nia Germania',
      'curier RomÃ¢nia Germania',
      'transport colete RomÃ¢nia Germania',
      'mutare RomÃ¢nia Germania',
      'transport mobilÄƒ RomÃ¢nia Germania',
      'transport persoane RomÃ¢nia Germania',
      'microbuz RomÃ¢nia Germania',
      'transport Berlin',
      'transport MÃ¼nchen',
      'transport Frankfurt',
      'transport Hamburg',
      'colete BucureÈ™ti Berlin',
      'colete Cluj MÃ¼nchen',
      'transport RomÃ¢nia Berlin',
      'transport RomÃ¢nia MÃ¼nchen',
    ],
    'romania-italia': [
      'transport RomÃ¢nia Italia',
      'curier RomÃ¢nia Italia',
      'transport colete RomÃ¢nia Italia',
      'mutare RomÃ¢nia Italia',
      'transport mobilÄƒ RomÃ¢nia Italia',
      'transport persoane RomÃ¢nia Italia',
      'microbuz RomÃ¢nia Italia',
      'transport Roma',
      'transport Milano',
      'transport Torino',
      'colete BucureÈ™ti Roma',
      'colete Cluj Milano',
      'transport RomÃ¢nia Roma',
      'transport RomÃ¢nia Milano',
    ],
    'romania-spania': [
      'transport RomÃ¢nia Spania',
      'curier RomÃ¢nia Spania',
      'transport colete RomÃ¢nia Spania',
      'mutare RomÃ¢nia Spania',
      'transport mobilÄƒ RomÃ¢nia Spania',
      'transport persoane RomÃ¢nia Spania',
      'microbuz RomÃ¢nia Spania',
      'transport Madrid',
      'transport Barcelona',
      'transport Valencia',
      'colete BucureÈ™ti Madrid',
      'transport RomÃ¢nia Madrid',
      'transport RomÃ¢nia Barcelona',
    ],
    'romania-uk': [
      'transport RomÃ¢nia UK',
      'transport RomÃ¢nia Anglia',
      'curier RomÃ¢nia UK',
      'transport colete RomÃ¢nia UK',
      'mutare RomÃ¢nia Anglia',
      'transport mobilÄƒ RomÃ¢nia UK',
      'transport persoane RomÃ¢nia Londra',
      'microbuz RomÃ¢nia UK',
      'transport Londra',
      'colete BucureÈ™ti Londra',
      'transport RomÃ¢nia Londra',
      'transport RomÃ¢nia Manchester',
    ],
    'romania-franta': [
      'transport RomÃ¢nia FranÈ›a',
      'curier RomÃ¢nia FranÈ›a',
      'transport colete RomÃ¢nia FranÈ›a',
      'mutare RomÃ¢nia FranÈ›a',
      'transport mobilÄƒ RomÃ¢nia FranÈ›a',
      'transport persoane RomÃ¢nia FranÈ›a',
      'microbuz RomÃ¢nia FranÈ›a',
      'transport Paris',
      'transport Lyon',
      'colete BucureÈ™ti Paris',
      'transport RomÃ¢nia Paris',
    ],
    'romania-austria': [
      'transport RomÃ¢nia Austria',
      'curier RomÃ¢nia Austria',
      'transport colete RomÃ¢nia Austria',
      'mutare RomÃ¢nia Austria',
      'transport mobilÄƒ RomÃ¢nia Austria',
      'transport persoane RomÃ¢nia Austria',
      'microbuz RomÃ¢nia Austria',
      'transport Viena',
      'colete BucureÈ™ti Viena',
      'transport RomÃ¢nia Viena',
    ],
  };

  const keywords = routeKeywords[ruta] || [
    `transport RomÃ¢nia ${data.country}`,
    `curier RomÃ¢nia ${data.country}`,
    `transport colete RomÃ¢nia ${data.country}`,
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
        name: 'RomÃ¢nia',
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
              <Image src="/img/flag/ro.svg" alt="RomÃ¢nia" width={48} height={36} className="rounded shadow-lg" />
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
              PosteazÄƒ cerere gratuitÄƒ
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
            {data.intro}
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
              Procesul de transport pe ruta RomÃ¢nia - {data.country} prin platforma Curierul Perfect este conceput pentru maximÄƒ simplitate È™i transparenÈ›Äƒ. ÃŽn primul pas, completezi formularul de cerere cu detaliile transportului: tipul (colete, mobilÄƒ, persoane, auto), dimensiunile aproximative, greutatea estimatÄƒ, adresele de ridicare È™i livrare, plus data doritÄƒ. Cererea ta devine vizibilÄƒ pentru toÈ›i transportatorii verificaÈ›i care opereazÄƒ pe ruta RomÃ¢nia-{data.country}. ÃŽn cÃ¢teva ore, primeÈ™ti Ã®ntre 3 È™i 10 oferte personalizate cu preÈ›uri detaliate, timp estimat de livrare È™i recenziile transportatorilor. Compari toate ofertele Ã®ntr-un singur loc, vezi profilurile complete ale transportatorilor cu istoricul de curse È™i rating-ul mediu, apoi alegi oferta care Ã®È›i convine dupÄƒ preÈ›, recenzii È™i disponibilitate.
            </p>
            <p>
              DupÄƒ ce ai ales transportatorul, comunicarea se face direct prin sistemul integrat de mesagerie al platformei - fÄƒrÄƒ intermediari, fÄƒrÄƒ comisioane ascunse. Transportatorul te contacteazÄƒ pentru a confirma toate detaliile finale: ora exactÄƒ de ridicare, instrucÈ›iuni speciale pentru ambalare sau manipulare, modalitatea de platÄƒ preferatÄƒ, contact al destinatarului din {data.country}. Pe parcursul transportului primeÈ™ti actualizÄƒri regulate prin SMS sau email cu locaÈ›ia vehiculului È™i estimarea de sosire. La destinaÈ›ie, transportatorul contacteazÄƒ destinatarul cu 1-2 ore Ã®nainte de livrare pentru a confirma disponibilitatea. DupÄƒ confirmarea livrÄƒrii, ai posibilitatea sÄƒ laÈ™i o recenzie publicÄƒ pentru transportator, ajutÃ¢nd astfel comunitatea de utilizatori È™i consolidÃ¢nd reputaÈ›ia transportatorilor profesioniÈ™ti.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white pt-4">
              Asigurare, siguranÈ›Äƒ È™i garanÈ›ii pe ruta RomÃ¢nia - {data.country}
            </h2>
            <p>
              SiguranÈ›a bunurilor È™i a pasagerilor pe ruta RomÃ¢nia-{data.country} este prioritatea absolutÄƒ a transportatorilor din platforma Curierul Perfect. ToÈ›i transportatorii verificaÈ›i deÈ›in asigurÄƒri complete: asigurare CMR (Convention relative au contrat de transport international de Marchandises par Route) pentru transport marfÄƒ internaÈ›ional, asigurare RCA valabilÄƒ pentru toate È›Äƒrile tranzitate, asigurare Casco pentru vehiculele utilizate È™i asigurÄƒri de rÄƒspundere civilÄƒ pentru pasageri Ã®n cazul transportului de persoane. Pentru transporturile cu valoare deosebitÄƒ, recomandÄƒm asigurarea suplimentarÄƒ la valoarea declaratÄƒ, care acoperÄƒ integral costul bunurilor Ã®n caz de daune sau pierderi. Procesul de despÄƒgubire este simplu È™i transparent: Ã®n caz de incident, transportatorul documenteazÄƒ situaÈ›ia prin fotografii È™i raport, iar compania de asigurare proceseazÄƒ rapid claim-ul cu sprijinul echipei noastre de suport.
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-white pt-4">
              Sfaturi practice pentru transport reuÈ™it pe ruta RomÃ¢nia - {data.country}
            </h2>
            <p>
              Pentru o experienÈ›Äƒ de transport fÄƒrÄƒ probleme pe ruta RomÃ¢nia-{data.country}, recomandÄƒm cÃ¢teva sfaturi verificate de mii de clienÈ›i: planificÄƒ transportul cu cel puÈ›in 7-10 zile Ã®nainte pentru a primi cele mai bune oferte È™i a avea timp pentru organizare, mai ales Ã®n perioadele aglomerate (varÄƒ, sÄƒrbÄƒtori, Ã®nceput de an È™colar). AmbaleazÄƒ corespunzÄƒtor toate bunurile: foloseÈ™te cutii rezistente de carton dublu pentru obiecte fragile, Ã®nveleÈ™te mobila cu folie cu bule È™i pÄƒturi protectoare, eticheteazÄƒ clar fiecare colet cu numele expeditorului, destinatarului È™i adresa completÄƒ. Pentru transport persoane spre {data.country}, pregÄƒteÈ™te un mic bagaj de mÃ¢nÄƒ cu acte, telefon, Ã®ncÄƒrcÄƒtor, gustÄƒri È™i apÄƒ, deoarece pauzele sunt prevÄƒzute la fiecare 4-5 ore. VerificÄƒ valabilitatea documentelor de identitate (carte de identitate sau paÈ™aport) cu cel puÈ›in 6 luni Ã®nainte de expirare. PÄƒstreazÄƒ contactul permanent cu transportatorul prin telefon sau aplicaÈ›ia de mesagerie a platformei pentru actualizÄƒri Ã®n timp real.
            </p>
            <p>
              Pentru cei care trimit pachete familiei Ã®n {data.country} Ã®n mod regulat, consideraÈ›i un cont permanent pe Curierul Perfect pentru a accesa oferte preferenÈ›iale, istoric complet al transporturilor anterioare È™i transportatori de Ã®ncredere cu care aÈ›i colaborat. MulÈ›i romÃ¢ni din {data.country} ne aleg lunar pentru produse tradiÈ›ionale romÃ¢neÈ™ti (mezeluri, brÃ¢nzÄƒ, dulciuri, conserve fÄƒcute Ã®n casÄƒ), cadouri pentru ocazii speciale, documente importante, medicamente disponibile doar Ã®n RomÃ¢nia sau bunuri personale rÄƒmase acasÄƒ. Comunitatea romÃ¢neascÄƒ din {data.country} a construit o reÈ›ea solidÄƒ de transportatori de Ã®ncredere prin intermediul platformei noastre, iar tu te poÈ›i bucura de aceeaÈ™i calitate È™i transparenÈ›Äƒ. ÃŽncepe acum prin a completa formularul de cerere - este gratuit, dureazÄƒ 2 minute È™i deschide accesul la cea mai mare reÈ›ea de transportatori romÃ¢ni verificaÈ›i pe ruta RomÃ¢nia-{data.country}. Echipa de suport Curierul Perfect este disponibilÄƒ zilnic prin telefon, email È™i chat pentru orice Ã®ntrebare sau asistenÈ›Äƒ.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 sm:py-16 bg-slate-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-white text-center mb-10">
            Servicii disponibile pe ruta RomÃ¢nia - {data.country}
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
            De ce sÄƒ alegi Curierul Perfect?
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
            Rute populare RomÃ¢nia - {data.country}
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
            ÃŽntrebÄƒri frecvente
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
            PregÄƒtit sÄƒ gÄƒseÈ™ti transportatori pentru {data.country}?
          </h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            PosteazÄƒ cererea ta gratuit È™i primeÈ™te oferte de la transportatori verificaÈ›i.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/comanda"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl transition-all"
            >
              PosteazÄƒ cerere gratuitÄƒ
            </Link>
            <Link
              href="/cum-functioneaza"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-xl transition-all border border-white/10"
            >
              Cum funcÈ›ioneazÄƒ?
            </Link>
          </div>
        </div>
      </section>

      {/* Other Routes */}
      <section className="py-12 sm:py-16 bg-slate-900/50 border-t border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl font-bold text-white text-center mb-8">
            Alte rute populare din RomÃ¢nia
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
