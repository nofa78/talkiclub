import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

const featureLanguages = [
  { slug: "italian", name: "Italian", color: "bg-brand-sage" },
  { slug: "spanish", name: "Spanish", color: "bg-brand-blush" },
  { slug: "french", name: "French", color: "bg-brand-yellow" },
  { slug: "german", name: "German", color: "bg-brand-teal" },
  { slug: "turkish", name: "Turkish", color: "bg-brand-mustard" },
  { slug: "english", name: "English", color: "bg-brand-mint" },
  { slug: "japanese", name: "Japanese", color: "bg-brand-blush" },
  { slug: "korean", name: "Korean", color: "bg-brand-sage" },
];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home.hero");
  const common = await getTranslations("common");

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-black text-brand-white">
        <div className="mx-auto max-w-[1280px] px-6 py-24 md:py-32">
          <span className="inline-block font-body text-xs tracking-widest uppercase text-brand-sage mb-6">
            {t("eyebrow")}
          </span>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.02] max-w-4xl">
            {t("title")}
          </h1>
          <p className="mt-8 max-w-2xl text-lg md:text-xl text-brand-white/80 leading-relaxed">
            {t("subtitle")}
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
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-display text-4xl md:text-5xl font-bold">
              Eight languages. One community.
            </h2>
            <Link
              href="/languages"
              className="hidden md:inline-flex font-body text-sm font-medium text-brand-red"
            >
              All languages →
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featureLanguages.map((lang) => (
              <Link
                key={lang.slug}
                href={`/learn-${lang.slug}-kuwait`}
                className="group rounded-2xl overflow-hidden border border-black/10 hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <div className={`h-36 ${lang.color}`} />
                <div className="p-5">
                  <h3 className="font-display text-2xl font-semibold">{lang.name}</h3>
                  <span className="mt-2 inline-block text-sm text-brand-red">
                    View program →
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
              The ta!k method
            </span>
            <h2 className="mt-8 font-display text-4xl md:text-5xl font-bold">
              Conversation first. Grammar, later.
            </h2>
            <p className="mt-6 text-lg text-brand-black/80 leading-relaxed">
              We teach languages the way they&apos;re lived — through conversation,
              culture, food, music, and real human connection.
            </p>
            <Link
              href="/method"
              className="mt-8 inline-flex items-center rounded-full bg-brand-black text-brand-white px-6 py-3 font-medium hover:bg-brand-red transition-colors"
            >
              See how it works
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {["Live it", "Speak it", "Taste it", "Belong"].map((word) => (
              <div
                key={word}
                className="aspect-square bg-brand-white rounded-2xl flex items-center justify-center font-display text-2xl font-semibold"
              >
                {word}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enrollment CTA */}
      <section className="bg-brand-black text-brand-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold max-w-2xl mx-auto">
            Your first class is on us.
          </h2>
          <p className="mt-4 text-lg text-brand-white/70 max-w-xl mx-auto">
            Book a free trial at Snam Tower and experience the ta!k way.
          </p>
          <Link
            href="/enroll"
            className="mt-8 inline-flex items-center rounded-full bg-brand-red text-brand-white px-8 py-4 font-medium hover:bg-brand-white hover:text-brand-black transition-colors"
          >
            Book a trial class
          </Link>
        </div>
      </section>
    </>
  );
}
