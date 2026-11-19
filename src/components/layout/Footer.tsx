import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { APP_NAME, FOOTER_LEGAL_LINKS, LEGAL_ENTITY, isPlaceholder } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const year = new Date().getFullYear();
  const owner = isPlaceholder(LEGAL_ENTITY) ? APP_NAME : LEGAL_ENTITY;

  return (
    <footer className="border-line bg-soft border-t print:hidden">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/images/logo.png"
                alt=""
                width={32}
                height={32}
                className="rounded-lg"
              />
              <span className="text-lg font-bold">{APP_NAME}</span>
            </Link>
            <p className="text-muted mt-3 max-w-xs">{t("tagline")}</p>
            <LanguageSwitcher className="mt-5" />
          </div>

          <nav aria-label={t("legalNav")}>
            <h2 className="text-base font-semibold">{t("legal")}</h2>
            <ul className="mt-3 space-y-1">
              {FOOTER_LEGAL_LINKS.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="text-muted hover:text-ink inline-block py-1.5 hover:underline"
                  >
                    {t(item.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t("companyNav")}>
            <h2 className="text-base font-semibold">{t("company")}</h2>
            <ul className="mt-3 space-y-1">
              <li>
                <Link
                  href="/about"
                  className="text-muted hover:text-ink inline-block py-1.5 hover:underline"
                >
                  {nav("about")}
                </Link>
              </li>
              <li>
                <Link
                  href="/#features"
                  className="text-muted hover:text-ink inline-block py-1.5 hover:underline"
                >
                  {nav("features")}
                </Link>
              </li>
              <li>
                <Link
                  href="/#faq"
                  className="text-muted hover:text-ink inline-block py-1.5 hover:underline"
                >
                  {nav("faq")}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <p className="border-line text-muted mt-10 border-t pt-6 text-sm">
          {t("copyright", { year, owner })}
        </p>
      </Container>
    </footer>
  );
}
