import Image from "next/image";
import { useTranslations } from "next-intl";
import { Smartphone } from "lucide-react";
import { APP_STORE_READY, APP_STORE_URL } from "@/lib/site";
import { buttonStyles } from "./Button";
import { cn } from "@/lib/utils";

interface AppStoreButtonProps {
  /** "badge" is the large hero/CTA version, "compact" fits the header. */
  variant?: "badge" | "compact";
  tone?: "default" | "onDark";
  className?: string;
}

/**
 * Switches automatically:
 * - Live (NEXT_PUBLIC_APP_LIVE=true and a real APP_STORE_URL): real link with the badge.
 * - Otherwise: a non-interactive "Coming December 2026" pill.
 */
export function AppStoreButton({
  variant = "badge",
  tone = "default",
  className,
}: AppStoreButtonProps) {
  const t = useTranslations("common");

  if (APP_STORE_READY) {
    if (variant === "compact") {
      return (
        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles("primary", "sm", className)}
        >
          {t("downloadShort")}
        </a>
      );
    }
    return (
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("inline-block rounded-xl", className)}
      >
        {/* Replace public/images/app-store-badge.svg with Apple's official badge before launch. */}
        <Image
          src="/images/app-store-badge.svg"
          alt={t("appStoreAlt")}
          width={180}
          height={60}
          unoptimized
        />
      </a>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold",
        variant === "badge" && "min-h-14 px-6 text-base",
        tone === "onDark"
          ? "border-white/30 bg-white/10 text-white"
          : "border-line bg-soft text-ink",
        className,
      )}
    >
      <Smartphone aria-hidden className="text-accent size-4" />
      {t("comingSoon")}
    </span>
  );
}
