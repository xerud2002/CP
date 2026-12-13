import type { Article } from '../types';

export const article: Article = {
  slug: 'calcul-volum-mobila-metri-cubi',
  title: 'Cum calculezi volumul mobilei în metri cubi',
  description:
    'Formula simplă pentru m³, conversia din centimetri, exemple pe dulap, canapea, frigider și cutii, plus cum reduci volumul prin demontare.',
  publishDate: '2027-01-25',
  category: 'Mutări',
  readingMinutes: 6,
  intro:
    'Când ceri o ofertă pentru o mutare sau pentru transportul câtorva piese de mobilier, una dintre primele întrebări pe care le primești este: „Cam cât volum aveți?”. Răspunsul în metri cubi îl ajută pe transportator să știe dacă îi încape încărcătura, ce vehicul trimite și dacă poate grupa transportul cu alte comenzi. Nu trebuie să fii inginer ca să îl calculezi. Ai nevoie de o ruletă, de o foaie și de zece minute. Mai jos găsești formula, exemple ilustrative și câteva trucuri care reduc volumul real.',
  sections: [
    {
      heading: 'Formula de bază',
      paragraphs: [
        'Volumul unui obiect în formă de cutie se calculează înmulțind cele trei dimensiuni: lungime × lățime × înălțime. Dacă măsori în metri, rezultatul este direct în metri cubi (m³). Un metru cub este volumul unei cutii de 1 m pe 1 m pe 1 m.',
        'Dacă măsori în centimetri, cum se întâmplă de obicei cu ruleta, înmulțești cele trei valori și împarți rezultatul la 1.000.000. De exemplu, un dulap de 120 × 60 × 200 cm are 1.440.000 cm³, adică 1,44 m³. Mai simplu: transformă fiecare dimensiune în metri înainte (1,2 × 0,6 × 2,0) și obții același rezultat.',
        'Măsoară întotdeauna punctele cele mai late: mânerele, picioarele, cornișele și brațele canapelei. Pentru transport contează spațiul pe care îl ocupă obiectul, nu doar corpul lui.',
      ],
    },
    {
      heading: 'Exemple ilustrative pe obiecte obișnuite',
      paragraphs: [
        'Dimensiunile de mai jos sunt doar exemple, ca să vezi cum se face calculul. Mobila ta poate fi mai mare sau mai mică, așa că măsoar-o pe a ta.',
      ],
      bullets: [
        'Dulap 1,2 × 0,6 × 2,0 m = 1,44 m³.',
        'Canapea 2,2 × 0,9 × 0,85 m ≈ 1,68 m³.',
        'Frigider 0,6 × 0,65 × 1,85 m ≈ 0,72 m³.',
        'Mașină de spălat 0,6 × 0,6 × 0,85 m ≈ 0,31 m³.',
        'Saltea 1,6 × 2,0 × 0,25 m = 0,8 m³.',
        'Cutie de mutare 60 × 40 × 40 cm = 0,096 m³; 20 de astfel de cutii ≈ 1,92 m³.',
      ],
    },
    {
      heading: 'Cum aduni totul într-o estimare',
      paragraphs: [
        'Fă o listă pe camere și treci fiecare obiect cu dimensiunile și volumul lui. Adună apoi totul. Pentru exemplele de mai sus, totalul ar fi aproximativ 6,9 m³. Acesta este volumul „net” al obiectelor.',
        'Un tabel simplu, pe hârtie sau în telefon, cu coloanele obiect, lungime, lățime, înălțime și volum, te ajută să nu uiți nimic. Nu sări peste obiectele mici, dar numeroase: scaunele, lămpile, covoarele rulate, bicicletele, uscătorul de rufe sau plantele în ghiveci adună împreună un volum surprinzător. La fel balconul, boxa și pivnița, care sunt des uitate până în ziua mutării.',
        'În vehicul, obiectele nu se așază perfect unul lângă altul. Rămân goluri între piese, iar unele obiecte nu pot fi puse unele peste altele, de exemplu canapeaua sau frigiderul, care se transportă în picioare. De aceea, spațiul real ocupat este mai mare decât suma volumelor. Spune-i transportatorului volumul calculat și lista obiectelor; el va estima, din experiență, cât spațiu îi trebuie.',
        'Pentru obiectele cu forme neregulate, cum ar fi o masă rotundă, o canapea în L sau o plantă mare, calculează volumul cutiei imaginare în care ar încăpea. O canapea în L o poți împărți în două dreptunghiuri și aduni volumele. O masă rotundă se calculează cu diametrul pe lungime și pe lățime.',
      ],
    },
    {
      heading: 'Demontarea reduce volumul',
      paragraphs: [
        'Mobila asamblată conține mult aer. O masă de 1,6 × 0,9 m cu înălțimea de 0,75 m ocupă aproximativ 1,08 m³. Fără picioare, blatul are doar câțiva centimetri grosime, iar volumul scade la o fracțiune din cel inițial. La fel, un pat demontat ocupă mult mai puțin decât unul întreg, iar un dulap demontat poate fi transportat ca un teanc de plăci.',
        'Demontarea are și alte avantaje: piesele sunt mai ușor de cărat pe scări, se protejează mai bine și riscul de deteriorare în timpul drumului scade. Totuși, nu orice piesă se demontează ușor. Mobila veche lipită sau piesele cu îmbinări fragile pot avea de suferit. Fotografiază mobila înainte de demontare, ca să știi cum o montezi la loc.',
      ],
      bullets: [
        'Pune șuruburile și feroneria în pungi etichetate, lipite de piesa corespunzătoare.',
        'Scoate sertarele și rafturile; transportă-le separat sau umple-le cu obiecte ușoare.',
        'Protejează colțurile și suprafețele lucioase cu folie sau pături.',
        'Întreabă transportatorul dacă poate ajuta la demontare și montare.',
      ],
    },
    {
      heading: 'Greșeli frecvente la măsurare',
      paragraphs: [
        'Cea mai frecventă greșeală este amestecarea unităților: o dimensiune în centimetri și celelalte în metri dau un rezultat de o sută de ori mai mare sau mai mic. Transformă totul în metri înainte de calcul. A doua greșeală este rotunjirea în jos, „ca să nu pară mult”. Un volum subestimat nu te ajută: transportatorul poate veni cu un vehicul prea mic, iar ziua mutării se complică.',
        'Verifică și dimensiunile ușilor, ale liftului și ale casei scării, nu doar ale mobilei. Un dulap care nu trece pe ușă trebuie oricum demontat, iar o canapea care nu încape în lift trebuie cărată pe scări. Aceste informații îl ajută pe transportator să vină pregătit, cu oamenii și sculele potrivite.',
      ],
    },
    {
      heading: 'Ce trimiți transportatorului',
      paragraphs: [
        'Un volum estimat corect te ajută să primești oferte mai precise și evită surprizele în ziua încărcării, când transportatorul descoperă că nu îi încape totul. Pe Curierul Perfect, completează în cererea pentru mobilă sau mutare lista pieselor mari, dimensiunile lor, numărul de cutii și volumul total estimat. Adaugă fotografii, mai ales la obiectele mari sau neobișnuite.',
        'Menționează și ce nu se vede din dimensiuni: etajul, dacă există lift, cât de departe poate parca vehiculul și dacă ai nevoie de ajutor la încărcare. Transportatorii parteneri te contactează prin chat cu propriile condiții, iar tu alegi cu cine lucrezi. Dacă după publicare îți dai seama că ai uitat ceva, anunță transportatorul înainte de ziua preluării.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Cum transform centimetri cubi în metri cubi?',
      a: 'Împarți la 1.000.000. Sau transformi fiecare dimensiune în metri înainte de înmulțire, de exemplu 120 cm devine 1,2 m.',
    },
    {
      q: 'De ce spațiul ocupat în vehicul e mai mare decât volumul calculat?',
      a: 'Pentru că obiectele nu se așază perfect și rămân goluri între ele. Unele piese nu se pot suprapune. Transportatorul estimează spațiul real din experiență.',
    },
    {
      q: 'Merită să demontez mobila?',
      a: 'De obicei da, pentru că reduce volumul și riscul de deteriorare. Evită demontarea pieselor lipite sau fragile și fotografiază mobila înainte.',
    },
    {
      q: 'Volumul este același lucru cu greutatea volumetrică?',
      a: 'Nu. Volumul se măsoară în m³. Greutatea volumetrică este o greutate calculată din volum, folosită în special la colete.',
    },
  ],
  relatedRoutes: ['romania-italia', 'romania-spania', 'romania-germania', 'romania-uk'],
  relatedServices: ['mobila', 'paleti'],
};
