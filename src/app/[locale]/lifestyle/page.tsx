import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";

// Placeholder tiles until real photos land in /public/images/gallery/.
// Replace each entry with a next/image tag once the real asset is in place.
const gallery = [
  { key: "lounge", color: "bg-brand-sage" },
  { key: "cafe", color: "bg-brand-blush" },
  { key: "classroom", color: "bg-brand-teal" },
  { key: "italianNight", color: "bg-brand-yellow" },
  { key: "japaneseClass", color: "bg-brand-mustard" },
  { key: "conversation", color: "bg-brand-mint" },
  { key: "cookingWorkshop", color: "bg-brand-blush" },
  { key: "floorView", color: "bg-brand-sage" },
  { key: "workshop", color: "bg-brand-teal" },
] as const;

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pages.lifestyle");
  const gal = await getTranslations("pages.lifestyle.captions");
  const enroll = await getTranslations("home.enrollSection");

  return (
    <>
      {/* Hero */}
      <section className="bg-brand-mustard">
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

      {/* Gallery grid */}
      <section className="bg-brand-white">
        <div className="mx-auto max-w-[1280px] px-6 py-20">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
            {gallery.map((tile) => (
              <div
                key={tile.key}
                className={`aspect-square ${tile.color} rounded-2xl flex items-end p-4 md:p-5 relative overflow-hidden`}
              >
                <span className="text-xs md:text-sm font-medium bg-brand-white/90 text-brand-black px-3 py-1 rounded-full">
                  {gal(tile.key)}
                </span>
              </div>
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
