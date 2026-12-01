import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { defaultLocale, type Locale } from "@/i18n/routing";
import type { LegalDocument, LegalSlug, TocItem } from "@/types";
import { LEGAL_TOKENS } from "./site";
import { slugify } from "./utils";

const LEGAL_DIR = path.join(process.cwd(), "content", "legal");

/** Replace {{TOKENS}} with values from src/lib/site.ts. Unknown tokens are left visible. */
function applyTokens(source: string): string {
  return source.replace(
    /\{\{\s*([A-Z_]+)\s*\}\}/g,
    (match, key: string) => LEGAL_TOKENS[key] ?? match,
  );
}

/** Collect h2/h3 headings for the table of contents. */
function extractToc(markdown: string): TocItem[] {
  const toc: TocItem[] = [];
  for (const line of markdown.split("\n")) {
    const m = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!m) continue;
    const text = m[2].replace(/[*_`]/g, "");
    toc.push({ id: slugify(text), text, level: m[1].length === 2 ? 2 : 3 });
  }
  return toc;
}

/**
 * Load and parse a legal Markdown file for a locale.
 * Falls back to the English (authoritative) file if a translation is missing.
 */
export function getLegalDocument(locale: Locale, slug: LegalSlug): LegalDocument {
  const localized = path.join(LEGAL_DIR, locale, `${slug}.md`);
  const useLocale = fs.existsSync(localized);
  const file = useLocale ? localized : path.join(LEGAL_DIR, defaultLocale, `${slug}.md`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const body = applyTokens(content).trim();

  return {
    slug,
    locale,
    sourceLocale: useLocale ? locale : defaultLocale,
    title: String(data.title ?? slug),
    description: String(data.description ?? ""),
    lastUpdated:
      typeof data.lastUpdated === "string" && /^\d{4}-\d{2}-\d{2}$/.test(data.lastUpdated)
        ? data.lastUpdated
        : undefined,
    content: body,
    toc: extractToc(body),
  };
}
