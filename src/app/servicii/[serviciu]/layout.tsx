import { Metadata } from 'next';

const servicesMetadata: Record<string, { title: string; description: string; keywords: string[] }> = {
  colete: {
    title: 'Transport Colete România - Europa',
    description: 'Publică gratuit o cerere de transport colete între România și Europa și discută în chat cu transportatori interesați.',
    keywords: ['transport colete romania', 'trimite colete uk', 'curier romania germania', 'transport colete europa', 'colete romania anglia'],
  },
  persoane: {
    title: 'Transport Persoane România - Europa',
    description: 'Cereri gratuite de transport persoane între România și Europa. Discută în chat cu transportatorii despre program și bagaje.',
    keywords: ['transport persoane romania', 'curse romania anglia', 'transport persoane germania', 'microbuz romania uk', 'curse romania italia'],
  },
  mobila: {
    title: 'Mutări Internaționale România - Europa',
    description: 'Mutări și transport mobilă între România și Europa. Publică gratuit cererea și discută în chat cu transportatorii.',
    keywords: ['mutari internationale', 'transport mobila romania', 'mutari romania anglia', 'transport mobilier europa', 'mutari romania germania'],
  },
  animale: {
    title: 'Transport Animale România - Europa',
    description: 'Transport câini și pisici între România și Europa: documente necesare și întrebări pentru transportator. Cerere gratuită.',
    keywords: ['transport animale romania', 'transport caini uk', 'transport pisici europa', 'transport animale companie', 'curier animale'],
  },
  platforma: {
    title: 'Transport Auto pe Platformă Europa',
    description: 'Transport auto pe platformă între România și Europa. Publică gratuit cererea și discută în chat cu transportatorii.',
    keywords: ['transport auto platforma', 'transport masini europa', 'platforma auto romania', 'transport vehicule', 'transport auto uk'],
  },
  tractari: {
    title: 'Tractări auto România - Europa',
    description: 'Tractări pentru vehicule avariate între România și Europa. Publică gratuit cererea și discută cu transportatorii.',
    keywords: ['tractari auto', 'asistenta rutiera europa', 'tractari romania', 'depanare auto', 'tractari internationale'],
  },
  electronice: {
    title: 'Transport Electronice România - Europa',
    description: 'Transport televizoare, electrocasnice și echipamente IT între România și Europa. Sfaturi de ambalare. Cerere gratuită.',
    keywords: ['transport electronice', 'transport electrocasnice', 'transport tv europa', 'curier electronice', 'transport it'],
  },
  plicuri: {
    title: 'Curierat Documente Expres Europa',
    description: 'Trimite acte și documente între România și Europa prin transportatori de pe ruta ta. Cerere gratuită.',
    keywords: ['curierat documente', 'transport plicuri', 'curier expres', 'transport documente europa', 'curierat rapid'],
  },
  paleti: {
    title: 'Transport Paleți România - Europa',
    description: 'Transport paleți și marfă paletizată între România și Europa. Publică gratuit cererea și discută cu transportatorii.',
    keywords: ['transport paleti', 'transport marfa paletizata', 'grupaj romania', 'transport paleti europa', 'logistica'],
  },
};

type Props = {
  params: Promise<{ serviciu: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { serviciu } = await params;
  const meta = servicesMetadata[serviciu];
  
  if (!meta) {
    return {
      title: 'Serviciu negăsit',
    };
  }

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: 'ro_RO',
      url: `https://curierulperfect.com/servicii/${serviciu}`,
      siteName: 'Curierul Perfect',
    },
    alternates: {
      canonical: `https://curierulperfect.com/servicii/${serviciu}`,
    },
  };
}

export function generateStaticParams() {
  return [
    { serviciu: 'colete' },
    { serviciu: 'persoane' },
    { serviciu: 'mobila' },
    { serviciu: 'animale' },
    { serviciu: 'platforma' },
    { serviciu: 'tractari' },
    { serviciu: 'electronice' },
    { serviciu: 'plicuri' },
    { serviciu: 'paleti' },
  ];
}

export default function ServiciiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}