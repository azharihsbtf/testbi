import { useTranslations } from "next-intl";

export default function HomePage() {
  const t = useTranslations("Landing");

  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">{t("title")}</h1>
      <p className="text-lg text-muted-foreground">{t("tagline")}</p>
      <p className="text-sm font-medium">{t("status")}</p>
      <p className="text-xs text-muted-foreground">{t("disclaimer")}</p>
    </main>
  );
}
