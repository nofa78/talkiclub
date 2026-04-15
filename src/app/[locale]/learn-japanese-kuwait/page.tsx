import { setRequestLocale } from "next-intl/server";
import { LanguagePage } from "@/components/global/LanguagePage";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LanguagePage slug="japanese" />;
}
