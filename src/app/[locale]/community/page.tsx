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
      eyebrow="The ta!kers"
      title="More than students. A community."
      description="Stories, testimonials, and faces from the ta!k community in Kuwait."
      bg="bg-brand-mint"
    />
  );
}
