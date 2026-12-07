import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { getArticle } from '@/lib/articles';
import styles from './article.module.css';

export const revalidate = 3600;

export function generateStaticParams() {
  return [];
}

const SITE_URL = 'https://curierulperfect.com';
const dateFormat = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: 'Articol negăsit', robots: { index: false } };

  const url = `${SITE_URL}/articole/${article.slug}`;
  return {
    title: article.title,
    description: article.metaDescription,
    keywords: article.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.metaDescription,
      url,
      type: 'article',
      locale: 'ro_RO',
      siteName: 'Curierul Perfect',
      publishedTime: article.publishedAt || undefined,
      modifiedTime: article.updatedAt || undefined,
      images: article.heroImageUrl ? [{ url: article.heroImageUrl, alt: article.title }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.metaDescription,
      images: article.heroImageUrl ? [article.heroImageUrl] : undefined,
    },
  };
}

// Prevents "</script>" inside JSON strings from closing the JSON-LD tag early.
const jsonLd = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const url = `${SITE_URL}/articole/${article.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    image: article.heroImageUrl || undefined,
    datePublished: article.publishedAt || undefined,
    dateModified: article.updatedAt || undefined,
    inLanguage: 'ro-RO',
    mainEntityOfPage: url,
    author: { '@type': 'Organization', name: 'Curierul Perfect', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Curierul Perfect', url: SITE_URL },
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(articleSchema) }} />
      {article.faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(article.faqJsonLd) }} />
      )}
      <Breadcrumbs items={[{ name: 'Articole', href: '/articole' }, { name: article.title }]} />

      <article className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-white">{article.title}</h1>
          {article.publishedAt && (
            <p className="mt-3 text-sm text-gray-400">
              Publicat <time dateTime={article.publishedAt}>{dateFormat.format(new Date(article.publishedAt))}</time>
            </p>
          )}
        </header>

        {article.heroImageUrl && (
          <div className="relative mb-10 aspect-video overflow-hidden rounded-2xl">
            <Image
              src={article.heroImageUrl}
              alt={article.title}
              fill
              priority
              sizes="(min-width: 768px) 768px, 100vw"
              className="object-cover"
            />
          </div>
        )}

        <div className={styles.prose} dangerouslySetInnerHTML={{ __html: article.contentHtml }} />

        <aside className="mt-12 rounded-2xl border border-orange-500/30 bg-slate-900 p-6 text-center">
          <p className="text-lg font-semibold text-white">Ai ceva de transportat?</p>
          <p className="mt-1 text-gray-400">Plasează o comandă gratuită și primește oferte de la transportatori verificați.</p>
          <Link
            href="/comanda"
            className="mt-4 inline-block rounded-xl bg-orange-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-orange-600"
          >
            Cere oferte acum
          </Link>
        </aside>
      </article>
    </div>
  );
}
