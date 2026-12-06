"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const LANGUAGE_SLUGS = [
  "italian",
  "spanish",
  "french",
  "german",
  "turkish",
  "english",
  "japanese",
  "korean",
] as const;

const LEVEL_KEYS = [
  "zero",
  "basics",
  "intermediate",
  "advanced",
  "fluent",
] as const;

export function EnrollForm() {
  const t = useTranslations("enrollPage");
  const langNames = useTranslations("languages");
  const levels = useTranslations("enrollPage.levels");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [language, setLanguage] = useState("");
  const [level, setLevel] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "ok">("idle");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");

    // TEMPORARY: open a pre-filled email to events@talkiclub.com so leads
    // actually reach ta!k while the Supabase + Resend wiring is still pending.
    // Replace this block with a proper POST to the leads endpoint once
    // the Supabase project + Edge Function + Resend are set up.
    const subject = `New registration — ${language || "unspecified language"}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Language: ${language}`,
      `Level: ${level}`,
    ].join("\n");
    window.location.href = `mailto:events@talkiclub.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Show the thank-you state once the mail handoff fires.
    setTimeout(() => setStatus("ok"), 300);
  }

  if (status === "ok") {
    return (
      <div className="rounded-3xl bg-white/5 p-8 md:p-12 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-bold">
          {t("thanksTitle")}
        </h2>
        <p className="mt-4 text-lg text-brand-white/80">{t("thanksBody")}</p>
      </div>
    );
  }

  const inputClass =
    "w-full bg-transparent border border-brand-white/30 rounded-xl px-4 py-4 text-brand-white placeholder:text-brand-white/40 focus:border-brand-yellow focus:outline-none transition-colors";
  const labelClass = "block font-body text-base font-bold mb-2 text-brand-white";

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-white/5 p-6 md:p-10 space-y-6"
    >
      <div>
        <label htmlFor="name" className={labelClass}>
          {t("name")}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          {t("email")}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          {t("phone")}
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="language" className={labelClass}>
          {t("language")}
        </label>
        <select
          id="language"
          name="language"
          required
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22white%22><path d=%22M7 10l5 5 5-5z%22/></svg>')] bg-no-repeat bg-right bg-[length:28px_28px] pe-10`}
        >
          <option value="" className="bg-brand-black">
            {t("languagePlaceholder")}
          </option>
          {LANGUAGE_SLUGS.map((slug) => (
            <option key={slug} value={slug} className="bg-brand-black">
              {langNames(slug)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="level" className={labelClass}>
          {t("level")}
        </label>
        <select
          id="level"
          name="level"
          required
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22white%22><path d=%22M7 10l5 5 5-5z%22/></svg>')] bg-no-repeat bg-right bg-[length:28px_28px] pe-10`}
        >
          <option value="" className="bg-brand-black">
            {t("levelPlaceholder")}
          </option>
          {LEVEL_KEYS.map((key) => (
            <option key={key} value={key} className="bg-brand-black">
              {levels(key)}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-brand-yellow text-brand-black font-display text-2xl font-bold rounded-full py-5 hover:bg-brand-white transition-colors disabled:opacity-60"
      >
        {status === "submitting" ? t("submitting") : t("submit")}
      </button>
    </form>
  );
}
