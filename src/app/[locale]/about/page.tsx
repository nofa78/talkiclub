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
      eyebrow="About ta!k"
      title="Kuwait's boldest language and cultural hub."
      description="Founded in 2021 on floors 30 and 40 of Snam Tower. We teach languages the way they're lived — not memorized."
      bg="bg-brand-blush"
    />
  );
}
