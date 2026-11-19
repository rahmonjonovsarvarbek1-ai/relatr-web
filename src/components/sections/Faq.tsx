import { useTranslations } from "next-intl";
import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Section";

export const FAQ_KEYS = ["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8"] as const;

export function Faq() {
  const t = useTranslations("faq");

  const items = FAQ_KEYS.map((key) => ({
    id: key,
    question: t(`items.${key}.q`),
    answer: <p>{t(`items.${key}.a`)}</p>,
  }));

  return (
    <Section id="faq" title={t("title")}>
      <div className="mx-auto max-w-3xl">
        <Accordion items={items} />
      </div>
    </Section>
  );
}
