import { getTranslations } from "next-intl/server";
import { GrowBackLink } from "@/components/app/section-navs";

export default async function GrowLayout({ children }: { children: React.ReactNode }) {
  const t = await getTranslations("shell");
  return (
    <>
      <GrowBackLink label={t("nav.grow")} />
      {children}
    </>
  );
}
