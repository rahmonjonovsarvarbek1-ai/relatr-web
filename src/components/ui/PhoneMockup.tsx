import Image from "next/image";
import { useTranslations } from "next-intl";
import { Gift, Sparkles, CalendarHeart } from "lucide-react";
import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  /** Path inside /public. When omitted a CSS-built sample screen is shown. */
  screenshot?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
}

const PEOPLE = ["a", "b", "c"] as const;
const AVATAR_BG = ["bg-primary", "bg-primary-light", "bg-deep"] as const;

/**
 * CSS-built phone. Shows your real screenshot when `screenshot` is given,
 * otherwise a decorative sample screen so the page never looks empty.
 */
export function PhoneMockup({ screenshot, alt, className, priority }: PhoneMockupProps) {
  const t = useTranslations("mockup");

  return (
    <div
      className={cn(
        "relative mx-auto aspect-[9/19] w-[250px] rounded-[2.6rem] border-[7px] border-[#1c1740] bg-[#1c1740] shadow-[0_30px_60px_-20px_rgba(59,34,184,0.55)] sm:w-[280px]",
        className,
      )}
    >
      {/* Dynamic island */}
      <div
        aria-hidden
        className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0b0820]"
      />
      <div className="relative h-full w-full overflow-hidden rounded-[2.05rem] bg-[#f5f2ff] text-[#14112b]">
        {screenshot ? (
          <Image
            src={screenshot}
            alt={alt ?? ""}
            fill
            sizes="280px"
            priority={priority}
            className="object-cover"
          />
        ) : (
          <div
            role="img"
            aria-label={t("alt")}
            className="flex h-full flex-col px-4 pt-10 pb-4"
          >
            <div aria-hidden className="flex h-full flex-col">
              <p className="text-xl font-bold">{t("heading")}</p>
              <div className="from-primary-light to-deep mt-3 rounded-2xl bg-gradient-to-br p-4 text-white">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <Gift className="size-4" /> {t("today")}
                </div>
                <p className="mt-2 text-lg font-bold">{t("todayName")}</p>
                <p className="text-xs text-white/80">{t("todayNote")}</p>
              </div>
              <p className="mt-4 mb-2 text-xs font-semibold text-[#5e5a78]">
                {t("upcoming")}
              </p>
              <ul className="space-y-2">
                {PEOPLE.map((key, i) => (
                  <li
                    key={key}
                    className="flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-sm"
                  >
                    <span
                      className={cn(
                        "flex size-9 items-center justify-center rounded-full text-sm font-bold text-white",
                        AVATAR_BG[i],
                      )}
                    >
                      {t(`people.${key}.name`).charAt(0)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {t(`people.${key}.name`)}
                      </span>
                      <span className="block truncate text-xs text-[#5e5a78]">
                        {t(`people.${key}.note`)}
                      </span>
                    </span>
                    <span className="text-xs font-semibold text-[#5b3ce8]">
                      {t(`people.${key}.when`)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-around rounded-2xl bg-white py-2.5 text-[#5b3ce8] shadow-sm">
                <CalendarHeart className="size-5" />
                <Sparkles className="size-5 opacity-40" />
                <Gift className="size-5 opacity-40" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
