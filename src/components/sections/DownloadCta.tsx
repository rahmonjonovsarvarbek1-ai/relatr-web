import { useTranslations } from "next-intl";
import { AppStoreButton } from "@/components/ui/AppStoreButton";
import { Container } from "@/components/ui/Container";

export function DownloadCta() {
  const t = useTranslations("cta");

  return (
    <section id="download" aria-labelledby="download-title" className="py-16 sm:py-24">
      <Container>
        <div className="from-primary-light via-primary to-deep relative overflow-hidden rounded-[2rem] bg-gradient-to-br px-6 py-14 text-center text-white sm:px-12 sm:py-20">
          <h2
            id="download-title"
            className="mx-auto max-w-2xl text-3xl font-bold sm:text-5xl"
          >
            {t("title")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/85">{t("subtitle")}</p>
          <div className="mt-8 flex justify-center">
            <AppStoreButton tone="onDark" />
          </div>
        </div>
      </Container>
    </section>
  );
}
