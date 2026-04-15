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
      eyebrow="The Method"
      title="Conversation first. Grammar, later."
      description="Our immersive, conversation-first methodology — the core of the ta!k experience."
      bg="bg-brand-sage"
    />
  );
}
