import { getTranslations, setRequestLocale } from "next-intl/server";
import { EnrollForm } from "@/components/forms/EnrollForm";

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("enrollPage");

  return (
    <section className="bg-brand-black text-brand-white min-h-screen">
      <div className="mx-auto max-w-2xl px-6 py-20 md:py-28">
        <span className="block text-center text-brand-red font-body text-xs tracking-[0.25em] uppercase mb-6">
          {t("eyebrow")}
        </span>
        <h1 className="text-center font-display text-5xl md:text-7xl font-bold leading-[1.05]">
          {t("title")}
        </h1>
        <p className="mt-6 text-center text-lg md:text-xl text-brand-white/80 leading-relaxed">
          {t("subtitle")}
        </p>

        <div className="mt-12">
          <EnrollForm />
        </div>
      </div>
    </section>
  );
}
