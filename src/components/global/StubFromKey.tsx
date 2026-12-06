import { getTranslations } from "next-intl/server";
import { PageStub } from "./PageStub";

type PageKey =
  | "about"
  | "method"
  | "languages"
  | "lifestyle"
  | "events"
  | "community"
  | "enroll"
  | "pricing"
  | "blog"
  | "contact"
  | "workWithUs";

export async function StubFromKey({
  pageKey,
  bg,
}: {
  pageKey: PageKey;
  bg?: string;
}) {
  const t = await getTranslations(`pages.${pageKey}`);
  return (
    <PageStub
      eyebrow={t("eyebrow")}
      title={t("title")}
      description={t("description")}
      bg={bg}
    />
  );
}
