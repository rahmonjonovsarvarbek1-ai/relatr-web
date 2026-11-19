import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { TriangleAlert } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ButtonAnchor } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { isLocale } from "@/i18n/routing";
import { buildMetadata } from "@/lib/metadata";
import { PRIVACY_EMAIL, SUPPORT_EMAIL } from "@/lib/site";
import { mailtoHref } from "@/lib/utils";

type Props = { params: Promise<{ locale: string }> };

const STEPS = ["s1", "s2", "s3", "s4"] as const;
const DELETED = ["d1", "d2", "d3", "d4", "d5", "d6"] as const;
const RETAINED = ["r1", "r2", "r3"] as const;
const EMAIL_STEPS = ["e1", "e2"] as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: "deleteAccount" });
  return buildMetadata({
    locale,
    path: "/delete-account",
    title: t("metaTitle"),
    description: t("metaDescription"),
  });
}

/**
 * Public page. Use this URL in App Store Connect as the account deletion / support link.
 *
 * TODO (confirm with the app's real behaviour before launch):
 *  - The in-app path "Settings → Delete account" and the exact step wording (messages: deleteAccount.steps).
 *  - Removal from active systems "within 30 days" and backup retention "up to 90 days"
 *    (messages: deleteAccount.timing / retained). These numbers are proposals, not facts.
 *  - Whether any security or abuse-prevention logs are retained, and for how long.
 */
export default async function DeleteAccountPage({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "deleteAccount" });

  return (
    <Container narrow className="py-14 sm:py-20">
      <h1 className="text-4xl font-bold sm:text-6xl">{t("title")}</h1>
      <p className="text-muted mt-5 text-xl">{t("intro")}</p>

      <p
        role="note"
        className="border-line bg-soft mt-8 flex items-start gap-3 rounded-2xl border p-4 text-sm"
      >
        <TriangleAlert aria-hidden className="text-accent mt-0.5 size-5 shrink-0" />
        <span>{t("warning")}</span>
      </p>

      <div className="legal-prose mt-10">
        <h2>{t("stepsTitle")}</h2>
        <ol>
          {STEPS.map((key) => (
            <li key={key}>{t(`steps.${key}`)}</li>
          ))}
        </ol>

        <h2>{t("deletedTitle")}</h2>
        <p>{t("deletedIntro")}</p>
        <ul>
          {DELETED.map((key) => (
            <li key={key}>{t(`deleted.${key}`)}</li>
          ))}
        </ul>
        <p>{t("timing")}</p>

        <h2>{t("retainedTitle")}</h2>
        <p>{t("retainedIntro")}</p>
        <ul>
          {RETAINED.map((key) => (
            <li key={key}>{t(`retained.${key}`)}</li>
          ))}
        </ul>

        <h2>{t("emailTitle")}</h2>
        <p>{t("emailIntro")}</p>
        <ol>
          {EMAIL_STEPS.map((key) => (
            <li key={key}>{t(`emailSteps.${key}`)}</li>
          ))}
        </ol>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonAnchor href={mailtoHref(SUPPORT_EMAIL, t("emailSubject"))}>
          {SUPPORT_EMAIL}
        </ButtonAnchor>
        <ButtonAnchor
          href={mailtoHref(PRIVACY_EMAIL, t("emailSubject"))}
          variant="secondary"
        >
          {PRIVACY_EMAIL}
        </ButtonAnchor>
      </div>

      <p className="text-muted mt-8">
        {t("moreInfo")}{" "}
        <Link href="/privacy" className="text-accent underline underline-offset-4">
          {t("privacyLink")}
        </Link>
      </p>
    </Container>
  );
}
