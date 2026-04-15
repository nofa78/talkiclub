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
      eyebrow="Lifestyle"
      title="Language is lived, not memorized."
      description="Cultural nights, tastings, film screenings, language exchanges — the ta!k experience beyond the classroom."
      bg="bg-brand-mustard"
    />
  );
}
