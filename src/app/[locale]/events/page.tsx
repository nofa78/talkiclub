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
      eyebrow="Events"
      title="What's on at ta!k."
      description="Weekly language exchanges, cultural nights, workshops, and seasonal events at Snam Tower."
      bg="bg-brand-yellow"
    />
  );
}
