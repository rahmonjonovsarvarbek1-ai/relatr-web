import { useTranslations } from "next-intl";
import { BellRing, BookHeart, UserPlus, type LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";

const STEPS: { key: string; icon: LucideIcon }[] = [
  { key: "add", icon: UserPlus },
  { key: "save", icon: BookHeart },
  { key: "remind", icon: BellRing },
];

export function HowItWorks() {
  const t = useTranslations("howItWorks");

  return (
    <Section id="how-it-works" tone="soft" title={t("title")} subtitle={t("subtitle")}>
      {/* These really are a sequence, so numbered steps are meaningful here. */}
      <ol className="grid gap-6 md:grid-cols-3">
        {STEPS.map(({ key, icon: Icon }, i) => (
          <li
            key={key}
            className="border-line bg-surface shadow-card relative rounded-2xl border p-7"
          >
            <div className="flex items-center gap-4">
              <span
                aria-hidden
                className="bg-primary flex size-10 items-center justify-center rounded-full text-lg font-bold text-white"
              >
                {i + 1}
              </span>
              <Icon aria-hidden className="text-accent size-6" />
            </div>
            <h3 className="mt-5 text-xl font-semibold">{t(`steps.${key}.title`)}</h3>
            <p className="text-muted mt-2">{t(`steps.${key}.description`)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
