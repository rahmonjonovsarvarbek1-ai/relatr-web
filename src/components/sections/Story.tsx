import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function Story() {
  const t = useTranslations("story");

  return (
    <Section id="story" title={t("title")}>
      <div className="text-muted mx-auto max-w-2xl space-y-5 text-lg">
        <p>{t("p1")}</p>
        <p>{t("p2")}</p>
        <p>{t("p3")}</p>
        <div className="pt-3">
          <ButtonLink href="/about" variant="secondary">
            {t("link")}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
