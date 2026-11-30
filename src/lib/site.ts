/**
 * Single source of truth for placeholders and site configuration.
 * Replace every bracketed value below before launch. Nothing else in the codebase
 * hardcodes these values: legal Markdown uses {{TOKENS}} that are filled from here.
 */

// ---------------------------------------------------------------------------
// PLACEHOLDERS (fill these in)
// ---------------------------------------------------------------------------
export const DOMAIN = "relatr.site"; // haqiqiy domeningizni yozing, https:// siz
export const SUPPORT_EMAIL = "support.relatr@gmail.com";
export const PRIVACY_EMAIL = "privacy.relatr@gmail.com";
export const APP_STORE_URL = "[APP_STORE_URL]"; // hozircha shunday qolsin
export const LEGAL_ENTITY = "Sarvarbek Rakhmonjonov";
export const COMPANY_ADDRESS = "Xiamen University Malaysia, Selangor, Malaysia";
export const LEGAL_EFFECTIVE_DATE = "December 2026";

// ---------------------------------------------------------------------------
// SITE CONFIG
// ---------------------------------------------------------------------------
export const APP_NAME = "Relatr";

/** True when the value is still an unfilled [BRACKETED] placeholder. */
export const isPlaceholder = (value: string): boolean =>
  value.trim().startsWith("[") && value.trim().endsWith("]");

/**
 * Switch the site from "Coming December 2026" to "Download now".
 * Set NEXT_PUBLIC_APP_LIVE=true and make sure APP_STORE_URL is filled in.
 */
export const APP_LIVE = process.env.NEXT_PUBLIC_APP_LIVE === "true";

/** True only when the app is live AND a real App Store URL exists. */
export const APP_STORE_READY = APP_LIVE && !isPlaceholder(APP_STORE_URL);

const domainLooksValid = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(DOMAIN);

/** Absolute site origin without a trailing slash. */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (domainLooksValid ? `https://${DOMAIN}` : "http://localhost:3000")
).replace(/\/$/, "");

/** Optional cookieless analytics. Disabled when empty. */
export const PLAUSIBLE_DOMAIN = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN || "";

export const BRAND_COLOR = "#5B3CE8";

/** Names are facts, not translatable copy. Roles and bios live in messages/*.json. */
export const FOUNDER_NAME = "Sarvarbek Rakhmonjonov";
export const PARTNER_NAME = "Sardorbek Turdimurodov";

/** Every indexable page path (without locale prefix). Used by sitemap and metadata. */
export const PAGE_PATHS = [
  "",
  "/about",
  "/privacy",
  "/terms",
  "/support",
  "/delete-account",
] as const;
export type PagePath = (typeof PAGE_PATHS)[number];

/** Navigation shared by Header, MobileMenu and Footer. Labels live in messages (nav.*). */
export const NAV_LINKS = [
  { key: "features", href: "/#features" },
  { key: "howItWorks", href: "/#how-it-works" },
  { key: "privacy", href: "/#privacy-promise" },
  { key: "about", href: "/about" },
  { key: "support", href: "/support" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { key: "privacyPolicy", href: "/privacy" },
  { key: "terms", href: "/terms" },
  { key: "support", href: "/support" },
  { key: "deleteAccount", href: "/delete-account" },
] as const;

/** Values substituted into legal Markdown. Use as {{TOKEN}} inside content/legal files. */
export const LEGAL_TOKENS: Record<string, string> = {
  DOMAIN,
  SITE_URL,
  SUPPORT_EMAIL,
  PRIVACY_EMAIL,
  LEGAL_ENTITY,
  COMPANY_ADDRESS,
  LEGAL_EFFECTIVE_DATE,
  APP_NAME,
};
