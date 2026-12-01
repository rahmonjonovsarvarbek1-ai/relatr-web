import { defineRouting } from "next-intl/routing";

/**
 * ADD A NEW LANGUAGE:
 * 1. Add its code to `locales` below.
 * 2. Add an entry to `localeConfig` (TypeScript will remind you).
 * 3. Create messages/<code>.json and content/legal/<code>/{privacy,terms}.md
 * Nothing else needs to change. For right-to-left languages set dir: "rtl".
 */
export const locales = ["en", "uz", "ru", "ms", "zh"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeConfig: Record<
  Locale,
  { label: string; hreflang: string; ogLocale: string; dir: "ltr" | "rtl" }
> = {
  en: { label: "English", hreflang: "en", ogLocale: "en_US", dir: "ltr" },
  uz: { label: "O‘zbekcha", hreflang: "uz", ogLocale: "uz_UZ", dir: "ltr" },
  ru: { label: "Русский", hreflang: "ru", ogLocale: "ru_RU", dir: "ltr" },
  ms: { label: "Bahasa Melayu", hreflang: "ms", ogLocale: "ms_MY", dir: "ltr" },
  zh: { label: "简体中文", hreflang: "zh-Hans", ogLocale: "zh_CN", dir: "ltr" },
};

export const routing = defineRouting({
  locales,
  defaultLocale,
  // Always prefix: /en, /uz, /ru, /ms, /zh. "/" redirects via Accept-Language.
  localePrefix: "always",
  // No cookies at all (the privacy policy promises this), and no HTTP Link hreflang header
  // (it conflicted with the <link rel="alternate"> tags rendered in <head>).
  localeCookie: false,
  alternateLinks: false,
});

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}
