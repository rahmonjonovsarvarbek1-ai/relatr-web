import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Mail } from "lucide-react";
import { Accordion } from "@/components/ui/Accordion";
import { Container } from "@/components/ui/Container";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { isLocale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/metadata";
import { PRIVACY_EMAIL, SUPPORT_EMAIL } from "@/lib/site";
import { mailtoHref } from "@/lib/utils";

type Props = { params: Promise<{ locale: string }> };

const TROUBLESHOOTING = ["t1", "t2", "t3", "t4", "t5"] as const;
const REPORT_STEPS = ["i1", "i2", "i3"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "support" });
  return buildMetadata({
    locale,
    path: "/support",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

export default async function SupportPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "support" });

  // TODO: confirm the response-time promise in messages/*.json (support.responseText)
  // matches what you can really deliver. It currently says "within 2 business days".

  const items = TROUBLESHOOTING.map((key) => ({
    id: key,
    question: t(`items.${key}.q`),
    answer: <p>{t(`items.${key}.a`)}</p>,
  }));

  return (
    <Container narrow className="py-14 sm:py-20">
      <h1 className="text-4xl font-bold sm:text-6xl">{t("title")}</h1>
      <p className="text-muted mt-5 text-xl">{t("intro")}</p>

      <section
        aria-labelledby="contact"
        className="border-line bg-soft mt-12 rounded-2xl border p-6 sm:p-8"
      >
        <h2 id="contact" className="text-2xl font-bold">
          {t("contactTitle")}
        </h2>
        <p className="text-muted mt-3">{t("contactText")}</p>
        <div className="mt-5">
          <ButtonAnchor href={mailtoHref(SUPPORT_EMAIL)}>
            <Mail aria-hidden className="size-4" />
            {SUPPORT_EMAIL}
          </ButtonAnchor>
        </div>
        <h3 className="mt-8 text-lg font-semibold">{t("responseTitle")}</h3>
        <p className="text-muted mt-1">{t("responseText")}</p>
      </section>

      <section aria-labelledby="troubleshooting" className="mt-14">
        <h2 id="troubleshooting" className="mb-5 text-2xl font-bold">
          {t("troubleshootTitle")}
        </h2>
        <Accordion items={items} />
      </section>

      <section aria-labelledby="report" className="legal-prose mt-14">
        <h2 id="report">{t("reportTitle")}</h2>
        <p>{t("reportIntro")}</p>
        <ol>
          {REPORT_STEPS.map((key) => (
            <li key={key}>{t(`report.${key}`)}</li>
          ))}
        </ol>
        <p>
          <a href={mailtoHref(SUPPORT_EMAIL, t("reportSubject"))}>{SUPPORT_EMAIL}</a>
        </p>
      </section>

      <section aria-labelledby="privacy-contact" className="legal-prose mt-10">
        <h2 id="privacy-contact">{t("privacyTitle")}</h2>
        <p>{t("privacyText")}</p>
        <p>
          <a href={mailtoHref(PRIVACY_EMAIL)}>{PRIVACY_EMAIL}</a>
        </p>
      </section>

      <section aria-labelledby="delete" className="legal-prose mt-10">
        <h2 id="delete">{t("deleteTitle")}</h2>
        <p>{t("deleteText")}</p>
        <p>
          <ButtonLink href="/delete-account" variant="secondary">
            {t("deleteLink")}
          </ButtonLink>
        </p>
        <p>
          <Link href="/privacy">{t("privacyPolicyLink")}</Link>
        </p>
      </section>
    </Container>
  );
}
