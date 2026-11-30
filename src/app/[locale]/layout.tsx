import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_SC } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { isLocale, localeConfig, routing } from "@/i18n/routing";
import { APP_NAME, BRAND_COLOR, PLAUSIBLE_DOMAIN, SITE_URL } from "@/lib/site";
// @ts-expect-error Next.js handles global CSS side-effect imports.
import "../globals.css";

// Inter covers Latin and Cyrillic. Noto Sans SC is used by the browser for Chinese glyphs.
const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

const notoSc = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-noto-sc",
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: BRAND_COLOR },
    { media: "(prefers-color-scheme: dark)", color: "#0e0b1f" },
  ],
  colorScheme: "light dark",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(SITE_URL),
    applicationName: APP_NAME,
    title: { default: t("title"), template: `%s | ${APP_NAME}` },
    description: t("description"),
    formatDetection: { telephone: false },
  };
}

// Only the namespaces used by client components are sent to the browser.
const CLIENT_NAMESPACES = ["nav", "common"] as const;

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const messages = (await getMessages()) as Record<string, unknown>;
  const clientMessages = Object.fromEntries(
    CLIENT_NAMESPACES.map((ns) => [ns, messages[ns]]),
  );
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <html
      lang={localeConfig[locale].hreflang}
      dir={localeConfig[locale].dir}
      className={`${inter.variable} ${notoSc.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="bg-primary sr-only z-50 rounded-full px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:start-4 focus:top-4"
        >
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider locale={locale} messages={clientMessages}>
          <Header />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </NextIntlClientProvider>
        {/* Cookieless analytics, only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set. */}
        {PLAUSIBLE_DOMAIN ? (
          <script
            defer
            data-domain={PLAUSIBLE_DOMAIN}
            src="https://plausible.io/js/script.js"
          />
        ) : null}
      </body>
    </html>
  );
}
