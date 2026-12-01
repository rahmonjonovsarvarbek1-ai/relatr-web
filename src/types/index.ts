import type { Locale } from "@/i18n/routing";

export type { Locale };

/** A heading discovered in a legal Markdown file. */
export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export type LegalSlug = "privacy" | "terms";

export interface LegalDocument {
  slug: LegalSlug;
  locale: Locale;
  /** The locale the content was really loaded from (falls back to "en"). */
  sourceLocale: Locale;
  title: string;
  description: string;
  /** ISO date (YYYY-MM-DD) from the Markdown frontmatter, if present. */
  lastUpdated?: string;
  content: string;
  toc: TocItem[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}
