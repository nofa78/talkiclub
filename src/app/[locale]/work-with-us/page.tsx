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
      eyebrow="Careers"
      title="Work with us."
      description="Teachers, event curators, community builders — if ta!k is your kind of place, we'd love to meet."
      bg="bg-brand-teal"
    />
  );
}
