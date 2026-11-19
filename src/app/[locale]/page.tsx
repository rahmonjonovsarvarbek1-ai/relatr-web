import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PrivacyPromise } from "@/components/sections/PrivacyPromise";
import { Story } from "@/components/sections/Story";
import { Founders } from "@/components/sections/Founders";
import { Faq, FAQ_KEYS } from "@/components/sections/Faq";
import { DownloadCta } from "@/components/sections/DownloadCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { isLocale } from "@/i18n/routing";
import { buildMetadata, pageUrl } from "@/lib/metadata";
import {
  APP_NAME,
  APP_STORE_READY,
  APP_STORE_URL,
  FOUNDER_NAME,
  LEGAL_ENTITY,
  PARTNER_NAME,
  SITE_URL,
  SUPPORT_EMAIL,
  isPlaceholder,
} from "@/lib/site";
import { hasPublicFile } from "@/lib/assets";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "meta" });
  return buildMetadata({
    locale,
    path: "",
    title: t("title"),
    description: t("description"),
  });
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  const meta = await getTranslations({ locale, namespace: "meta" });
  const faq = await getTranslations({ locale, namespace: "faq" });

  const logo = hasPublicFile("images/logo.png")
    ? `${SITE_URL}/images/logo.png`
    : `${SITE_URL}/images/logo-mark.svg`;

  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: APP_NAME,
    url: SITE_URL,
    logo,
    description: meta("description"),
    founder: [
      { "@type": "Person", name: FOUNDER_NAME },
      { "@type": "Person", name: PARTNER_NAME },
    ],
    ...(isPlaceholder(LEGAL_ENTITY) ? {} : { legalName: LEGAL_ENTITY }),
    ...(isPlaceholder(SUPPORT_EMAIL)
      ? {}
      : {
          contactPoint: {
            "@type": "ContactPoint",
            contactType: "customer support",
            email: SUPPORT_EMAIL,
          },
        }),
  };

  const app = {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: APP_NAME,
    description: meta("description"),
    operatingSystem: "iOS",
    applicationCategory: "LifestyleApplication",
    url: pageUrl(locale, ""),
    inLanguage: locale,
    ...(APP_STORE_READY ? { downloadUrl: APP_STORE_URL } : {}),
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: FAQ_KEYS.map((key) => ({
      "@type": "Question",
      name: faq(`items.${key}.q`),
      acceptedAnswer: { "@type": "Answer", text: faq(`items.${key}.a`) },
    })),
  };

  return (
    <>
      <JsonLd data={[organization, app, faqPage]} />
      <Hero />
      <Features />
      <HowItWorks />
      <PrivacyPromise />
      <Story />
      <Founders />
      <Faq />
      <DownloadCta />
    </>
  );
}
