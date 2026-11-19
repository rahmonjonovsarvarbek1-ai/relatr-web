"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { NAV_LINKS } from "@/lib/site";
import { LanguageSwitcher } from "./LanguageSwitcher";

/** Disclosure-style mobile navigation. Closes on route change, Escape and link click. */
export function MobileMenu() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="border-line bg-surface inline-flex size-11 items-center justify-center rounded-full border"
      >
        {open ? (
          <X aria-hidden className="size-5" />
        ) : (
          <Menu aria-hidden className="size-5" />
        )}
        <span className="sr-only">{open ? t("closeMenu") : t("openMenu")}</span>
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="border-line bg-canvas shadow-card absolute inset-x-0 top-full border-b px-5 pt-2 pb-6"
      >
        <nav aria-label={t("mobile")}>
          <ul className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="hover:bg-soft block rounded-xl px-3 py-3 text-lg font-medium"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitcher className="mt-4" />
      </div>
    </div>
  );
}
