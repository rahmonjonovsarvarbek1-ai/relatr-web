import { useTranslations } from "next-intl";
import {
  BadgeCheck,
  EyeOff,
  HeartHandshake,
  KeyRound,
  ShieldOff,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

const ITEMS: { key: string; icon: LucideIcon }[] = [
  { key: "close", icon: HeartHandshake },
  { key: "accepted", icon: UserRoundCheck },
  { key: "strangers", icon: EyeOff },
  { key: "yours", icon: BadgeCheck },
  { key: "noAds", icon: ShieldOff },
  { key: "control", icon: KeyRound },
];

export function PrivacyPromise() {
  const t = useTranslations("privacyPromise");

  return (
    <Section id="privacy-promise" tone="deep" title={t("title")} subtitle={t("subtitle")}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ITEMS.map(({ key, icon: Icon }) => (
          <li key={key} className="rounded-2xl border border-white/15 bg-white/10 p-6">
            <Icon aria-hidden className="size-7 text-[#c9bcff]" />
            <h3 className="mt-4 text-lg font-semibold">{t(`items.${key}.title`)}</h3>
            <p className="mt-2 text-white/80">{t(`items.${key}.description`)}</p>
          </li>
        ))}
      </ul>
      <div className="mt-10 text-center">
        <ButtonLink href="/privacy" variant="light">
          {t("link")}
        </ButtonLink>
      </div>
    </Section>
  );
}
