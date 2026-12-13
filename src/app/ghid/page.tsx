import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/seo/Breadcrumbs';
import { SITE_URL, formatArticleDate, getPublishedArticles } from '@/content/ghid';
import { articleImages } from '@/content/ghid/images';

// Rendered per request so scheduled articles go live exactly on their publish date.
export const dynamic = 'force-dynamic';

const description =
  'Ghiduri practice pentru transport între România și Europa: colete, acte vamale, ambalare, transport persoane, mutări, animale și transport auto.';

export const metadata: Metadata = {
  title: 'Ghid transport România - Europa',
  description,
  alternates: {
    canonical: `${SITE_URL}/ghid`,
  },
  openGraph: {
    title: 'Ghid transport România - Europa | Curierul Perfect',
    description,
    url: `${SITE_URL}/ghid`,
    type: 'website',
    images: ['/opengraph-image'],
  },
};

export default function GhidPage() {
  const published = getPublishedArticles();

  return (
    <main className="min-h-screen bg-slate-900">
      <Breadcrumbs items={[{ name: 'Ghid', href: '/ghid' }]} />

      <section className="py-12 sm:py-16 px-4 bg-linear-to-b from-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Ghid transport <span className="text-gradient">România - Europa</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 leading-relaxed max-w-2xl mx-auto">
            Sfaturi practice despre trimiterea coletelor, acte și reguli vamale, ambalare, transport persoane, mutări,
            animale de companie și transport auto.
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          {published.length === 0 ? (
            <p className="text-center text-gray-300">Primele articole vor fi publicate în curând.</p>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {published.map((article, index) => {
                const image = articleImages[article.slug];
                return (
                <li key={article.slug}>
                  <Link
                    href={`/ghid/${article.slug}`}
                    className="card overflow-hidden h-full flex flex-col hover:border-orange-500/40 transition-colors group"
                  >
                    {image && (
                      <Image
                        src={image.src}
                        alt=""
                        width={1200}
                        height={675}
                        priority={index < 3}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 384px"
                        className="w-full h-auto aspect-video object-cover"
                      />
                    )}
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-3 text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-orange-500/15 text-orange-300 font-medium">
                        {article.category}
                      </span>
                      <time dateTime={article.publishDate} className="text-gray-400">
                        {formatArticleDate(article.publishDate)}
                      </time>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors">
                      {article.title}
                    </h2>
                    <p className="text-sm text-gray-300 leading-relaxed flex-1">{article.description}</p>
                    <span className="mt-4 text-sm text-orange-400 font-medium">
                      Citește ghidul · {article.readingMinutes} min
                    </span>
                    </div>
                  </Link>
                </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 px-4 bg-slate-800/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Ai ceva de transportat?</h2>
          <p className="text-gray-300 mb-8">
            Descrie ce vrei să trimiți, iar transportatorii cu documente verificate te contactează prin chat cu propriile
            condiții. Tu alegi.
          </p>
          <Link href="/comanda" className="btn-primary px-8 py-3 inline-block">
            Publică gratuit o cerere de transport
          </Link>
        </div>
      </section>
    </main>
  );
}
