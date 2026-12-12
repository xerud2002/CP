export type ArticleCategory = 'Colete' | 'Persoane' | 'Mutări' | 'Animale' | 'Auto' | 'Sfaturi' | 'Curieri';

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface Article {
  slug: string;
  /** Max 60 characters (the site title template appends " | Curierul Perfect"). */
  title: string;
  /** Max 155 characters. */
  description: string;
  /** 'YYYY-MM-DD', interpreted in Europe/Bucharest. */
  publishDate: string;
  updatedDate?: string;
  category: ArticleCategory;
  readingMinutes: number;
  intro: string;
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  /** Slugs under /transport/<slug>. */
  relatedRoutes: string[];
  /** Service ids under /servicii/<id>. */
  relatedServices: string[];
}
