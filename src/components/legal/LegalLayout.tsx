import { useLocale, useTranslations } from "next-intl";
import { Info, Printer } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { LEGAL_EFFECTIVE_DATE } from "@/lib/site";
import type { LegalDocument } from "@/types";
import { LegalMarkdown } from "./LegalMarkdown";
import { TableOfContents } from "./TableOfContents";

interface LegalLayoutProps {
  doc: LegalDocument;
  /** Show the "English version prevails" notice (all non-English locales). */
  showTranslationNotice: boolean;
}

/** Shared shell for Privacy Policy and Terms: title, date, notice, sticky TOC, prose. */
export function LegalLayout({ doc, showTranslationNotice }: LegalLayoutProps) {
  const t = useTranslations("common");
  const locale = useLocale();

  // Prefer the exact date from the Markdown frontmatter; fall back to the site.ts text.
  let updated = LEGAL_EFFECTIVE_DATE;
  if (doc.lastUpdated) {
    try {
      updated = new Date(`${doc.lastUpdated}T00:00:00Z`).toLocaleDateString(locale, {
        dateStyle: "long",
        timeZone: "UTC",
      });
    } catch {
      updated = doc.lastUpdated;
    }
  }

  return (
    <Container className="py-12 sm:py-16">
      <header className="mb-10 max-w-3xl">
        <h1 className="text-4xl font-bold sm:text-5xl">{doc.title}</h1>
        <p className="text-muted mt-4">
          {t("lastUpdated")}: <time dateTime={doc.lastUpdated}>{updated}</time>
        </p>
        {showTranslationNotice && (
          <p
            role="note"
            className="border-line bg-soft mt-5 flex items-start gap-3 rounded-2xl border p-4 text-sm"
          >
            <Info aria-hidden className="text-accent mt-0.5 size-5 shrink-0" />
            <span>{t("translationNotice")}</span>
          </p>
        )}
      </header>

      <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
        {/* Mobile: collapsible TOC */}
        <details className="border-line bg-surface rounded-2xl border p-4 lg:hidden print:hidden">
          <summary className="cursor-pointer font-semibold">
            {t("tableOfContents")}
          </summary>
          <div className="mt-3">
            <TableOfContents items={doc.toc} label={t("tableOfContents")} />
          </div>
        </details>

        {/* Desktop: sticky TOC */}
        <aside className="hidden lg:block print:hidden">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pe-2">
            <p className="mb-3 px-2.5 text-sm font-semibold">{t("tableOfContents")}</p>
            <TableOfContents items={doc.toc} label={t("tableOfContents")} />
          </div>
        </aside>

        <article>
          <LegalMarkdown content={doc.content} />
          <p className="mt-12 print:hidden">
            <span className="text-muted inline-flex items-center gap-2 text-sm">
              <Printer aria-hidden className="size-4" />
              {t("printHint")}
            </span>
          </p>
        </article>
      </div>
    </Container>
  );
}
