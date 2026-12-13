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
    <main className="min-h-screen bg-slate-900 text-white">
      <Breadcrumbs items={[{ name: 'Ghid', href: '/ghid' }]} />

      <section className="relative isolate overflow-hidden px-6 py-16 sm:py-20 lg:py-24">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-80 bg-linear-to-b from-orange-500/10 to-slate-900" />
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-orange-300">Sfaturi practice de transport</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-pretty text-white sm:text-5xl">
              Ghid transport România – Europa
            </h1>
            <p className="mt-5 text-lg/8 text-slate-300">
              Informații utile despre colete, acte, ambalare, transport persoane, mutări, animale de companie și transport auto.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="latest-guides" className="px-6 pb-20 sm:pb-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl lg:mx-0">
            <h2 id="latest-guides" className="text-3xl font-semibold tracking-tight text-pretty text-white sm:text-4xl">
              Ghiduri și articole
            </h2>
            <p className="mt-2 text-lg/8 text-slate-300">
              Pași clari și informații verificate pentru transportul tău.
            </p>
          </div>
          {published.length === 0 ? (
            <p className="mt-10 text-slate-300">Primele articole vor fi publicate în curând.</p>
          ) : (
            <ul className="mx-auto mt-10 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 border-t border-slate-700 pt-10 sm:mt-14 sm:pt-14 lg:mx-0 lg:max-w-none lg:grid-cols-3">
              {published.map((article) => {
                const image = articleImages[article.slug];
                return (
                  <li key={article.slug} className="min-w-0">
                    <article className="group flex h-full flex-col">
                      <Link
                        href={`/ghid/${article.slug}`}
                        className="block w-full overflow-hidden rounded-2xl bg-slate-700 ring-1 ring-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-400"
                        aria-label={`Citește: ${article.title}`}
                      >
                        {image && (
                          <Image
                            src={image.src}
                            alt=""
                            width={1200}
                            height={675}
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 384px"
                            className="block aspect-video h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                          />
                        )}
                      </Link>
                      <div className="mt-5 flex items-center gap-x-4 text-xs">
                        <time dateTime={article.publishDate} className="text-slate-400">
                          {formatArticleDate(article.publishDate)}
                        </time>
                        <span className="rounded-full bg-orange-500/10 px-3 py-1.5 font-medium text-orange-200">
                          {article.category}
                        </span>
                      </div>
                      <div className="relative mt-3 grow">
                        <h3 className="text-lg/6 font-semibold text-white group-hover:text-orange-200">
                          <Link href={`/ghid/${article.slug}`} className="focus-visible:outline-2 focus-visible:outline-orange-400">
                            {article.title}
                          </Link>
                        </h3>
                        <p className="mt-4 line-clamp-3 text-sm/6 text-slate-300">{article.description}</p>
                      </div>
                      <Link
                        href={`/ghid/${article.slug}`}
                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 hover:text-orange-200"
                      >
                        Citește ghidul · {article.readingMinutes} min <span aria-hidden="true">→</span>
                      </Link>
                    </article>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <section className="border-t border-slate-700 bg-slate-800/40 px-6 py-16 sm:py-20 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight text-white">Ai ceva de transportat?</h2>
          <p className="mt-4 text-base/7 text-slate-300">
            Descrie ce vrei să trimiți, iar transportatorii cu documente verificate te contactează prin chat cu propriile
            condiții. Tu alegi.
          </p>
          <Link
            href="/comanda"
            className="mt-8 inline-flex rounded-md bg-orange-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
          >
            Publică gratuit o cerere
          </Link>
        </div>
      </section>
    </main>
  );
}
