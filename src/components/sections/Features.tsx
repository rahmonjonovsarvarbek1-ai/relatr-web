import { useTranslations } from "next-intl";
import {
  BellRing,
  CalendarSync,
  Globe2,
  Images,
  Lock,
  ShieldCheck,
  UserRoundX,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Section } from "@/components/ui/Section";

const FEATURES: { key: string; icon: LucideIcon }[] = [
  { key: "friends", icon: UsersRound },
  { key: "reminders", icon: BellRing },
  { key: "specialDays", icon: Globe2 },
  { key: "stories", icon: Images },
  { key: "sync", icon: CalendarSync },
  { key: "privateAccount", icon: Lock },
  { key: "blocking", icon: UserRoundX },
  { key: "security", icon: ShieldCheck },
];

export function Features() {
  const t = useTranslations("features");

  return (
    <Section id="features" title={t("title")} subtitle={t("subtitle")}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ key, icon: Icon }) => (
          <li
            key={key}
            className="border-line bg-surface shadow-card rounded-2xl border p-6"
          >
            <span className="bg-soft text-accent flex size-12 items-center justify-center rounded-xl">
              <Icon aria-hidden className="size-6" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{t(`items.${key}.title`)}</h3>
            <p className="text-muted mt-2">{t(`items.${key}.description`)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
