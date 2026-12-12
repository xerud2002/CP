import type { Article } from '../types';

export const article: Article = {
  slug: 'greutatea-volumetrica-explicata',
  title: 'Greutatea volumetrică explicată pe înțelesul tuturor',
  description:
    'Ce este greutatea volumetrică, cum se calculează din lungime, lățime și înălțime, de ce contează la colete ușoare dar mari și cum o reduci corect.',
  publishDate: '2027-01-02',
  category: 'Sfaturi',
  readingMinutes: 6,
  intro:
    'Ai pregătit o cutie mare cu perne, haine sau jucării, care cântărește puțin, dar transportatorul îți spune că o socotește ca pe un colet mult mai greu. Nu e o greșeală: este greutatea volumetrică. Mulți transportatori o folosesc pentru că, într-un vehicul, spațiul ocupat contează la fel de mult ca masa. Iată ce înseamnă, cum se calculează și cum poți evita surprizele.',
  sections: [
    {
      heading: 'De ce nu contează doar kilogramele',
      paragraphs: [
        'O dubă sau un camion are o capacitate limitată atât ca greutate, cât și ca volum. Un colet mic, dar foarte greu, ocupă puțin loc. Un colet mare, dar ușor, ocupă mult loc pe care transportatorul nu-l mai poate folosi pentru altceva.',
        'Pentru a trata echitabil ambele situații, mulți transportatori compară greutatea reală cu o greutate calculată din dimensiuni, numită greutate volumetrică, și iau în calcul valoarea mai mare dintre cele două. Nu toți transportatorii lucrează așa; unii stabilesc condițiile după spațiul ocupat, după numărul de cutii sau după alte criterii proprii.',
      ],
    },
    {
      heading: 'Formula de calcul',
      paragraphs: [
        'Greutatea volumetrică se calculează înmulțind cele trei dimensiuni ale coletului, măsurate în centimetri, și împărțind rezultatul la un factor stabilit de fiecare transportator. Formula este: lungime × lățime × înălțime ÷ factor.',
        'Factorul diferă de la un transportator la altul. În practică, se întâlnesc des valori precum 5000 sau 6000 pentru dimensiuni în centimetri, dar singurul factor relevant pentru tine este cel folosit de transportatorul cu care vorbești. Întreabă-l direct.',
      ],
    },
    {
      heading: 'Un exemplu concret',
      paragraphs: [
        'Să luăm o cutie cu dimensiunile de 60 cm lungime, 40 cm lățime și 40 cm înălțime, plină cu haine, care cântărește în realitate 8 kg. Volumul ei este 60 × 40 × 40 = 96.000 cm³.',
        'Dacă transportatorul folosește factorul 5000, greutatea volumetrică este 96.000 ÷ 5000 = 19,2 kg. Cu factorul 6000, rezultatul este 16 kg. În ambele cazuri, greutatea volumetrică este mai mare decât cea reală, așa că transportatorul va lua în calcul valoarea volumetrică.',
        'Dacă aceeași cutie ar fi plină cu cărți și ar cântări 25 kg, greutatea reală ar depăși greutatea volumetrică și ar fi luată în calcul greutatea reală.',
      ],
    },
    {
      heading: 'Cum măsori corect',
      paragraphs: [
        'Măsoară cutia închisă și sigilată, pe exterior, în punctele cele mai largi. Dacă ai o cutie umflată la mijloc sau un obiect care iese în afară, măsoară dimensiunea maximă. Rotunjește în sus, nu în jos.',
        'Pentru coletele fără formă regulată, cum ar fi sacii sau obiectele învelite în folie, măsoară dreptunghiul imaginar în care ar încăpea complet. Exact așa îl va măsura și transportatorul.',
      ],
      bullets: [
        'Măsoară cu cutia închisă, pe exterior.',
        'Folosește centimetri, nu aproximări din ochi.',
        'Notează separat dimensiunile fiecărei cutii.',
        'Cântărește coletul pe un cântar, dacă poți.',
      ],
    },
    {
      heading: 'Cum reduci greutatea volumetrică fără să riști',
      paragraphs: [
        'Alege o cutie potrivită conținutului, nu una mult prea mare umplută cu aer. Hainele și textilele pot fi comprimate în pungi cu vid. Obiectele care se pot demonta ocupă mai puțin spațiu demontate.',
        'Nu sacrifica însă protecția. Un obiect fragil are nevoie de umplutură în jur, iar o cutie prea strâmtă îl pune în pericol. Diferența dintre o cutie potrivită și una exagerat de mare contează mai mult decât câțiva centimetri de protecție.',
        'Uneori e mai avantajos să combini mai multe obiecte într-o cutie mai mare decât să trimiți mai multe cutii mici, alteori invers. Întreabă transportatorul ce variantă preferă.',
      ],
    },
    {
      heading: 'Dimensiunile din cererea ta',
      paragraphs: [
        'În formularul Curierul Perfect poți completa greutatea și dimensiunile coletului. Cu cât acestea sunt mai exacte, cu atât transportatorii îți pot propune condiții realiste. Platforma nu stabilește prețuri și nu afișează tarife; fiecare transportator își comunică propriile condiții prin chat.',
        'Dacă dimensiunile reale diferă de cele declarate, transportatorul poate schimba condițiile la predare. Măsoară o dată corect și scutești pe toată lumea de discuții.',
      ],
    },
    {
      heading: 'Când contează mai mult volumul decât greutatea',
      paragraphs: [
        'Greutatea volumetrică este importantă mai ales pentru transporturile în care spațiul din vehicul este limitat. Un transportator care face curse grupate cu o dubă are un volum fix de încărcare, iar un colet mare și ușor ocupă un loc care ar putea fi folosit pentru alte colete. De aceea, mulți transportatori iau în calcul și volumul, nu doar kilogramele.',
        'Exemple tipice de colete „ușoare dar mari”: perne și pilote, jucării de pluș, cutii cu haine nepresate, abajururi, scaune de mașină pentru copii, cărucioare. Exemple de colete „grele dar mici”: cărți, borcane, unelte, piese auto. Fiecare transportator își stabilește propriul mod de calcul, așa că întreabă-l direct cum procedează.',
        'Pentru mobilă și mutări, transportatorii lucrează adesea cu volumul total, nu cu fiecare cutie în parte. O listă a pieselor mari, cu dimensiunile lor, îi ajută să estimeze cât spațiu ocupă transportul tău.',
      ],
      bullets: [
        'Colete ușoare și mari: comprimă-le sau combină-le cu obiecte grele.',
        'Colete grele și mici: atenție la limita de greutate pe cutie.',
        'Mutări: oferă lista pieselor mari, cu dimensiuni.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Ce este greutatea volumetrică?',
      a: 'Este o greutate calculată din dimensiunile coletului (lungime × lățime × înălțime ÷ factor), folosită de mulți transportatori pentru a ține cont de spațiul ocupat în vehicul.',
    },
    {
      q: 'Ce factor se folosește la împărțire?',
      a: 'Fiecare transportator își stabilește propriul factor. Valori ca 5000 sau 6000 sunt des întâlnite pentru dimensiuni în centimetri, dar întreabă transportatorul ce folosește.',
    },
    {
      q: 'Toți transportatorii folosesc greutatea volumetrică?',
      a: 'Nu. Unii lucrează după spațiul ocupat, după numărul de cutii sau după alte criterii. Clarifică în chat cum se calculează în cazul tău.',
    },
    {
      q: 'Cum reduc greutatea volumetrică?',
      a: 'Folosește o cutie potrivită conținutului, comprimă textilele în pungi cu vid și demontează ce se poate demonta, fără să renunți la protecția obiectelor fragile.',
    },
  ],
  relatedRoutes: ['romania-germania', 'romania-italia'],
  relatedServices: ['colete', 'paleti'],
};
