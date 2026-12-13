import { getPublishedArticles, SITE_URL } from '@/content/ghid';
import { routesData, transportRouteSlugs } from '@/data/transportRoutes';
import { serviceTypes } from '@/lib/constants';

export const dynamic = 'force-dynamic';

export function GET() {
  const serviceLinks = serviceTypes.map(
    ({ id, name }) => `- [${name}](${SITE_URL}/servicii/${id})`,
  );
  const routeLinks = transportRouteSlugs.map(
    (slug) => `- [România – ${routesData[slug].country}](${SITE_URL}/transport/${slug})`,
  );
  const guideLinks = getPublishedArticles().slice(0, 10).map(
    (article) => `- [${article.title}](${SITE_URL}/ghid/${article.slug}): ${article.description}`,
  );

  const text = [
    '# Curierul Perfect',
    '',
    '> Curierul Perfect este o platformă în limba română care pune în legătură clienții cu transportatori independenți pentru cereri în România și între România și alte țări europene. Clienții publică gratuit cereri; transportatorii interesați răspund în chat. Curierul Perfect nu efectuează transportul, nu percepe comision și nu procesează plăți pentru transport. Disponibilitatea, costul și condițiile se stabilesc direct cu transportatorul.',
    '',
    '## Despre platformă',
    '',
    `- [Pagina principală](${SITE_URL}/): rolul platformei și rute populare`,
    `- [Cum funcționează](${SITE_URL}/cum-functioneaza): pașii pentru clienți și transportatori`,
    `- [Întrebări frecvente](${SITE_URL}/faq): cereri, conturi, verificare și chat`,
    `- [Ce este gratuit](${SITE_URL}/preturi): ce oferă platforma și ce stabilești cu transportatorul`,
    `- [Despre Curierul Perfect](${SITE_URL}/despre): ce face și ce nu face platforma`,
    `- [Contact](${SITE_URL}/contact): canale oficiale de asistență`,
    `- [Devino partener](${SITE_URL}/devino-partener): înregistrarea și verificarea transportatorilor`,
    '',
    '## Servicii',
    '',
    `- [Toate serviciile](${SITE_URL}/servicii): exemple și detalii utile pentru fiecare tip de cerere`,
    ...serviceLinks,
    '',
    '## Rute de transport',
    '',
    `- [Toate rutele](${SITE_URL}/transport): cum descrii traseul; orașele sunt exemple, nu opriri garantate`,
    ...routeLinks,
    '',
    '## Ghiduri',
    '',
    `- [Toate ghidurile publicate](${SITE_URL}/ghid): ambalare, documente și pregătirea transportului`,
    ...guideLinks,
    '',
    '## Opțional',
    '',
    `- [Termeni și condiții](${SITE_URL}/termeni)`,
    `- [Politica de confidențialitate](${SITE_URL}/confidentialitate)`,
    '',
  ].join('\n');

  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}
