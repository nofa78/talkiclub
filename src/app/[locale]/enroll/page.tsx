import { setRequestLocale } from "next-intl/server";
import { StubFromKey } from "@/components/global/StubFromKey";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <StubFromKey pageKey="enroll" bg="bg-brand-black text-brand-white" />;
}
