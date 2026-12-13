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
    '@id': `${SITE_URL}/#organization`,
    '@type': 'Organization',
    name: 'Curierul Perfect',
    url: SITE_URL,
  };
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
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
    <main className="min-h-screen bg-slate-900 text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <Breadcrumbs
        className="max-w-7xl!"
        items={[
          { name: 'Ghid', href: '/ghid' },
          { name: article.title, href: `/ghid/${article.slug}` },
        ]}
      />

      <article>
        <header className="border-b border-slate-700 bg-slate-800/40 px-6 py-12 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <span className="inline-flex rounded-full bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-200">
              {article.category}
            </span>
            <h1 className="mt-4 max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-pretty text-white sm:text-5xl">
              {article.title}
            </h1>
            <p className="mt-5 text-sm text-slate-400">
              <Link href="/despre" rel="author" className="text-orange-200 underline underline-offset-2 hover:text-orange-300">
                Curierul Perfect
              </Link>
              {' '}· Publicat la <time dateTime={article.publishDate}>{formatArticleDate(article.publishDate)}</time>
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

        <div className="px-6 py-10 sm:py-14 lg:px-8">
          <div className="mx-auto max-w-7xl space-y-10 lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(20rem,0.8fr)] lg:items-start lg:gap-x-16 lg:space-y-0">
            {image && (
              <figure className="lg:sticky lg:top-8 lg:col-start-2 lg:row-start-1">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={1200}
                  height={675}
                  priority
                  sizes="(max-width: 896px) 100vw, 896px"
                  className="w-full rounded-2xl bg-slate-700 object-cover shadow-xl ring-1 ring-white/10"
                />
                <figcaption className="mt-3 text-xs leading-5 text-slate-400">
                  Foto:{' '}
                  <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-white">
                    {image.author}
                  </a>
                  ,{' '}
                  {image.licenseUrl ? (
                    <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer nofollow" className="underline underline-offset-2 hover:text-white">
                      {image.license}
                    </a>
                  ) : (
                    image.license
                  )}
                  , decupată și redimensionată
                </figcaption>
              </figure>
            )}
            <div className="space-y-10 text-base leading-7 text-slate-300 sm:text-lg lg:col-start-1 lg:row-start-1">
            <p className="text-xl leading-8 text-slate-200">{article.intro}</p>

            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{section.heading}</h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc space-y-2 pl-6 marker:text-orange-400">
                    {section.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <aside className="rounded-2xl border border-orange-500/25 bg-orange-500/10 p-6 text-center sm:p-8">
              <h2 className="mb-3 text-2xl font-semibold text-white">Ai nevoie de un transportator?</h2>
              <p className="mb-6 text-base text-slate-300">
                Descrie gratuit ce vrei să transporți. Transportatorii cu documente verificate de echipa noastră te
                contactează prin chat cu propriile condiții, iar tu alegi. Platforma nu percepe comision.
              </p>
              <Link href="/comanda" className="inline-flex rounded-md bg-orange-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400">
                Publică gratuit o cerere de transport
              </Link>
            </aside>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">Întrebări frecvente</h2>
              {article.faqs.map((f) => (
                <div key={f.q} className="rounded-xl border border-slate-700 bg-slate-800 p-5 shadow-sm sm:p-6">
                  <h3 className="mb-2 text-lg font-semibold text-white">{f.q}</h3>
                  <p className="text-base text-slate-300">{f.a}</p>
                </div>
              ))}
            </section>

            {(article.relatedRoutes.length > 0 || services.length > 0) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {article.relatedRoutes.length > 0 && (
                  <section className="rounded-xl border border-slate-700 bg-slate-800 p-5 shadow-sm sm:p-6">
                    <h2 className="mb-4 text-xl font-semibold text-white">Rute relevante</h2>
                    <ul className="space-y-2 text-base">
                      {article.relatedRoutes.map((route) => (
                        <li key={route}>
                          <Link href={`/transport/${route}`} className="text-orange-300 hover:text-orange-200">
                            Transport {getRouteLabel(route)}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                {services.length > 0 && (
                  <section className="rounded-xl border border-slate-700 bg-slate-800 p-5 shadow-sm sm:p-6">
                    <h2 className="mb-4 text-xl font-semibold text-white">Servicii relevante</h2>
                    <ul className="space-y-2 text-base">
                      {services.map((s) => (
                        <li key={s.id}>
                          <Link href={`/servicii/${s.id}`} className="text-orange-300 hover:text-orange-200">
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
        </div>
      </article>

      {others.length > 0 && (
        <section className="border-t border-slate-700 bg-slate-800/40 px-6 py-12 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-6 text-3xl font-semibold tracking-tight text-white">Alte articole</h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {others.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/ghid/${a.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 shadow-sm transition hover:shadow-md"
                  >
                    {articleImages[a.slug] && (
                      <Image src={articleImages[a.slug].src} alt="" width={1200} height={675} sizes="(max-width: 768px) 100vw, 33vw" className="aspect-video w-full object-cover" />
                    )}
                    <span className="px-5 pt-4 text-xs font-medium text-orange-200">{a.category}</span>
                    <span className="px-5 pb-5 pt-2 font-semibold text-white group-hover:text-orange-200">
                      {a.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-center">
              <Link href="/ghid" className="font-medium text-orange-300 hover:text-orange-200">
                Vezi toate ghidurile
              </Link>
            </p>
          </div>
        </section>
      )}
    </main>
  );
}
