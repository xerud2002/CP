import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { getArticles } from '@/lib/articles';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Articole și ghiduri de transport',
  description:
    'Ghiduri practice despre trimiterea coletelor, transport persoane, mutări și curierat între România și Europa: prețuri, sfaturi și pași concreți.',
  alternates: { canonical: 'https://curierulperfect.com/articole' },
  openGraph: {
    title: 'Articole și ghiduri de transport | Curierul Perfect',
    description: 'Ghiduri practice despre colete, transport persoane și mutări între România și Europa.',
    url: 'https://curierulperfect.com/articole',
    type: 'website',
    locale: 'ro_RO',
    siteName: 'Curierul Perfect',
  },
};

const dateFormat = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });

export default async function ArticlesPage() {
  const articles = await getArticles();

  return (
    <div className="min-h-screen bg-slate-950">
      <Breadcrumbs items={[{ name: 'Articole' }]} />
      <section className="max-w-6xl mx-auto px-4 py-10 sm:py-14">
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Articole și ghiduri</h1>
        <p className="text-gray-400 max-w-2xl mb-10">
          Sfaturi practice pentru trimiterea coletelor, transportul persoanelor și mutări între România și Europa.
        </p>

        {articles.length === 0 ? (
          <p className="text-gray-400">În curând publicăm primele articole.</p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link
                  href={`/articole/${article.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition-colors hover:border-orange-500/60"
                >
                  {article.heroImageUrl && (
                    <div className="relative aspect-video">
                      <Image
                        src={article.heroImageUrl}
                        alt={article.title}
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-lg font-semibold text-white group-hover:text-orange-400 transition-colors">
                      {article.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm text-gray-400 line-clamp-3">{article.excerpt}</p>
                    {article.publishedAt && (
                      <time dateTime={article.publishedAt} className="mt-4 text-xs text-gray-500">
                        {dateFormat.format(new Date(article.publishedAt))}
                      </time>
                    )}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
