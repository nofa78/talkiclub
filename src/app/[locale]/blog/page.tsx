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
      eyebrow="Blog"
      title="Stories from the ta!k world."
      description="Language tips, cultural deep-dives, student journeys, and recipes from Kuwait's language community."
      bg="bg-brand-blush"
    />
  );
}
