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
      eyebrow="Contact"
      title="Come say hi. We're on the 30th and 40th floor."
      description="Snam Tower, Kuwait City. WhatsApp, email, or just walk in."
      bg="bg-brand-sage"
    />
  );
}
