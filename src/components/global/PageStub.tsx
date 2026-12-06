import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function PageStub({
  eyebrow,
  title,
  description,
  bg = "bg-brand-white",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  bg?: string;
}) {
  const t = await getTranslations("common");
  return (
    <section className={bg}>
      <div className="mx-auto max-w-[1280px] px-6 py-24 md:py-32">
        {eyebrow && (
          <span className="inline-block font-body text-xs tracking-widest uppercase text-brand-red mb-6">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] max-w-3xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg md:text-xl text-brand-black/70 leading-relaxed">
          {description}
        </p>
        <div className="mt-10 flex flex-wrap gap-3 text-sm">
          <span className="inline-flex items-center rounded-full bg-brand-yellow px-4 py-2 font-medium">
            {t("comingSoon")}
          </span>
          <Link
            href="/"
            className="inline-flex items-center rounded-full border-2 border-brand-black text-brand-black px-5 py-2 font-medium hover:bg-brand-black hover:text-brand-white transition-colors"
          >
            {t("backHome")}
          </Link>
        </div>
      </div>
    </section>
  );
}
