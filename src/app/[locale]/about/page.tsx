import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Founders } from "@/components/sections/Founders";
import { DownloadCta } from "@/components/sections/DownloadCta";
import { isLocale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "about" });
  return buildMetadata({
    locale,
    path: "/about",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <>
      <Container narrow className="py-14 sm:py-20">
        <h1 className="text-4xl font-bold sm:text-6xl">{t("title")}</h1>
        <p className="text-muted mt-5 text-xl">{t("intro")}</p>

        <div className="legal-prose mt-10">
          <h2>{t("storyTitle")}</h2>
          <p>{t("story.p1")}</p>
          <p>{t("story.p2")}</p>
          <p>{t("story.p3")}</p>
          <p>{t("story.p4")}</p>

          <h2>{t("purposeTitle")}</h2>
          <p>{t("purpose.p1")}</p>
          <p>{t("purpose.p2")}</p>

          <h2>{t("privacyTitle")}</h2>
          <p>{t("privacy.p1")}</p>
          <p>{t("privacy.p2")}</p>
        </div>

        <div className="mt-8">
          <ButtonLink href="/privacy" variant="secondary">
            {t("privacyLink")}
          </ButtonLink>
        </div>
      </Container>
      <Founders />
      <DownloadCta />
    </>
  );
}
