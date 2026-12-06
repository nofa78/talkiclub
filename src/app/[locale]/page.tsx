import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const featureLanguages = [
  { slug: "italian", color: "bg-brand-sage" },
  { slug: "spanish", color: "bg-brand-blush" },
  { slug: "french", color: "bg-brand-yellow" },
  { slug: "german", color: "bg-brand-teal" },
  { slug: "turkish", color: "bg-brand-mustard" },
  { slug: "english", color: "bg-brand-mint" },
  { slug: "japanese", color: "bg-brand-blush" },
  { slug: "korean", color: "bg-brand-sage" },
] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const common = await getTranslations("common");
  const langNames = await getTranslations("languages");

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-black text-brand-white">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:py-32">
          <span className="inline-block font-body text-xs tracking-widest uppercase text-brand-sage mb-6">
            {t("hero.eyebrow")}
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.02] max-w-4xl">
            {t("hero.title")}
          </h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl text-brand-white/80 leading-relaxed">
            {t("hero.subtitle")}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/enroll"
              className="inline-flex items-center rounded-full bg-brand-white text-brand-black px-8 py-4 font-medium hover:bg-brand-sage transition-colors"
            >
              {common("bookTrial")}
            </Link>
            <Link
              href="/method"
              className="inline-flex items-center rounded-full border-2 border-brand-white/40 text-brand-white px-8 py-4 font-medium hover:bg-brand-white/10 transition-colors"
            >
              {common("learnMore")}
            </Link>
          </div>
        </div>
      </section>

      {/* Languages strip */}
      <section className="bg-brand-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20">
          <div className="flex items-end justify-between mb-10 gap-6">
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              {t("languagesSection.title")}
            </h2>
            <Link
              href="/languages"
              className="hidden md:inline-flex font-body text-sm font-medium text-brand-red shrink-0"
            >
              {common("allLanguages")}
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featureLanguages.map((lang) => (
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

      {/* Method teaser */}
      <section className="bg-brand-sage">
        <div className="mx-auto max-w-[1280px] px-6 py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="speech-bubble font-body text-sm font-medium">
              {t("methodSection.bubble")}
            </span>
            <h2 className="mt-8 font-display text-4xl md:text-5xl font-bold">
              {t("methodSection.title")}
            </h2>
            <p className="mt-6 text-lg text-brand-black/80 leading-relaxed">
              {t("methodSection.description")}
            </p>
            <Link
              href="/method"
              className="mt-8 inline-flex items-center rounded-full bg-brand-black text-brand-white px-6 py-3 font-medium hover:bg-brand-red transition-colors"
            >
              {t("methodSection.cta")}
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6 md:gap-8">
            {(
              [
                { n: 1, color: "#F4C5B9", tailSide: "left" as const, tailX: "28px" },  // Speak — blush, tail bottom-left
                { n: 2, color: "#F5E184", tailSide: "right" as const, tailX: "36px" }, // Play — yellow, tail bottom-right
                { n: 3, color: "#C8E6E0", tailSide: "left" as const, tailX: "40px" },  // Live — mint, tail bottom-left
                { n: 4, color: "#E8B960", tailSide: "right" as const, tailX: "28px" }, // Belong — mustard, tail bottom-right
              ]
            ).map((b) => (
              <div
                key={b.n}
                className={`talk-bubble font-display text-2xl md:text-3xl font-semibold text-brand-black ${b.tailSide === "right" ? "tail-right" : ""}`}
                style={{
                  ["--bubble-color" as string]: b.color,
                  ["--tail-x" as string]: b.tailX,
                } as React.CSSProperties}
              >
                {t(`methodSection.word${b.n}` as "methodSection.word1")}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment CTA */}
      <section className="bg-brand-black text-brand-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold max-w-2xl mx-auto">
            {t("enrollSection.title")}
          </h2>
          <p className="mt-4 text-lg text-brand-white/70 max-w-xl mx-auto">
            {t("enrollSection.description")}
          </p>
          <Link
            href="/enroll"
            className="mt-8 inline-flex items-center rounded-full bg-brand-red text-brand-white px-8 py-4 font-medium hover:bg-brand-white hover:text-brand-black transition-colors"
          >
            {t("enrollSection.cta")}
          </Link>
        </div>
      </section>
    </>
  );
}
