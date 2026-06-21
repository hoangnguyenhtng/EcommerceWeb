import { SectionTitle } from "@/components";
import { getTranslations } from "next-intl/server";

const faqKeys = [
  { q: "faqQ1", a: "faqA1" },
  { q: "faqQ2", a: "faqA2" },
  { q: "faqQ3", a: "faqA3" },
  { q: "faqQ4", a: "faqA4" },
  { q: "faqQ5", a: "faqA5" },
] as const;

export default async function FaqPage() {
  const t = await getTranslations("pages");
  const tCommon = await getTranslations("common");

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <SectionTitle title={t("faqTitle")} path={`${tCommon("home")} | ${t("faqTitle")}`} />
      <div className="section-container pb-16 max-w-3xl">
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-10">{t("faqDesc")}</p>
        <div className="space-y-4">
          {faqKeys.map(({ q, a }) => (
            <details
              key={q}
              className="group bg-white dark:bg-gray-900 rounded-2xl shadow-sm overflow-hidden"
            >
              <summary className="flex cursor-pointer items-center justify-between p-6 font-semibold text-gray-900 dark:text-white">
                {t(q)}
                <span className="text-blue-600 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="px-6 pb-6 text-gray-600 dark:text-gray-400 leading-relaxed">{t(a)}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
