import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Footer() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="bg-brand-black text-brand-white mt-24">
      <div className="mx-auto max-w-[1280px] px-6 py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-for-black-bg.svg"
            alt="ta!k"
            className="h-16 w-16"
          />
          <p className="mt-4 text-brand-white/70 max-w-sm">{t("tagline")}</p>
          <p className="mt-6 text-sm text-brand-white/60">{t("address")}</p>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-white/50">
            Explore
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-brand-sage">{nav("about")}</Link></li>
            <li><Link href="/method" className="hover:text-brand-sage">{nav("method")}</Link></li>
            <li><Link href="/languages" className="hover:text-brand-sage">{nav("languages")}</Link></li>
            <li><Link href="/lifestyle" className="hover:text-brand-sage">{nav("lifestyle")}</Link></li>
            <li><Link href="/community" className="hover:text-brand-sage">{nav("community")}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-wider text-brand-white/50">
            Get started
          </h4>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/enroll" className="hover:text-brand-sage">{nav("enroll")}</Link></li>
            <li><Link href="/pricing" className="hover:text-brand-sage">{nav("pricing")}</Link></li>
            <li><Link href="/events" className="hover:text-brand-sage">{nav("events")}</Link></li>
            <li><Link href="/blog" className="hover:text-brand-sage">{nav("blog")}</Link></li>
            <li><Link href="/contact" className="hover:text-brand-sage">{nav("contact")}</Link></li>
            <li><Link href="/work-with-us" className="hover:text-brand-sage">{nav("workWithUs")}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-brand-white/10">
        <div className="mx-auto max-w-[1280px] px-6 py-6 text-xs text-brand-white/50">
          {t("rights")}
        </div>
      </div>
    </footer>
  );
}
