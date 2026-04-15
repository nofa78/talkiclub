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
      eyebrow="Languages"
      title="Eight languages. One community."
      description="Italian, Spanish, French, German, Turkish, English, Japanese, Korean — plus seasonal languages throughout the year."
      bg="bg-brand-teal"
    />
  );
}
