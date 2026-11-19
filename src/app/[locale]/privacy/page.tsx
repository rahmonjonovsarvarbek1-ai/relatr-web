import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { defaultLocale, isLocale } from "@/i18n/routing";
import { getLegalDocument } from "@/lib/legal";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const doc = getLegalDocument(locale, "privacy");
  return buildMetadata({
    locale,
    path: "/privacy",
    title: doc.title,
    description: doc.description,
  });
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const doc = getLegalDocument(locale, "privacy");

  return <LegalLayout doc={doc} showTranslationNotice={locale !== defaultLocale} />;
}
