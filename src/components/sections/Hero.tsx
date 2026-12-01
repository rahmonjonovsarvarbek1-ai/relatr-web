import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { AppStoreButton } from "@/components/ui/AppStoreButton";
import { PhoneMockup } from "@/components/ui/PhoneMockup";
import { hasPublicFile } from "@/lib/assets";

const shot = (n: number) => `/images/screenshots/screen-${n}.png`;
const exists = (n: number) => hasPublicFile(`images/screenshots/screen-${n}.png`);

export function Hero() {
  const t = useTranslations("hero");
  const common = useTranslations("common");

  // Real screenshots are used when present. Until then a CSS-built sample screen is shown.
  const main = exists(1) ? shot(1) : undefined;
  const side = [2, 3].filter(exists);

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Soft gradient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="blob bg-primary-light/30 absolute -start-24 -top-24 size-[28rem] rounded-full blur-3xl" />
        <div className="blob bg-primary/20 absolute -end-20 top-40 size-[24rem] rounded-full blur-3xl [animation-delay:-6s]" />
      </div>

      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div className="text-center lg:text-start">
          <h1
            id="hero-title"
            className="hero-in text-4xl font-extrabold sm:text-6xl lg:text-7xl"
          >
            {t("title")}
          </h1>
          <p className="hero-in hero-in-2 text-muted mx-auto mt-6 max-w-xl text-lg sm:text-xl lg:mx-0">
            {t("subtitle")}
          </p>
          <div className="hero-in hero-in-3 mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <AppStoreButton />
            <ButtonLink href="/#how-it-works" variant="secondary" size="lg">
              {t("secondary")}
            </ButtonLink>
          </div>
          <p className="hero-in hero-in-3 text-muted mt-4 text-sm">
            {common("platformNote")}
          </p>
        </div>

        <div className="hero-in hero-in-2 relative">
          <div className="relative mx-auto flex max-w-md items-center justify-center">
            {side[0] && (
              <PhoneMockup
                screenshot={shot(side[0])}
                alt={t("screenAlt2")}
                className="absolute -start-6 top-10 hidden w-[200px] sm:w-[200px] -rotate-6 opacity-95 sm:block"
              />
            )}
            {side[1] && (
              <PhoneMockup
                screenshot={shot(side[1])}
                alt={t("screenAlt3")}
                className="absolute -end-6 top-10 hidden w-[200px] sm:w-[200px] rotate-6 opacity-95 sm:block"
              />
            )}
            <PhoneMockup
              screenshot={main}
              alt={t("screenAlt1")}
              priority
              className="relative z-10"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
