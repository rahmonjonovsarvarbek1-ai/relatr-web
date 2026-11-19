import { useTranslations } from "next-intl";
import { Section } from "@/components/ui/Section";
import { FOUNDER_NAME, PARTNER_NAME } from "@/lib/site";

const PEOPLE = [
  { key: "founder", name: FOUNDER_NAME },
  { key: "partner", name: PARTNER_NAME },
] as const;

export function Founders() {
  const t = useTranslations("founders");

  return (
    <Section id="founders" tone="soft" title={t("title")} subtitle={t("subtitle")}>
      <ul className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {PEOPLE.map(({ key, name }) => (
          <li
            key={key}
            className="border-line bg-surface shadow-card rounded-2xl border p-7"
          >
            <div className="flex items-center gap-4">
              {/* Initials avatar: no stock photos. Swap for real photos later if you wish. */}
              <span
                aria-hidden
                className="from-primary-light to-deep flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-lg font-bold text-white"
              >
                {name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </span>
              <div>
                <h3 className="text-xl font-semibold">{name}</h3>
                <p className="text-accent text-sm font-medium">{t(`${key}.role`)}</p>
              </div>
            </div>
            <p className="text-muted mt-4">{t(`${key}.bio`)}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
