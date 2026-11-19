"use client";

import { useId, useTransition } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Globe } from "lucide-react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { isLocale, localeConfig, locales } from "@/i18n/routing";
import { cn } from "@/lib/utils";

/**
 * Native <select>: fully accessible, works on every device and keeps the user on the
 * same page (same pathname, new locale).
 */
export function LanguageSwitcher({
  className,
  onDark,
}: {
  className?: string;
  onDark?: boolean;
}) {
  const t = useTranslations("common");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const id = useId();
  const [pending, startTransition] = useTransition();

  return (
    <div className={cn("relative inline-flex items-center", className)}>
      <label htmlFor={id} className="sr-only">
        {t("language")}
      </label>
      <Globe
        aria-hidden
        className={cn(
          "pointer-events-none absolute start-3 size-4",
          onDark ? "text-white/80" : "text-accent",
        )}
      />
      <select
        id={id}
        value={locale}
        disabled={pending}
        onChange={(e) => {
          const next = e.target.value;
          if (!isLocale(next)) return;
          const hash = typeof window !== "undefined" ? window.location.hash : "";
          startTransition(() => {
            router.replace(pathname, { locale: next });
            if (hash)
              window.history.replaceState(null, "", window.location.pathname + hash);
          });
        }}
        className={cn(
          "min-h-11 cursor-pointer appearance-none rounded-full border ps-9 pe-4 text-sm font-medium",
          onDark
            ? "border-white/30 bg-white/10 text-white [&>option]:text-[#14112b]"
            : "border-line bg-surface text-ink hover:bg-soft",
        )}
      >
        {locales.map((l) => (
          <option key={l} value={l} lang={localeConfig[l].hreflang}>
            {localeConfig[l].label}
          </option>
        ))}
      </select>
    </div>
  );
}
