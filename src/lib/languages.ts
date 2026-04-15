export const LANGUAGES = {
  italian: { name: "Italian", native: "Italiano", bg: "bg-brand-sage" },
  spanish: { name: "Spanish", native: "Español", bg: "bg-brand-blush" },
  french: { name: "French", native: "Français", bg: "bg-brand-yellow" },
  german: { name: "German", native: "Deutsch", bg: "bg-brand-teal" },
  turkish: { name: "Turkish", native: "Türkçe", bg: "bg-brand-mustard" },
  english: { name: "English", native: "English", bg: "bg-brand-mint" },
  japanese: { name: "Japanese", native: "日本語", bg: "bg-brand-blush" },
  korean: { name: "Korean", native: "한국어", bg: "bg-brand-sage" },
} as const;

export type LanguageSlug = keyof typeof LANGUAGES;
