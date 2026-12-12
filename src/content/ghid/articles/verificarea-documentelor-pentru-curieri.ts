import type { Article } from '../types';

export const article: Article = {
  slug: 'verificarea-documentelor-pentru-curieri',
  title: 'Verificarea documentelor pentru curieri: ce trebuie să știi',
  description:
    'Ce documente încarcă transportatorii pe Curierul Perfect, ce înseamnă statusul de verificat și cum îți păstrezi actele la zi.',
  publishDate: '2027-01-11',
  category: 'Curieri',
  readingMinutes: 6,
  intro:
    'Clienții care publică o cerere de transport vor să știe că vorbesc cu o persoană sau o firmă reală, care are dreptul să presteze serviciul. De aceea, pe Curierul Perfect, transportatorii încarcă documentele de identitate și de activitate, iar un administrator le verifică. Acest ghid explică procesul, ce documente sunt relevante și ce înseamnă rezultatul verificării.',
  sections: [
    {
      heading: 'De ce verificăm documentele',
      paragraphs: [
        'Verificarea documentelor reduce riscul ca un client să ajungă la o persoană care nu poate fi identificată. Pentru transportatori, statusul de verificat este un semnal de seriozitate care îi poate ajuta pe clienți să aibă încredere să înceapă o discuție.',
        'Statusul de verificat arată doar că un administrator a verificat documentele încărcate. Nu este o recenzie, o notă sau o garanție a calității serviciului. Platforma nu transportă bunuri și nu este parte la înțelegerea dintre transportator și client.',
      ],
    },
    {
      heading: 'Documente cerute tuturor',
      paragraphs: [
        'Indiferent de serviciile oferite, platforma cere un document de identitate valabil și documentul de înregistrare a firmei. Denumirea exactă a documentului diferă în funcție de țara în care este înregistrată activitatea.',
      ],
      bullets: [
        'Act de identitate valabil (carte de identitate sau pașaport).',
        'Documentul de înregistrare a firmei (pentru România, certificatul CUI/CIF).',
        'Opțional, documentele PFA, II sau IF, dacă activezi sub această formă.',
      ],
    },
    {
      heading: 'Documente pentru servicii specifice',
      paragraphs: [
        'Unele servicii au cerințe legale suplimentare. În secțiunea de verificare din cont vezi documentele relevante pentru serviciile pe care le-ai selectat. Cerințele exacte le stabilește legislația fiecărei țări; în România, de exemplu, ARR emite licențele de transport rutier, iar ANSVSA autorizează transportul animalelor.',
      ],
      bullets: [
        'Persoane: licența de transport persoane.',
        'Animale: autorizația pentru transportul animalelor (în România, de la ANSVSA).',
        'Platformă auto: atestatul pentru operarea platformei.',
        'Tractări: atestatul pentru servicii de tractare și asistență rutieră.',
        'Mobilă și paleți: atestatele pentru transportul de mobilier sau de marfă, unde sunt relevante.',
        'Asigurări: de exemplu, asigurarea CMR pentru transport internațional sau Goods in Transit pentru Marea Britanie.',
      ],
    },
    {
      heading: 'Cum încarci documentele corect',
      paragraphs: [
        'Cele mai frecvente motive pentru întârzieri sunt fotografiile neclare și documentele expirate. Câteva reguli simple ajută verificarea să meargă repede.',
      ],
      bullets: [
        'Fotografiază documentul întreg, pe o suprafață plană, cu lumină bună.',
        'Asigură-te că textul și datele sunt lizibile, fără reflexii.',
        'Încarcă doar documente valabile.',
        'Numele de pe documente trebuie să corespundă cu cel din profil.',
        'Dacă un document are mai multe pagini relevante, încarcă-le pe toate.',
      ],
    },
    {
      heading: 'Ce se întâmplă după încărcare',
      paragraphs: [
        'Documentele intră în coada de verificare. Un administrator le analizează și le aprobă sau le respinge. Dacă un document este respins, vei vedea acest lucru în secțiunea de verificare și îl poți încărca din nou, corectat.',
        'Datele din documente sunt folosite doar pentru verificare. Nu încărca documente care nu îți aparțin sau care au fost modificate; asta duce la respingerea contului.',
      ],
    },
    {
      heading: 'Păstrează documentele la zi',
      paragraphs: [
        'Licențele, autorizațiile și asigurările au termene de valabilitate. Notează datele de expirare și reînnoiește documentele din timp. Când primești un document nou, încarcă-l în cont.',
        'Dacă adaugi un serviciu nou, de exemplu transport de animale sau platformă auto, încarcă și documentele specifice înainte de a răspunde la cereri pentru acel serviciu.',
      ],
    },
    {
      heading: 'Ce înseamnă verificarea pentru clienți',
      paragraphs: [
        'Pentru clienți, statusul de verificat este un punct de plecare, nu un substitut pentru prudență. Clienții sunt încurajați să pună întrebări prin chat, să clarifice condițiile și să nu facă plăți în avans către persoane pe care nu le pot identifica.',
        'Ca transportator, ajuți clientul să aibă încredere atunci când răspunzi clar la întrebări, emiți documente pentru transport și respecți ce ai convenit.',
      ],
    },
    {
      heading: 'Transportatori înregistrați în alte țări',
      paragraphs: [
        'Pe platformă activează și transportatori ale căror firme sunt înregistrate în alte state europene, de exemplu în Marea Britanie, Germania sau Italia. Pentru ei, documentele cerute sunt echivalentele din țara respectivă: actul de identitate, documentul de înregistrare a firmei și autorizațiile cerute de legislația locală pentru serviciile oferite.',
        'Dacă documentele sunt într-o limbă de circulație mai redusă, este util să adaugi o scurtă explicație în profil despre tipul documentului. Pentru transportul internațional, verifică și cerințele țărilor prin care treci, nu doar ale țării în care este înregistrată firma.',
        'În Marea Britanie, de exemplu, asigurarea Goods in Transit este frecvent cerută de clienți pentru transportul de bunuri. În UE, asigurarea CMR acoperă răspunderea transportatorului în transportul rutier internațional de mărfuri. Verifică cu asigurătorul ce acoperă polița ta.',
      ],
      bullets: [
        'Documentele echivalente din țara de înregistrare a firmei.',
        'Autorizații valabile pentru fiecare serviciu oferit.',
        'Asigurări potrivite pentru rutele pe care lucrezi.',
        'Profil completat cu țara de înregistrare și rutele acoperite.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Statusul de verificat înseamnă că transportatorul e recomandat?',
      a: 'Nu. Înseamnă că un administrator a verificat documentele încărcate. Nu este o recenzie sau o garanție a serviciului.',
    },
    {
      q: 'Ce fac dacă un document mi-a fost respins?',
      a: 'Verifică motivul în secțiunea de verificare, corectează problema (de exemplu o fotografie neclară sau un document expirat) și încarcă-l din nou.',
    },
    {
      q: 'Trebuie să încarc documente pentru fiecare serviciu?',
      a: 'Documentele de identitate și de firmă sunt cerute tuturor. Pentru servicii precum persoane, animale, platformă auto sau tractări sunt relevante și autorizațiile specifice.',
    },
  ],
  relatedRoutes: ['romania-germania', 'romania-uk', 'romania-italia'],
  relatedServices: ['persoane', 'animale', 'platforma', 'tractari'],
};
