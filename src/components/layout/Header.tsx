import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { APP_NAME, NAV_LINKS } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { AppStoreButton } from "@/components/ui/AppStoreButton";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const t = useTranslations("nav");

  return (
    <header className="border-line bg-canvas/85 sticky top-0 z-40 border-b backdrop-blur print:hidden">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={t("homeLabel")}
          className="flex items-center gap-2.5 rounded-lg"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={36}
            height={36}
            className="rounded-lg"
            priority
          />
          <span className="text-xl font-bold tracking-tight">{APP_NAME}</span>
        </Link>

        <nav aria-label={t("main")} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="text-muted hover:bg-soft hover:text-ink rounded-full px-3.5 py-2 text-sm font-medium"
                >
                  {t(item.key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden md:inline-flex" />
          <AppStoreButton variant="compact" className="hidden sm:inline-flex" />
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
