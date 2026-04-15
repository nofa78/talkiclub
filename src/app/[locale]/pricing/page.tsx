import { setRequestLocale } from "next-intl/server";
import { PageStub } from "@/components/global/PageStub";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <PageStub
      eyebrow="Pricing"
      title="Plans, packages, and group rates."
      description="Pricing and schedules across all eight languages — group classes, private lessons, intensive bootcamps."
      bg="bg-brand-white"
    />
  );
}
