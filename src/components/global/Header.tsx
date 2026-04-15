"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";

const navItems = [
  { key: "about", href: "/about" },
  { key: "method", href: "/method" },
  { key: "languages", href: "/languages" },
  { key: "lifestyle", href: "/lifestyle" },
  { key: "events", href: "/events" },
  { key: "community", href: "/community" },
  { key: "pricing", href: "/pricing" },
  { key: "blog", href: "/blog" },
  { key: "contact", href: "/contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const cta = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const otherLocale = locale === "en" ? "ar" : "en";

  return (
    <header className="sticky top-0 z-50 bg-brand-white/90 backdrop-blur border-b border-black/5">
      <div className="mx-auto max-w-[1280px] px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="ta!k home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-for-white-bg.svg"
            alt="ta!k"
            className="h-10 w-10"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-brand-black/80 hover:text-brand-red transition-colors"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href={pathname}
            locale={otherLocale}
            className="text-sm font-medium text-brand-black/70 hover:text-brand-black"
          >
            {otherLocale === "ar" ? "عربي" : "EN"}
          </Link>
          <Link
            href="/enroll"
            className="hidden sm:inline-flex items-center rounded-full bg-brand-black text-brand-white px-5 py-2 text-sm font-medium hover:bg-brand-red transition-colors"
          >
            {cta("cta")}
          </Link>
          <button
            className="lg:hidden p-2 -mr-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-black/5 bg-brand-white">
          <div className="mx-auto max-w-[1280px] px-6 py-4 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium py-2"
              >
                {t(item.key)}
              </Link>
            ))}
            <Link
              href="/enroll"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-brand-black text-brand-white px-5 py-3 font-medium"
            >
              {cta("cta")}
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
