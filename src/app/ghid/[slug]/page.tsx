import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import { articleImages } from '@/content/ghid/images';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { serviceTypes } from '@/lib/constants';
import {
  SITE_URL,
  formatArticleDate,
  getArticle,
  getPublishedArticles,
  getRouteLabel,
  isPublished,
} from '@/content/ghid';

// Rendered per request so scheduled articles go live exactly on their publish date.
export const dynamic = 'force-dynamic';

type Params = { slug: string };

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || !isPublished(article)) {
    return { title: 'Articol indisponibil', robots: { index: false } };
  }
  const url = `${SITE_URL}/ghid/${article.slug}`;
  const image = articleImages[article.slug];
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${article.title} | Curierul Perfect`,
      description: article.description,
      url,
      type: 'article',
      publishedTime: article.publishDate,
      modifiedTime: article.updatedDate || article.publishDate,
      section: article.category,
      images: image ? [{ url: image.src, width: 1200, height: 675, alt: image.alt }] : ['/opengraph-image'],
    },
  };
}

export default async function GhidArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article || !isPublished(article)) {
    notFound();
  }

  const url = `${SITE_URL}/ghid/${article.slug}`;
  const image = articleImages[article.slug];
  const others = getPublishedArticles()
    .filter((a) => a.slug !== article.slug)
    .sort((a, b) => Number(b.category === article.category) - Number(a.category === article.category))
    .slice(0, 3);
  const services = article.relatedServices
    .map((id) => serviceTypes.find((s) => s.id === id))
    .filter((s): s is (typeof serviceTypes)[number] => Boolean(s));

  const organization = {
    '@type': 'Organization',
    name: 'Curierul Perfect',
    url: SITE_URL,
  };
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    datePublished: article.publishDate,
    dateModified: article.updatedDate || article.publishDate,
    inLanguage: 'ro-RO',
    articleSection: article.category,
    image: image ? `${SITE_URL}${image.src}` : `${SITE_URL}/opengraph-image`,
    author: organization,
    publisher: organization,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: article.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="min-h-screen bg-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Breadcrumbs
        className="max-w-4xl!"
        items={[
          { name: 'Ghid', href: '/ghid' },
          { name: article.title, href: `/ghid/${article.slug}` },
        ]}
      />

      <article>
        <header className="py-10 sm:py-14 px-4 bg-linear-to-b from-slate-800 to-slate-900">
          <div className="max-w-4xl mx-auto">
            <span className="inline-block px-3 py-1 rounded-full bg-orange-500/15 text-orange-300 text-xs font-medium mb-4">
              {article.category}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">{article.title}</h1>
            <p className="text-sm text-gray-400">
              Publicat la <time dateTime={article.publishDate}>{formatArticleDate(article.publishDate)}</time>
              {article.updatedDate && (
                <>
                  {' '}
                  · Actualizat la <time dateTime={article.updatedDate}>{formatArticleDate(article.updatedDate)}</time>
                </>
              )}
              {' '}· {article.readingMinutes} min de citit
            </p>
          </div>
        </header>

        <div className="px-4 py-8 sm:py-12">
          <div className="max-w-4xl mx-auto space-y-10 text-gray-300 leading-relaxed text-base sm:text-lg">
            {image && (
              <figure>
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={675}
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="w-full h-auto rounded-xl border border-white/10"
                />
                <figcaption className="mt-2 text-xs text-gray-400">
                  Foto:{' '}
                  <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-200">
                    {image.author}
                  </a>
                  ,{' '}
                  {image.licenseUrl ? (
                    <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline hover:text-gray-200">
                      {image.license}
                    </a>
                  ) : (
                    image.license
                  )}
                  , decupată și redimensionată
                </figcaption>
              </figure>
            )}
            <p className="text-lg sm:text-xl text-gray-200">{article.intro}</p>

            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl sm:text-3xl font-bold text-white">{section.heading}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-6 space-y-2 marker:text-orange-400">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <aside className="card p-6 sm:p-8 text-center border-orange-500/30">
              <h2 className="text-2xl font-bold text-white mb-3">Ai nevoie de un transportator?</h2>
              <p className="text-gray-300 mb-6 text-base">
                Descrie gratuit ce vrei să transporți. Transportatorii cu documente verificate de echipa noastră te
                contactează prin chat cu propriile condiții, iar tu alegi. Platforma nu percepe comision.
              </p>
              <Link href="/comanda" className="btn-primary px-8 py-3 inline-block">
                Publică gratuit o cerere de transport
              </Link>
            </aside>

            <section className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-white">Întrebări frecvente</h2>
              {article.faqs.map((f) => (
                <div key={f.q} className="card p-5 sm:p-6">
                  <h3 className="text-lg font-semibold text-white mb-2">{f.q}</h3>
                  <p className="text-gray-300 text-base">{f.a}</p>
                </div>
              ))}
            </section>

            {(article.relatedRoutes.length > 0 || services.length > 0) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {article.relatedRoutes.length > 0 && (
                  <section className="card p-5 sm:p-6">
                    <h2 className="text-xl font-bold text-white mb-4">Rute relevante</h2>
                    <ul className="space-y-2 text-base">
                      {article.relatedRoutes.map((route) => (
                        <li key={route}>
                          <Link href={`/transport/${route}`} className="text-orange-400 hover:text-orange-300">
                            Transport {getRouteLabel(route)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {services.length > 0 && (
                  <section className="card p-5 sm:p-6">
                    <h2 className="text-xl font-bold text-white mb-4">Servicii relevante</h2>
                    <ul className="space-y-2 text-base">
                      {services.map((s) => (
                        <li key={s.id}>
                          <Link href={`/servicii/${s.id}`} className="text-orange-400 hover:text-orange-300">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>
            )}
          </div>
        </div>
      </article>

      {others.length > 0 && (
        <section className="py-10 sm:py-14 px-4 bg-slate-800/50">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Alte articole</h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {others.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/ghid/${a.slug}`}
                    className="card p-5 h-full flex flex-col hover:border-orange-500/40 transition-colors group"
                  >
                    <span className="text-xs text-orange-300 mb-2">{a.category}</span>
                    <span className="font-semibold text-white group-hover:text-orange-400 transition-colors">
                      {a.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center">
              <Link href="/ghid" className="text-orange-400 hover:text-orange-300 font-medium">
                Vezi toate ghidurile
              </Link>
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
