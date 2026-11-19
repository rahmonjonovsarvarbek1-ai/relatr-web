import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function LocaleNotFound() {
  const t = useTranslations("notFound");

  return (
    <Container narrow className="py-24 text-center">
      <h1 className="text-4xl font-bold sm:text-5xl">{t("title")}</h1>
      <p className="text-muted mt-4 text-lg">{t("text")}</p>
      <div className="mt-8 flex justify-center">
        <ButtonLink href="/">{t("home")}</ButtonLink>
      </div>
    </Container>
  );
}
