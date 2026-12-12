import { MetadataRoute } from 'next';
import { serviceTypes } from '@/lib/constants';
import { transportRoutes } from './transport/[ruta]/page';
import { getPublishedArticles } from '@/content/ghid';

// Regenerate hourly so scheduled /ghid articles appear without a redeploy
// Rendered per request so scheduled articles go live exactly on their publish date.
export const dynamic = 'force-dynamic';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://curierulperfect.com';
  
  // Main pages - highest priority
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      changeFrequency: 'daily',
      priority: 1,
    },
  ];

  // Service landing pages - derived from constants for single source of truth
  // Priority based on service popularity
  const servicePriorities: Record<string, number> = {
    colete: 0.9,
    persoane: 0.9,
    mobila: 0.85,
    animale: 0.85,
    platforma: 0.8,
    tractari: 0.8,
    electronice: 0.8,
    plicuri: 0.8,
    paleti: 0.75,
  };

  const servicePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/servicii`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...serviceTypes.map(service => ({
      url: `${baseUrl}/servicii/${service.id}`,
      changeFrequency: 'weekly' as const,
      priority: servicePriorities[service.id] || 0.75,
    })),
  ];

  // Transport route pages - derived from transportRoutes export for single source of truth
  // Priority based on diaspora population size and route popularity
  const routePriorities: Record<string, number> = {
    'romania-italia': 0.9,      // Largest Romanian diaspora
    'romania-germania': 0.9,    // Second largest diaspora
    'romania-uk': 0.85,         // Major destination, umbrella UK page
    'romania-anglia': 0.85,     // Major destination, post-Brexit complexity
    'romania-franta': 0.8,      // Growing diaspora, Paris, Lyon
    'romania-spania': 0.85,     // Large diaspora
    'romania-austria': 0.8,     // Proximity, frequent routes
    'romania-belgia': 0.8,
    'romania-olanda': 0.8,
    'romania-irlanda': 0.8,     // Growing diaspora
    'romania-moldova': 0.8,     // Neighboring country, very frequent
    'romania-grecia': 0.75,     // Neighboring country
    'romania-portugalia': 0.75,
    'romania-scotia': 0.7,
    'romania-tara-galilor': 0.7,
    'romania-irlanda-de-nord': 0.7,
    'romania-norvegia': 0.7,
    'romania-suedia': 0.7,
    'romania-danemarca': 0.7,
    'romania-finlanda': 0.65,   // Furthest Nordic destination
  };

  const routePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/transport`,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    ...transportRoutes.map(route => ({
      url: `${baseUrl}/transport/${route}`,
      changeFrequency: 'weekly' as const,
      priority: routePriorities[route] || 0.7,
    })),
  ];

  // Static informational pages - important for user trust and SEO
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/cum-functioneaza`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/faq`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/devino-partener`,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/despre`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/preturi`,
      changeFrequency: 'weekly',
      priority: 0.65,
    },
  ];

  // Legal/compliance pages - lower priority but necessary for trust
  const legalPages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/termeni`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/confidentialitate`,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/gdpr`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/cookies`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/reclamatii`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Guide articles - only those already published (publishDate <= today in Bucharest)
  const guidePages: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/ghid`,
      changeFrequency: 'daily',
      priority: 0.75,
    },
    ...getPublishedArticles().map(article => ({
      url: `${baseUrl}/ghid/${article.slug}`,
      lastModified: article.updatedDate || article.publishDate,
      changeFrequency: 'monthly' as const,
      priority: 0.65,
    })),
  ];

  return [...mainPages, ...servicePages, ...routePages, ...guidePages, ...staticPages, ...legalPages];
}
