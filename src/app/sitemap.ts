import type { MetadataRoute } from "next";
import { locales } from "@/i18n/routing";
import { languageAlternates, pageUrl } from "@/lib/metadata";
import { PAGE_PATHS } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return PAGE_PATHS.flatMap((path) =>
    locales.map((locale) => ({
      url: pageUrl(locale, path),
      lastModified,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.7,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
