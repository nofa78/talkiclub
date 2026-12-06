import { getTranslations } from "next-intl/server";
import { PageStub } from "./PageStub";
import { LANGUAGES, type LanguageSlug } from "@/lib/languages";

export async function LanguagePage({ slug }: { slug: LanguageSlug }) {
  const data = LANGUAGES[slug];
  const t = await getTranslations("langPage");
  const langNames = await getTranslations("languages");
  const localizedName = langNames(slug);
  return (
    <PageStub
      eyebrow={t("eyebrow", { name: localizedName })}
      title={t("title", { name: localizedName, native: data.native })}
      description={t("description", { name: localizedName })}
      bg={data.bg}
    />
  );
}
