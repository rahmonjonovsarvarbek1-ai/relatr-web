import type { Metadata } from "next";
import { localeConfig, locales, defaultLocale, type Locale } from "@/i18n/routing";
import { APP_NAME, SITE_URL, type PagePath } from "./site";
import { hasPublicFile } from "./assets";

interface BuildMetadataInput {
  locale: Locale;
  path: PagePath;
  title: string;
  description: string;
  /** Set true for a page that should not be indexed. */
  noindex?: boolean;
}

/** Absolute URL of a page in a given locale. */
export function pageUrl(locale: Locale, path: PagePath): string {
  return `${SITE_URL}/${locale}${path}`;
}

/** hreflang alternates for every locale plus x-default. */
export function languageAlternates(path: PagePath): Record<string, string> {
  const entries = locales.map(
    (l) => [localeConfig[l].hreflang, pageUrl(l, path)] as const,
  );
  return {
    ...Object.fromEntries(entries),
    "x-default": pageUrl(defaultLocale, path),
  };
}

/** Per-page, per-locale SEO metadata: title, description, canonical, hreflang, OG, Twitter. */
export function buildMetadata({
  locale,
  path,
  title,
  description,
  noindex,
}: BuildMetadataInput): Metadata {
  const url = pageUrl(locale, path);
  // Page titles get the " | Relatr" suffix from the layout template; mirror it for social cards.
  const socialTitle = title.includes(APP_NAME) ? title : `${title} | ${APP_NAME}`;
  // The OG image is optional until you add public/images/og-image.png (1200x630).
  const images = hasPublicFile("images/og-image.png")
    ? [{ url: "/images/og-image.png", width: 1200, height: 630, alt: APP_NAME }]
    : undefined;

  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: APP_NAME,
      title: socialTitle,
      description,
      url,
      locale: localeConfig[locale].ogLocale,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => localeConfig[l].ogLocale),
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: socialTitle,
      description,
      images: images?.map((i) => i.url),
    },
    robots: noindex ? { index: false, follow: false } : undefined,
  };
}
