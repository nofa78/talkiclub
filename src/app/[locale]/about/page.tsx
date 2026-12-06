import { getTranslations, setRequestLocale } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";

const LOUNGE_ALT = {
  en: "The ta!k lounge on the 30th floor of Sanam Tower — leather sofa, cream armchairs, bookshelves, and the ta!k logo on the wall.",
  ar: "اللاونج في ta!k، الدور 30 من برج سنام — كنبة جلدية، كراسي كريمي، رف كتب، وشعار ta!k على الحائط.",
} as const;

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.about");
  const enroll = await getTranslations("home.enrollSection");
  const alt = LOUNGE_ALT[locale as "en" | "ar"] ?? LOUNGE_ALT.en;

  return (
    <>
      {/* Hero with photo */}
      <section className="bg-brand-blush">
        <div className="mx-auto max-w-[1280px] px-6 py-20 md:py-28 grid md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span className="inline-block font-body text-xs tracking-widest uppercase text-brand-red mb-6">
              {t("eyebrow")}
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05]">
              {t("title")}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-brand-black/80 leading-relaxed">
              {t("description")}
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/images/about/lounge.webp"
              alt={alt}
              width={1149}
              height={1369}
              className="w-full h-auto"
              priority
            />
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
