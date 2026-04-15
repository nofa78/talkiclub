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
      eyebrow="Enroll"
      title="Your first class is on us."
      description="Book a free trial class at Snam Tower. Meet our teachers, feel the method, find your language."
      bg="bg-brand-black text-brand-white"
    />
  );
}
