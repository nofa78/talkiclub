import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const languages = [
  { slug: "italian", color: "bg-brand-sage" },
  { slug: "spanish", color: "bg-brand-blush" },
  { slug: "french", color: "bg-brand-yellow" },
  { slug: "german", color: "bg-brand-teal" },
  { slug: "turkish", color: "bg-brand-mustard" },
  { slug: "english", color: "bg-brand-mint" },
  { slug: "japanese", color: "bg-brand-blush" },
  { slug: "korean", color: "bg-brand-sage" },
] as const;

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.languages");
  const common = await getTranslations("common");
  const langNames = await getTranslations("languages");
  const enroll = await getTranslations("home.enrollSection");

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-teal">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:py-32">
          <span className="inline-block font-body text-xs tracking-widest uppercase text-brand-red mb-6">
            {t("eyebrow")}
          </span>
          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] max-w-3xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-2xl text-lg md:text-xl text-brand-black/80 leading-relaxed">
            {t("description")}
          </p>
        </div>
      </section>

      {/* Language grid */}
      <section className="bg-brand-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {languages.map((lang) => (
              <Link
                key={lang.slug}
                href={`/learn-${lang.slug}-kuwait`}
                className="group rounded-2xl overflow-hidden border border-black/10 hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className={`${lang.color} aspect-[900/570] overflow-hidden`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/images/languages/${lang.slug}.svg`}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl font-semibold">
                    {langNames(lang.slug)}
                  </h3>
                  <span className="mt-2 inline-block text-sm text-brand-red">
                    {common("viewProgram")}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Enroll CTA */}
      <section className="bg-brand-black text-brand-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold max-w-2xl mx-auto">
            {enroll("title")}
          </h2>
          <p className="mt-4 text-lg text-brand-white/70 max-w-xl mx-auto">
            {enroll("description")}
          </p>
          <Link
            href="/enroll"
            className="mt-8 inline-flex items-center rounded-full bg-brand-red text-brand-white px-8 py-4 font-medium hover:bg-brand-white hover:text-brand-black transition-colors"
          >
            {enroll("cta")}
          </Link>
        </div>
      </section>
    </>
  );
}
