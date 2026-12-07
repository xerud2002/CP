import { getApp, getApps, initializeApp } from 'firebase/app';
import { collection, doc, getDoc, getDocs, getFirestore, query, where } from 'firebase/firestore';
import { FilterXSS, getDefaultWhiteList } from 'xss';

// Articles are written to `seoArticles` by the self-hosted SEO engine (doc id = slug).
const COLLECTION = 'seoArticles';
const APP_NAME = 'articles-reader';

export interface ArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  metaDescription: string;
  heroImageUrl: string;
  publishedAt: string;
  updatedAt: string;
}

export interface Article extends ArticleSummary {
  contentHtml: string;
  keywords: string[];
  faqJsonLd: Record<string, unknown> | null;
}

function db() {
  const app = getApps().some((a) => a.name === APP_NAME)
    ? getApp(APP_NAME)
    : initializeApp(
        {
          apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
          projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
          appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
        },
        APP_NAME,
      );
  return getFirestore(app);
}

const str = (v: unknown) => (typeof v === 'string' ? v : '');

function toSummary(slug: string, d: Record<string, unknown>): ArticleSummary {
  return {
    slug,
    title: str(d.title),
    excerpt: str(d.excerpt),
    metaDescription: str(d.meta_description) || str(d.excerpt),
    heroImageUrl: str(d.hero_image_url),
    publishedAt: str(d.published_at),
    updatedAt: str(d.updated_at) || str(d.published_at),
  };
}

const sanitizer = new FilterXSS({
  whiteList: {
    ...getDefaultWhiteList(),
    a: ['href', 'title', 'rel', 'target'],
    img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
    table: [], thead: [], tbody: [], tr: [], th: ['scope'], td: [],
    h2: ['id'], h3: ['id'], h4: ['id'],
  },
  stripIgnoreTagBody: ['script', 'style'],
});

export function sanitizeArticleHtml(html: string): string {
  return sanitizer.process(html);
}

export async function getArticles(): Promise<ArticleSummary[]> {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) return [];
  try {
    const snap = await getDocs(query(collection(db(), COLLECTION), where('published', '==', true)));
    return snap.docs
      .map((d) => toSummary(d.id, d.data()))
      .filter((a) => a.title)
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  } catch (error) {
    console.error('[articles] list failed', error);
    return [];
  }
}

export async function getArticle(slug: string): Promise<Article | null> {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || !/^[a-z0-9-]{1,200}$/.test(slug)) return null;
  try {
    const snap = await getDoc(doc(db(), COLLECTION, slug));
    const d = snap.data();
    if (!d || d.published !== true) return null;
    return {
      ...toSummary(slug, d),
      contentHtml: sanitizeArticleHtml(str(d.content_html)),
      keywords: Array.isArray(d.keywords) ? d.keywords.filter((k): k is string => typeof k === 'string') : [],
      faqJsonLd: d.faqJsonLd && typeof d.faqJsonLd === 'object' ? (d.faqJsonLd as Record<string, unknown>) : null,
    };
  } catch (error) {
    console.error('[articles] get failed', slug, error);
    return null;
  }
}
