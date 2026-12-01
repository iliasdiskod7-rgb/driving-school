// Home closing CTA (thin wrapper over the shared luxe CtaBand).
import { useTranslations } from "next-intl";
import { CtaBand } from "@/components/layout/CtaBand";
import { site } from "@/lib/content/site";

export function CtaSection() {
  const t = useTranslations("Home.cta");
  return <CtaBand title={t("title")} text={t("text")} button={t("button")} callLabel={t("call", { phone: site.phone })} />;
}
