/** A block inside an article body. A discriminated union so the template can
 *  switch on `kind` without any runtime guessing. */
export type InsightBlock =
  | { readonly kind: 'paragraph'; readonly text: string }
  | { readonly kind: 'heading'; readonly text: string }
  | { readonly kind: 'quote'; readonly text: string }
  | { readonly kind: 'list'; readonly items: readonly string[] };

/** A published legal article (مقاله) written by one of the attorneys. */
export interface Insight {
  /** URL segment, e.g. `shareholder-agreement`. */
  readonly slug: string;
  /** Article headline. */
  readonly title: string;
  /** Two-line summary used on cards and in meta descriptions. */
  readonly excerpt: string;
  /** Category label, must be one of `INSIGHT_CATEGORIES`. */
  readonly category: string;
  /** Publication date as an ISO string (yyyy-mm-dd). */
  readonly publishedAt: string;
  /** Estimated reading time in minutes. */
  readonly readingMinutes: number;
  /** Slug of the authoring attorney. */
  readonly authorSlug: string;
  /** Ordered article content. */
  readonly body: readonly InsightBlock[];
}
