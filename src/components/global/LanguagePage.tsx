import { PageStub } from "./PageStub";
import { LANGUAGES, type LanguageSlug } from "@/lib/languages";

export function LanguagePage({ slug }: { slug: LanguageSlug }) {
  const data = LANGUAGES[slug];
  return (
    <PageStub
      eyebrow={`Learn ${data.name} in Kuwait`}
      title={`${data.name} — ${data.native}, spoken and lived.`}
      description={`Group classes, private lessons, and cultural immersion — all ${data.name} levels at Snam Tower.`}
      bg={data.bg}
    />
  );
}
